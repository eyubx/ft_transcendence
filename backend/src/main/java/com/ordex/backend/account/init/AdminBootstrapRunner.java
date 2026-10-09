package com.ordex.backend.account.init;

import com.ordex.backend.common.entity.User;
import com.ordex.backend.common.enums.UserRole;
import com.ordex.backend.common.repository.UserRepository;
import org.springframework.boot.ApplicationArguments;
import org.springframework.boot.ApplicationRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

import java.io.Console;
import java.util.Arrays;

@Component
public class AdminBootstrapRunner implements ApplicationRunner {

    private final UserRepository userRepository;
    private final PasswordEncoder encoder;

    public AdminBootstrapRunner(UserRepository userRepository, PasswordEncoder encoder) {
        this.userRepository = userRepository;
        this.encoder = encoder;
    }

    @Override
    public void run(ApplicationArguments args) {
        if (userRepository.count() > 0) {
            return;
        }
        System.out.println("Admin Setup: ");
        Console console = System.console();
        String username;
        String email;
        do {
            username = console.readLine("Username: ");
            if (username.isEmpty()) {
                System.out.println("Invalid username. Try again.");
            }
        } while (username.isEmpty());

        do {
            email = console.readLine("Email: ");
            if (email.isEmpty()) {
                System.out.println("Invalid email. Try again.");
            }
        } while (email.isEmpty());

        char[] password;
        char[] passwordConfirm;
        do {
            password = console.readPassword("Password: ");
            passwordConfirm = console.readPassword("Confirm password: ");
            if (!Arrays.equals(password, passwordConfirm)) {
                System.out.println("Passwords do not match. Try again.");
            }
        } while (!Arrays.equals(password, passwordConfirm));
        User user = new User();
        user.setUsername(username);
        user.setEmail(email);
        user.setPassword(encoder.encode(new String(password)));
        user.setRole(UserRole.MANAGER);
        userRepository.save(user);
        Arrays.fill(password, '\0');
        Arrays.fill(passwordConfirm, '\0');
    }
}
