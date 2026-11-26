package com.ordex.backend.config;

import java.util.stream.IntStream;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.boot.ApplicationArguments;
import org.springframework.boot.ApplicationRunner;
import org.springframework.stereotype.Component;
import org.springframework.transaction.annotation.Transactional;

import com.ordex.backend.common.entity.RestaurantTable;
import com.ordex.backend.common.repository.RestaurantTableRepository;

@Component
public class RestaurantTableBootstrapRunner implements ApplicationRunner {

    private final RestaurantTableRepository restaurantTableRepository;
    private final int initialTableCount;

    public RestaurantTableBootstrapRunner(RestaurantTableRepository restaurantTableRepository,
            @Value("${app.initial-table-count}") int initialTableCount) {
        if (initialTableCount < 0 || initialTableCount > 1000) {
            throw new IllegalArgumentException("INITIAL_TABLE_COUNT must be between 0 and 1000.");
        }
        this.restaurantTableRepository = restaurantTableRepository;
        this.initialTableCount = initialTableCount;
    }

    @Override
    @Transactional
    public void run(ApplicationArguments args) {
        if (initialTableCount == 0 || restaurantTableRepository.count() > 0) {
            return;
        }

        var tables = IntStream.rangeClosed(1, initialTableCount)
                .mapToObj(number -> RestaurantTable.builder()
                        .name(String.format("T-%03d", number))
                        .build())
                .toList();
        restaurantTableRepository.saveAll(tables);
    }
}
