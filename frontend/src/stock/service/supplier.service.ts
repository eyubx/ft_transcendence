import { api } from "@/app/lib/http";

import type {
  Supplier,
  CreateSupplierRequest,
  UpdateSupplierRequest,
} from "@/stock/types/supplier";

const BASE_URL = "/api/stock/suppliers";

export const getSuppliers = async (): Promise<Supplier[]> => {
  const { data } = await api.get<Supplier[]>(BASE_URL);

  return data;
};

export const createSupplier = async (
  name: string,
): Promise<Supplier> => {
  const payload: CreateSupplierRequest = { name };

  const { data } = await api.post<Supplier>(BASE_URL, payload);

  return data;
};

export const updateSupplier = async (
  id: number,
  name: string,
): Promise<Supplier> => {
  const payload: UpdateSupplierRequest = { name };

  const { data } = await api.put<Supplier>(
    `${BASE_URL}/${id}`,
    payload,
  );

  return data;
};

export const deleteSupplier = async (
  id: number,
): Promise<void> => {
  await api.delete(`${BASE_URL}/${id}`);
};
