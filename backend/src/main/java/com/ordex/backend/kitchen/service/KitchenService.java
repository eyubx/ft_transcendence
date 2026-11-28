package com.ordex.backend.kitchen.service;

import lombok.RequiredArgsConstructor;

import java.math.BigDecimal;
import java.util.List;

import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;

import com.ordex.backend.common.entity.Ingredient;
import com.ordex.backend.common.entity.IngredientProduct;
import com.ordex.backend.common.entity.Order;
import com.ordex.backend.common.entity.OrderItem;
import com.ordex.backend.common.entity.StaffAccount;
import com.ordex.backend.common.entity.User;
import com.ordex.backend.common.enums.OrderStatus;
import com.ordex.backend.common.enums.UserRole;
import com.ordex.backend.common.enums.EventType;
import com.ordex.backend.common.enums.MovementType;
import com.ordex.backend.common.repository.IngredientProductRepository;
import com.ordex.backend.common.repository.OrderRepository;
import com.ordex.backend.common.repository.UserRepository;
import com.ordex.backend.common.sse.dto.OrderStatusAndId;
import com.ordex.backend.common.sse.dto.SseOrderStatusChanged;
import com.ordex.backend.common.sse.event.SseEvent;

import org.springframework.context.ApplicationEventPublisher;

import com.ordex.backend.kitchen.api.dto.BurnedItemDto;
import com.ordex.backend.kitchen.api.dto.ItemDto;
import com.ordex.backend.kitchen.api.dto.OrderDto;
import com.ordex.backend.kitchen.api.dto.UpdateOrderStatusDto;
import com.ordex.backend.stockmovement.service.IngredientMovementService;

@Service
@RequiredArgsConstructor
public class KitchenService {
	private final OrderRepository orderRepository;
	private final UserRepository userRepository;
	private final ApplicationEventPublisher applicationEventPublisher;
	private final IngredientMovementService movementService;
	private final IngredientProductRepository ingredientProductRepository;

	@Transactional(readOnly = true)
	public List<OrderDto> getOrders() {

		List<OrderDto> orders = orderRepository.findByStatus(List.of(OrderStatus.IDLE))
				.stream()
				.map(order -> toOrderDto(order))
				.toList();

		return orders;
	}

	@Transactional(readOnly = true)
	public List<OrderDto> getAcceptedOrders(Long userId) {

		List<OrderDto> orders = orderRepository.findByStatus(List.of(OrderStatus.PREPARING))
				.stream()
				.filter(order -> order.getChefAccount() != null &&
						order.getChefAccount().getUser().getId().equals(userId))
				.map(order -> toOrderDto(order))
				.toList();

		return orders;
	}

	@Transactional(readOnly = true)
	public List<OrderDto> getFinishedOrders(Long userId) {

		List<OrderDto> orders = orderRepository.findByStatus(List.of(OrderStatus.PREPARED))
				.stream()
				.filter(order -> order.getChefAccount() != null &&
						order.getChefAccount().getUser().getId().equals(userId))
				.map(order -> toOrderDto(order))
				.toList();

		return orders;
	}

	private OrderDto toOrderDto(Order order) {
		return new OrderDto(order.getId(),
				order.getType(),
				order.getStatus(),
				order.getItems().stream().map(item -> new ItemDto(
						item.getProduct().getId(),
						item.getProduct().getTitle(),
						item.getQuantity(),
						item.getNote(),
						item.getSupplements().stream()
								.map(supp -> supp.getSupplementProduct().getSupplement().getTitle())
								.toList()))
						.toList());
	}

	@Transactional
	public void acceptOrder(Long userId, UpdateOrderStatusDto request) {

		Order order = orderRepository.findByOrderIdForUpdate(request.orderId())
				.orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Order not found"));
		User user = userRepository.findById(userId)
				.orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "user 'chef' not found"));
		StaffAccount chef = user.getStaffAccount();

		if (chef.getRole() != UserRole.CHEF && chef.getRole() != UserRole.MANAGER) {
			throw new ResponseStatusException(HttpStatus.FORBIDDEN, "Only chefs can accept orders");
		}
		if (order.getStatus() != OrderStatus.IDLE) {
			throw new ResponseStatusException(HttpStatus.CONFLICT, "Order is not new");
		}

		// discount from stock
		for (OrderItem item : order.getItems()) {

			long quantity = item.getQuantity();
			// System.out.println(">>>>> " + quantity + " <<<<<");

			List<IngredientProduct> ingredients = getOrderIngredients(item);

			for (IngredientProduct ingredientProduct : ingredients) {

				Ingredient ingredient = ingredientProduct.getIngredient();

				BigDecimal totalAmount = ingredientProduct.getRequiredAmount()
						.multiply(BigDecimal.valueOf(quantity));

				// System.out.println(">>>>> id: " + ingredient.getId());
				// System.out.println(">>>>> name: " + ingredient.getName());
				// System.out.println(">>>>> amount: " + ingredientProduct.getRequiredAmount() + " = " + totalAmount);

				movementService.recordMovement(
						ingredient.getId(),
						MovementType.USAGE,
						totalAmount,
						userId);
			}
			
		}

		order.setStatus(OrderStatus.PREPARING);
		order.setChefAccount(chef);

		// SSE
		applicationEventPublisher.publishEvent(new SseEvent(
				userId,
				List.of(UserRole.CHEF, UserRole.MANAGER, UserRole.WAITER, UserRole.CASHIER),
				EventType.ORDER_STATUS_UPDATE,
				new SseOrderStatusChanged(
						order.getSession().getId(),
						List.of(new OrderStatusAndId(
								order.getId(),
								"Order is preparing",
								order.getStatus(),
								order.getType(),
								order.getTable() == null ? null : order.getTable().getName())))));

	}


	private List<IngredientProduct> getOrderIngredients(OrderItem item) {
		if (item == null || item.getProduct() == null || item.getProduct().getId() == null) {
			return List.of();
		}

		return ingredientProductRepository.findByProductId(item.getProduct().getId());
	}

	@Transactional
	public void finishOrder(Long userId, UpdateOrderStatusDto request) {
		finishFailedOrder(userId, request, OrderStatus.PREPARED);
	}

	@Transactional
	public void failedOrder(Long userId, UpdateOrderStatusDto request) {
		finishFailedOrder(userId, request, OrderStatus.FAILED);
	}

	private void finishFailedOrder(Long userId, UpdateOrderStatusDto request, OrderStatus status) {
		Order order = orderRepository.findByOrderIdForUpdate(request.orderId())
				.orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Order not found"));
		User user = userRepository.findById(userId)
				.orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "user 'chef' not found"));
		StaffAccount chef = user.getStaffAccount();

		if (order.getChefAccount() == null || !order.getChefAccount().getId().equals(chef.getId())) {
			throw new ResponseStatusException(HttpStatus.FORBIDDEN);
		}
		if (order.getStatus() != OrderStatus.PREPARING) {
			throw new ResponseStatusException(HttpStatus.CONFLICT, "Order is not new");
		}

		order.setStatus(status);

		// SSE
		applicationEventPublisher.publishEvent(new SseEvent(
				userId,
				List.of(UserRole.CHEF, UserRole.MANAGER, UserRole.WAITER, UserRole.CASHIER),
				EventType.ORDER_STATUS_UPDATE,
				new SseOrderStatusChanged(
						order.getSession().getId(),
						List.of(new OrderStatusAndId(
								order.getId(),
								status == OrderStatus.PREPARED ? "Order is ready" : "Order failed",
								order.getStatus(),
								order.getType(),
								order.getTable() == null ? null : order.getTable().getName())))));
	}

	@Transactional
	public void burnedItem(Long userId, BurnedItemDto item) {
		List<IngredientProduct> ingredients =  ingredientProductRepository.findByProductId(item.itemId());
		
		for (IngredientProduct ingredientProduct : ingredients) {

				Ingredient ingredient = ingredientProduct.getIngredient();

				// System.out.println(">>>>> id: " + ingredient.getId());
				// System.out.println(">>>>> name: " + ingredient.getName());
				// System.out.println(">>>>> amount: " + ingredientProduct.getRequiredAmount());

				movementService.recordMovement(
						ingredient.getId(),
						MovementType.WASTE,
						ingredientProduct.getRequiredAmount(),
						userId);
			}
	}

	@Transactional
	public void cancelOrder(Long userId, UpdateOrderStatusDto request) {
		Order order = orderRepository.findByOrderIdForUpdate(request.orderId())
				.orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Order not found"));

		if (order.getStatus() != OrderStatus.IDLE) {
			throw new ResponseStatusException(HttpStatus.CONFLICT, "Order is not new");
		}

		order.setStatus(OrderStatus.FAILED);

		// SSE
		applicationEventPublisher.publishEvent(new SseEvent(
				userId,
				List.of(UserRole.CHEF, UserRole.MANAGER, UserRole.WAITER, UserRole.CASHIER),
				EventType.ORDER_STATUS_UPDATE,
				new SseOrderStatusChanged(
						order.getSession().getId(),
						List.of(new OrderStatusAndId(
								order.getId(),
								"Order Canceled",
								order.getStatus(),
								order.getType(),
								order.getTable() == null ? null : order.getTable().getName())))));
	}
}
