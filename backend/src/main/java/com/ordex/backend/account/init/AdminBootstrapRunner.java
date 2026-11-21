package com.ordex.backend.account.init;

import com.ordex.backend.common.entity.RestaurantTable;
import com.ordex.backend.common.entity.StaffAccount;
import com.ordex.backend.common.entity.User;
import com.ordex.backend.common.entity.UserProfile;
import com.ordex.backend.common.enums.UserRole;
import com.ordex.backend.common.repository.RestaurantTableRepository;
import com.ordex.backend.common.repository.StaffAccountRepository;
import com.ordex.backend.common.repository.UserProfileRepository;
import com.ordex.backend.common.repository.UserRepository;
import org.springframework.boot.ApplicationArguments;
import org.springframework.boot.ApplicationRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;
import org.springframework.transaction.annotation.Transactional;

import java.io.Console;
import java.util.Arrays;
import java.util.List;
import java.util.Scanner;
import java.util.stream.IntStream;

@Component
public class AdminBootstrapRunner implements ApplicationRunner {

    private final RestaurantTableRepository restaurantTableRepository;
    private final UserRepository userRepository;
    private final PasswordEncoder encoder;
    private final UserProfileRepository userProfileRepository;
    private final StaffAccountRepository staffAccountRepository;

    public AdminBootstrapRunner(UserRepository userRepository, PasswordEncoder encoder,
            UserProfileRepository userProfileRepository, StaffAccountRepository staffAccountRepository,
            RestaurantTableRepository restaurantTableRepository) {
        this.userRepository = userRepository;
        this.encoder = encoder;
        this.userProfileRepository = userProfileRepository;
        this.staffAccountRepository = staffAccountRepository;
        this.restaurantTableRepository = restaurantTableRepository;
    }

    @Override
    @Transactional
    public void run(ApplicationArguments args) {
        if (userRepository.count() > 0) {
            return;
        }

        Scanner scanner = new Scanner(System.in);
        try {

            System.out.println("Admin Setup: ");
            Console console = System.console();
            String username;
            String email;
            int tableCount;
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

            do {

                System.out.print("How many tables you have at your restaurant [0-1000]: ");
                tableCount = scanner.nextInt();
                if (tableCount < 0 || tableCount > 1000) {
                    System.out.println("Invalid table number. Try again.");
                }
            } while (tableCount < 0 || tableCount > 1000);

            StaffAccount staffAccount = new StaffAccount();
            staffAccount.setRole(UserRole.MANAGER);
            staffAccountRepository.save(staffAccount);

            User user = new User();
            user.setUsername(username);
            user.setEmail(email);
            user.setPassword(encoder.encode(new String(password)));
            user.setStaffAccount(staffAccount);
            userRepository.save(user);

            UserProfile userProfile = new UserProfile();
            userProfile.setFirstName("FIRST");
            userProfile.setLastName("ADMIN");
            userProfile.setStaffAccount(staffAccount);
            userProfileRepository.saveAndFlush(userProfile);

            staffAccount.setUser(user);
            staffAccount.setUserProfile(userProfile);

            Arrays.fill(password, '\0');
            Arrays.fill(passwordConfirm, '\0');

            List<RestaurantTable> tables = IntStream.rangeClosed(1, tableCount)
                    .mapToObj(item -> RestaurantTable.builder()
                            .name(String.format("T-%03d", item))
                            .build())
                    .toList();
            restaurantTableRepository.saveAll(tables);

        } catch (Exception e) {
            System.out.println("Error initialization: " + e.getMessage());
        }
        scanner.close();
    }
}
