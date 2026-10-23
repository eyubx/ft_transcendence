export { cn } from "cn";

import type { paths } from "@/stock/src/types/api";
import createFetchClient from "openapi-fetch";
import createClient from "openapi-react-query";

const fetchClient = createFetchClient<paths>({
  baseUrl: "http://localhost:8080",
});

export const $api = createClient(fetchClient);
