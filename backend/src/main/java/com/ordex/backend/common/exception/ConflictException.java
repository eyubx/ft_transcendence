package com.ordex.backend.common.exception;

/**
 * Thrown when a request is valid but conflicts with the current state of the
 * resource (already archived, already active, duplicate name...).
 *
 * <p>Mapped to HTTP 409 instead of the 400 that a generic
 * {@link IllegalArgumentException} produced.</p>
 */
public class ConflictException extends RuntimeException {

    public ConflictException(String message) {
        super(message);
    }
}
