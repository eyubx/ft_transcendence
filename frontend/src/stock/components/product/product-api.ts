import { queryOptions } from "@tanstack/react-query";
import { api } from "@/app/lib/http";
import type { PageMetadata } from "@/stock/types/inventory";

export type ProductCategory = { id: number; title: string };
export type RecipeIngredient = {
  ingredientId: number;
  name: string;
  unit: string;
  requiredAmount: number;
};
export type SupplementOption = {
  id: number;
  title: string;
  type: string | null;
  price: number | null;
};
export type ProductSupplement = {
  supplementId: number;
  title: string;
  type: string | null;
  basePrice: number;
  price: number;
};
export type Product = {
  id: number;
  title: string;
  description: string | null;
  price: number;
  image: string | null;
  category: ProductCategory;
  ingredients: RecipeIngredient[];
  supplements: ProductSupplement[];
};
export type ProductPayload = {
  title: string;
  description: string;
  price: number;
  categoryId: number;
  ingredients: { ingredientId: number; requiredAmount: number }[];
  supplements: { supplementId: number; price: number }[];
};
export type ProductListParams = {
  page: number;
  size: number;
  search: string;
  categoryId?: number;
};
export type ProductPage = { content: Product[]; page: PageMetadata };

export type SupplementPayload = {
  title: string;
  type: string;
  price: number;
};

const url = "/stock/products";
const categoriesUrl = `${url}/categories`;
const supplementsUrl = `${url}/supplements`;
export const productsKey = ["stock", "products"] as const;
export const productSupplementOptionsQuery = queryOptions({
  queryKey: ["stock", "product-supplements"],
  queryFn: async () =>
    (await api.get<SupplementOption[]>(supplementsUrl)).data,
});
export const productCategoriesQuery = queryOptions({
  queryKey: ["stock", "product-categories"],
  queryFn: async () => (await api.get<ProductCategory[]>(categoriesUrl)).data,
});

export const productCategoryApi = {
  create: async (title: string) =>
    (await api.post<ProductCategory>(categoriesUrl, { title })).data,
  update: async (id: number, title: string) =>
    (await api.put<ProductCategory>(`${categoriesUrl}/${id}`, { title })).data,
  delete: async (id: number) => {
    await api.delete(`${categoriesUrl}/${id}`);
  },
};

export const productSupplementApi = {
  create: async (payload: SupplementPayload) =>
    (await api.post<SupplementOption>(supplementsUrl, payload)).data,
  update: async (id: number, payload: SupplementPayload) =>
    (await api.put<SupplementOption>(`${supplementsUrl}/${id}`, payload))
      .data,
  delete: async (id: number) => {
    await api.delete(`${supplementsUrl}/${id}`);
  },
};

export const productApi = {
  list: async (params: ProductListParams) =>
    (await api.get<ProductPage>(url, { params })).data,
  get: async (id: number) => (await api.get<Product>(`${url}/${id}`)).data,
  save: async (payload: ProductPayload, image?: File, id?: number) => {
    const body = new FormData();
    body.append(
      "product",
      new Blob([JSON.stringify(payload)], { type: "application/json" }),
    );
    if (image) body.append("image", image);
    const config = { headers: { "Content-Type": undefined } };
    return (
      id === undefined
        ? await api.post<Product>(url, body, config)
        : await api.put<Product>(`${url}/${id}`, body, config)
    ).data;
  },
  delete: async (id: number) => {
    await api.delete(`${url}/${id}`);
  },
};
