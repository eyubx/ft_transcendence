
package com.ordex.backend.kitchen;

import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.ordex.backend.kitchen.api.dto.BurnedItemDto;
import com.ordex.backend.kitchen.api.dto.OrderDto;
import com.ordex.backend.kitchen.api.dto.UpdateOrderStatusDto;
import com.ordex.backend.kitchen.service.KitchenService;

import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;

import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PatchMapping;
import org.springframework.web.bind.annotation.RequestBody;

import java.util.List;

@RestController
@RequestMapping("/api/kitchen/orders")
@RequiredArgsConstructor
@PreAuthorize("hasAnyAuthority('CHEF', 'MANAGER')")
public class KitchenController {

	private final KitchenService kitchenService;

	@GetMapping("/new")
	public ResponseEntity<List<OrderDto>> getOrders(@AuthenticationPrincipal Long userId) {
		return ResponseEntity.ok(kitchenService.getOrders());
	}

	@GetMapping("/accepted")
	public ResponseEntity<List<OrderDto>> getAcceptedOrders(@AuthenticationPrincipal Long userId) {
		return ResponseEntity.ok(kitchenService.getAcceptedOrders(userId));
	}

	@GetMapping("/finished")
	public ResponseEntity<List<OrderDto>> getFinishedOrders(@AuthenticationPrincipal Long userId) {
		return ResponseEntity.ok(kitchenService.getFinishedOrders(userId));
	}

	@PatchMapping("/accept/order")
	public ResponseEntity<Void> acceptOrder(@AuthenticationPrincipal Long userId, @Valid @RequestBody UpdateOrderStatusDto request) {
		kitchenService.acceptOrder(userId, request);
		return ResponseEntity.noContent().build();
	}

	@PatchMapping("/finish/order")
	public ResponseEntity<Void> finishOrder(@AuthenticationPrincipal Long userId, @Valid @RequestBody UpdateOrderStatusDto request) {
		kitchenService.finishOrder(userId, request);
		return ResponseEntity.noContent().build();
	}

	@PatchMapping("/failed/order")
	public ResponseEntity<Void> failedOrder(@AuthenticationPrincipal Long userId, @Valid @RequestBody UpdateOrderStatusDto request) {
		kitchenService.failedOrder(userId, request);
		return ResponseEntity.noContent().build();
	}

	@PatchMapping("/burned/item")
	public ResponseEntity<Void> burnedItem(@AuthenticationPrincipal Long userId, @Valid @RequestBody BurnedItemDto request){
		kitchenService.burnedItem(userId, request);
		return ResponseEntity.noContent().build();
	}

	@PatchMapping("/cancel/order")
	public ResponseEntity<Void> cancelOrder(@AuthenticationPrincipal Long userId, @Valid @RequestBody UpdateOrderStatusDto request){
		kitchenService.cancelOrder(userId, request);
		return ResponseEntity.noContent().build();
	}
}
