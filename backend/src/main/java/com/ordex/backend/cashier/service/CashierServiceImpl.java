package com.ordex.backend.cashier.service;

import com.ordex.backend.cashier.dto.SessionBillResponse;
import com.ordex.backend.cashier.dto.TableInfo;
import com.ordex.backend.cashier.dto.TablesResponse;
import com.ordex.backend.common.entity.RestaurantTable;
import com.ordex.backend.common.repository.RestaurantTableRepository;
import com.ordex.backend.common.repository.SessionRepository;
import com.ordex.backend.common.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;

@Service
@RequiredArgsConstructor
@RequiredArgsConstructor
public class CashierServiceImpl implements CashierService{
    private final RestaurantTableRepository restaurantTableRepository;
    private final SessionRepository sessionRepository; // testing purpose
//    private final UserRepository userRepository; // testing purpose

    public TablesResponse getAllRestaurantTable()
    {
        List<RestaurantTable> entityList = restaurantTableRepository.findAll();

        List<TableInfo> TablesInfo = entityList.stream().map(entityInfo -> new TableInfo(entityInfo.getId(), entityInfo.getName(),
                                                                                                        entityInfo.getStatus()
                                                                                                        , entityInfo.getNeedAttention())).toList();
        int availableCount,occupiedCount,needsAttentionCount;

        availableCount = restaurantTableRepository.countByStatusFalse();
        occupiedCount = restaurantTableRepository.countByStatusTrue();
        needsAttentionCount = restaurantTableRepository.countByNeedAttentionTrue();

        return (new TablesResponse(TablesInfo, availableCount, occupiedCount, needsAttentionCount));
    };

    public SessionBillResponse getBill(long tableId){

        Session session = sessionRepository.findByTable_IdAndEndedAtIsNull(tableId).orElseThrow(()  -> new ResponseStatusException(
                HttpStatus.NOT_FOUND, "The session that have this table does not exist"));



    }

}
