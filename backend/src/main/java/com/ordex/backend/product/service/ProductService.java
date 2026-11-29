package com.ordex.backend.product.service;

import java.io.IOException;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.HashMap;
import java.util.HashSet;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Sort;
import org.springframework.context.ApplicationEventPublisher;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.transaction.support.TransactionSynchronization;
import org.springframework.transaction.support.TransactionSynchronizationManager;
import org.springframework.web.multipart.MultipartFile;

import com.ordex.backend.common.entity.IngredientProduct;
import com.ordex.backend.common.entity.Product;
import com.ordex.backend.common.entity.SupplementProduct;
import com.ordex.backend.common.enums.EventType;
import com.ordex.backend.common.enums.UserRole;
import com.ordex.backend.common.event.ProductCatalogChanged;
import com.ordex.backend.common.exception.ApiException;
import com.ordex.backend.common.exception.ApiValidationException;
import com.ordex.backend.common.repository.CategoryRepository;
import com.ordex.backend.common.repository.IngredientProductRepository;
import com.ordex.backend.common.repository.IngredientRepository;
import com.ordex.backend.common.repository.ProductRepository;
import com.ordex.backend.common.repository.SupplementRepository;
import com.ordex.backend.common.repository.SupplementProductRepository;
import com.ordex.backend.common.service.LocalUploadService;
import com.ordex.backend.common.sse.event.SseEvent;
import com.ordex.backend.common.sse.dto.SseProductDeleted;

import com.ordex.backend.product.dto.ProductRequest;
import com.ordex.backend.product.dto.ProductResponse;

import lombok.RequiredArgsConstructor;

@Service
@Transactional
@RequiredArgsConstructor
public class ProductService {
    private final ProductRepository productRepository;
    private final ApplicationEventPublisher eventPublisher;
    private final CategoryRepository categoryRepository;
    private final IngredientRepository ingredientRepository;
    private final IngredientProductRepository recipeRepository;
    private final LocalUploadService uploadService;
    private final SupplementRepository supplementRepository;
    private final SupplementProductRepository supplementProductRepository;

    @Transactional(readOnly = true)
    public Page<ProductResponse> getProducts(int page, int size, String search, Long categoryId) {
        Map<String, String> errors = new HashMap<>();
        if (page < 0) errors.put("page", "Page cannot be negative.");
        if (size < 1 || size > 100) errors.put("size", "Page size must be between 1 and 100.");
        if (search.length() > 100) errors.put("search", "Search cannot exceed 100 characters.");
        if (categoryId != null && categoryId <= 0) errors.put("categoryId", "Category ID must be positive.");
        if (!errors.isEmpty()) throw new ApiValidationException(errors);

        var products = productRepository.findManagedProducts(search.trim(), categoryId,
                PageRequest.of(page, size, Sort.by("id").descending()));
        var ids = products.getContent().stream().map(Product::getId).toList();
        var recipes = ids.isEmpty() ? Map.<Long, List<IngredientProduct>>of()
                : recipeRepository.findByProductIdIn(ids).stream()
                        .collect(Collectors.groupingBy(link -> link.getProduct().getId()));
        var supplements = ids.isEmpty() ? Map.<Long, List<SupplementProduct>>of()
                : supplementProductRepository.findByProductIdIn(ids).stream()
                        .collect(Collectors.groupingBy(item -> item.getProduct().getId()));
        return products.map(product -> ProductResponse.from(product, recipes.getOrDefault(product.getId(), List.of()),
                supplements.getOrDefault(product.getId(), List.of())));
    }

    @Transactional(readOnly = true)
    public ProductResponse getProduct(Long id) {
        return ProductResponse.from(findActiveProduct(id), recipeRepository.findByProductId(id),
                supplementProductRepository.findByProductId(id));
    }

    public ProductResponse createProduct(ProductRequest request, MultipartFile image) {
        return saveProduct(new Product(), request, image);
    }

    public ProductResponse updateProduct(Long id, ProductRequest request, MultipartFile image) {
        return saveProduct(findActiveProduct(id), request, image);
    }

    public void deleteProduct(Long id, Long userId) {
        var product = productRepository.findById(id)
                .orElseThrow(() -> new ApiException(HttpStatus.NOT_FOUND, "Product not found."));
        if (product.getDeletedAt() == null) {
            product.setDeletedAt(LocalDateTime.now());
            eventPublisher.publishEvent(new ProductCatalogChanged());
            eventPublisher.publishEvent(new SseEvent(userId, List.of(UserRole.CHEF, UserRole.MANAGER),
                    EventType.DELETE_PRODUCT, new SseProductDeleted(product.getId(), product.getTitle())));
        }
        eventPublisher.publishEvent(new SseEvent(userId, List.of(UserRole.CHEF, UserRole.MANAGER), EventType.DELETE_PRODUCT, product));
    }

    private Product findActiveProduct(Long id) {
        return productRepository.findById(id).filter(product -> product.getDeletedAt() == null)
                .orElseThrow(() -> new ApiException(HttpStatus.NOT_FOUND, "Product not found."));
    }

    private ProductResponse saveProduct(Product product, ProductRequest request, MultipartFile image) {
        var category = categoryRepository.findById(request.categoryId())
                .orElseThrow(() -> new ApiValidationException(Map.of("categoryId", "Category not found.")));
        var recipe = new ArrayList<IngredientProduct>();
        var selectedIds = new HashSet<Long>();
        for (int index = 0; index < request.ingredients().size(); index++) {
            var entry = request.ingredients().get(index);
            String field = "ingredients[" + index + "].ingredientId";
            if (!selectedIds.add(entry.ingredientId())) {
                throw new ApiValidationException(Map.of(field, "This ingredient is already in the recipe."));
            }
            var ingredient = ingredientRepository.findById(entry.ingredientId())
                    .filter(value -> Boolean.TRUE.equals(value.getActive()))
                    .orElseThrow(() -> new ApiValidationException(Map.of(field, "Choose an active inventory ingredient.")));
            recipe.add(IngredientProduct.builder().product(product).ingredient(ingredient)
                    .requiredAmount(entry.requiredAmount()).build());
        }

        var supplements = prepareSupplements(product, request.supplements());
        product.setTitle(request.title());
        product.setDescription(request.description());
        product.setPrice(request.price());
        product.setCategory(category);
        if (image != null) replaceImage(product, image);
        if (product.getId() != null) recipeRepository.deleteAll(recipeRepository.findByProductId(product.getId()));
        productRepository.save(product);
        recipeRepository.saveAll(recipe);
        if (request.supplements() != null) supplementProductRepository.saveAll(supplements);
        eventPublisher.publishEvent(new ProductCatalogChanged());
        return ProductResponse.from(product, recipe, supplements);
    }

    private List<SupplementProduct> prepareSupplements(Product product,
            List<ProductRequest.ProductSupplementRequest> requested) {
        var links = new ArrayList<SupplementProduct>(product.getId() == null ? List.of()
                : supplementProductRepository.findByProductId(product.getId()));
        if (requested == null) return links;
        var selectedIds = new HashSet<Long>();
        for (int index = 0; index < requested.size(); index++) {
            var entry = requested.get(index);
            String field = "supplements[" + index + "].supplementId";
            if (!selectedIds.add(entry.supplementId())) {
                throw new ApiValidationException(Map.of(field, "This supplement is already selected."));
            }
            var supplement = supplementRepository.findById(entry.supplementId())
                    .orElseThrow(() -> new ApiValidationException(Map.of(field, "Supplement not found.")));
            var link = links.stream().filter(item -> item.getSupplement().getId().equals(entry.supplementId()))
                    .findFirst().orElseGet(() -> {
                        var added = SupplementProduct.builder().product(product).supplement(supplement).build();
                        links.add(added);
                        return added;
                    });
            link.setStatus(true);
            link.setPrice(entry.price());
        }
        links.stream().filter(item -> !selectedIds.contains(item.getSupplement().getId()))
                .forEach(item -> item.setStatus(false));
        return links;
    }

    private void replaceImage(Product product, MultipartFile image) {
        String fileName;
        try {
            fileName = uploadService.addProductImage(image);
        } catch (IllegalArgumentException exception) {
            throw new ApiValidationException(Map.of("image", exception.getMessage()));
        } catch (IOException exception) {
            throw new ApiException(HttpStatus.INTERNAL_SERVER_ERROR, "Unable to save product image. Try again.");
        }
        String previousImage = product.getImage();
        // Files are outside the database transaction; retain the old image until commit.
        TransactionSynchronizationManager.registerSynchronization(new TransactionSynchronization() {
            @Override
            public void afterCompletion(int status) {
                uploadService.deleteProductImage(status == STATUS_COMMITTED ? previousImage : fileName);
            }
        });
        String publicUrl = uploadService.buildPublicUrl("products", fileName);
        if (publicUrl.length() > 255) {
            throw new ApiValidationException(Map.of("image", "The public image URL exceeds 255 characters."));
        }
        product.setImage(publicUrl);
    }
}
