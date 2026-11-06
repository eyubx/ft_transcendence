import type { UseFormSetError, FieldValues, Path } from 'react-hook-form';
import { AxiosError } from 'axios';
import type { ApiError } from "@/accounts/types";

export function apiValidationErrors<T extends FieldValues>(
    error: AxiosError<ApiError>,
    setError: UseFormSetError<T>
): boolean {
    const axiosError = error as AxiosError<Record<string, string>>;
    if (axiosError.response?.status === 400 && axiosError.response.data) {
        const serverErrors = axiosError.response.data;

        Object.entries(serverErrors).forEach(([field, message]) => {
            setError(field as Path<T>, {
                type: 'server',
                message: message,
            });
        });
        return true;
    }
    return false;
}
