import { api } from "@/app/lib/http";

import type {
  Category,
  CreateCategoryRequest,
  UpdateCategoryRequest,
} from "@/stock/types/category";

const BASE_URL = "/api/stock/categories";

export const getCategories = async (): Promise<Category[]> => {
  const { data } = await api.get<Category[]>(BASE_URL);

  return data;
};

export const createCategory = async (
  title: string,
): Promise<Category> => {
  const payload: CreateCategoryRequest = { title };

  const { data } = await api.post<Category>(BASE_URL, payload);

  return data;
};

export const updateCategory = async (
  id: number,
  title: string,
): Promise<Category> => {
  const payload: UpdateCategoryRequest = { title };

  const { data } = await api.put<Category>(
    `${BASE_URL}/${id}`,
    payload,
  );

  return data;
};

export const deleteCategory = async (
  id: number,
): Promise<void> => {
  await api.delete(`${BASE_URL}/${id}`);
};
