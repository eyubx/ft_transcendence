package com.ordex.backend.common.validation;

public class PasswordPolicy {
    public static final String REGEX = "^(?=.*[0-9])(?=.*[a-z])(?=.*[A-Z])(?=.*[@#$%^&+=!_])(?=\\S+$).*$";
    public static final String MESSAGE = "Password must contain uppercase, lowercase, number, and special character";
}
