import type { UseFormSetError, FieldValues, Path } from 'react-hook-form';
import { AxiosError } from 'axios';

export function apiValidationErrors<TFieldValues extends FieldValues>(
    error: unknown,
    setError: UseFormSetError<TFieldValues>
): boolean {
    const axiosError = error as AxiosError<Record<string, string>>;
    if (axiosError.response?.status === 400 && axiosError.response.data) {
        const serverErrors = axiosError.response.data;

        Object.entries(serverErrors).forEach(([field, message]) => {
            setError(field as Path<TFieldValues>, {
                type: 'server',
                message: message,
            });
        });

        return true;
    }
    return false;
}
