package com.ordex.backend.supplier.service;

import java.util.List;

import com.ordex.backend.supplier.api.dto.SupplierRequest;
import com.ordex.backend.supplier.api.dto.SupplierResponse;

public interface SupplierService {

    List<SupplierResponse> getSuppliers();

    SupplierResponse createSupplier(SupplierRequest request);

    SupplierResponse updateSupplier(Long id, SupplierRequest request);

    void deleteSupplier(Long id);
}
