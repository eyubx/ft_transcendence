package com.ordex.backend.common.service;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.nio.file.StandardCopyOption;
import java.util.UUID;

@Service
public class LocalUploadService {
    private final Path avatarDir;
    private final Path productDir;

    public LocalUploadService(@Value("${app.upload.root-dir}") String rootDir) throws IOException {
        this.avatarDir = Paths.get(rootDir, "avatars").toAbsolutePath().normalize();
        this.productDir = Paths.get(rootDir, "products").toAbsolutePath().normalize();
    }

    public String replaceAvatar(MultipartFile file, String oldFileName) throws IOException {
        if (oldFileName != null  && !oldFileName.isBlank()) {
            Files.deleteIfExists(avatarDir.resolve(oldFileName).normalize());
        }

        String extension = getSafeExtension(file.getOriginalFilename());
        String fileName = UUID.randomUUID() + extension;

        Path newPath = avatarDir.resolve(fileName).normalize();
        if (!newPath.startsWith(avatarDir)) {
            throw new IllegalArgumentException("Invalid file path");
        }
        Files.copy(file.getInputStream(), newPath, StandardCopyOption.REPLACE_EXISTING);
//        System.out.println("File uploaded: " + newPath + " " + Files.exists(newPath));
        return fileName;

    }

    private String getSafeExtension(String original) {
        if (original == null || !original.contains(".")) return ".png";
        String ext = original.substring(original.lastIndexOf(".")).toLowerCase();
        return switch (ext) {
            case ".jpg", ".jpeg", ".png", ".webp" -> ext;
            default -> throw new IllegalArgumentException("Unsupported image type");
        };
    }
}
