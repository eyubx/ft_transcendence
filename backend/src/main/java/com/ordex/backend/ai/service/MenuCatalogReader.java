package com.ordex.backend.ai.service;

import com.ordex.backend.common.entity.IngredientProduct;
import com.ordex.backend.common.entity.Product;
import com.ordex.backend.common.entity.SupplementProduct;
import com.ordex.backend.common.repository.IngredientProductRepository;
import com.ordex.backend.common.repository.ProductRepository;
import com.ordex.backend.common.repository.SupplementProductRepository;
import java.util.List;
import java.util.stream.Collectors;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Isolation;
import org.springframework.transaction.annotation.Transactional;

@Service
@RequiredArgsConstructor
public class MenuCatalogReader {

    private final ProductRepository productRepository;
    private final IngredientProductRepository ingredientProductRepository;
    private final SupplementProductRepository supplementProductRepository;

    @Transactional(readOnly = true)
    public List<Long> availableProductIds() {
        return productRepository.findAvailableProductIds();
    }

    /** One ready-to-embed text block per active product, in the format the RAG stores as-is. */
    @Transactional(readOnly = true, isolation = Isolation.REPEATABLE_READ)
    public List<String> snapshot() {
        var products = productRepository.findActiveCatalogProducts();
        if (products.isEmpty()) {
            return List.of();
        }
        var ids = products.stream().map(Product::getId).toList();
        var ingredients = ingredientProductRepository.findByProductIdIn(ids).stream()
                .collect(Collectors.groupingBy(link -> link.getProduct().getId()));
        var supplements = supplementProductRepository.findByProductIdIn(ids).stream()
                .filter(link -> Boolean.TRUE.equals(link.getStatus()))
                .collect(Collectors.groupingBy(link -> link.getProduct().getId()));

        return products.stream().map(product -> document(product,
                supplementTitles(supplements.getOrDefault(product.getId(), List.of())),
                ingredientNames(ingredients.getOrDefault(product.getId(), List.of())))).toList();
    }

    static String document(Product product, List<String> supplements, List<String> ingredients) {
        return String.join("\n",
                "Title: " + oneLine(product.getTitle(), "Untitled"),
                "Id in our application: " + product.getId(),
                "Category: " + oneLine(product.getCategory().getTitle(), "Uncategorized"),
                "Description: " + oneLine(product.getDescription(), "Not provided"),
                "Supplements: " + list(supplements),
                "Ingredients: " + list(ingredients));
    }

    private static String list(List<String> values) {
        var joined = values.stream().map(value -> oneLine(value, "")).filter(value -> !value.isEmpty())
                .collect(Collectors.joining(", "));
        return joined.isEmpty() ? "None" : joined;
    }

    // Newlines are collapsed so a field can never fake a "---" separator or another field line.
    private static String oneLine(String value, String fallback) {
        if (value == null || value.isBlank()) {
            return fallback;
        }
        return value.replaceAll("\\s+", " ").strip();
    }

    private List<String> supplementTitles(List<SupplementProduct> links) {
        return links.stream().map(link -> link.getSupplement().getTitle()).distinct().sorted().toList();
    }

    private List<String> ingredientNames(List<IngredientProduct> links) {
        return links.stream().map(link -> link.getIngredient().getName()).distinct().sorted().toList();
    }
}
