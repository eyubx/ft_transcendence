package com.ordex.backend.common.exception;

import java.util.Map;

public class ApiValidationException extends RuntimeException {
    private final Map<String, String> errors;

    public ApiValidationException(Map<String, String> errors) {
        super("Validation failed");
        this.errors = Map.copyOf(errors);
    }

    public Map<String, String> getErrors() {
        return errors;
    }
}
