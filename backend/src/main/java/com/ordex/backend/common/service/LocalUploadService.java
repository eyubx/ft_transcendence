package com.ordex.backend.common.service;

import org.apache.tika.Tika;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;
import org.springframework.web.servlet.support.ServletUriComponentsBuilder;

import java.io.IOException;
import java.io.InputStream;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.nio.file.StandardCopyOption;
import java.util.Set;
import java.util.UUID;

@Service
public class LocalUploadService {


    private static final Tika TIKA = new Tika();
    
    private static final Set<String> ALLOWED_MIME_TYPES = Set.of(
            "image/jpeg",
            "image/png",
            "image/gif",
            "image/webp",
            "image/apng"
    );

    private final Path avatarDir;
    private final Path productDir;

    public LocalUploadService(@Value("${app.upload.root-dir}") String rootDir) throws IOException {
        this.avatarDir = Paths.get(rootDir, "avatars").toAbsolutePath().normalize();
        this.productDir = Paths.get(rootDir, "products").toAbsolutePath().normalize();
    }

    public String replaceAvatar(MultipartFile file, String oldFileName) throws IOException {
        if (oldFileName != null && !oldFileName.isBlank()) {
            Files.deleteIfExists(avatarDir.resolve(oldFileName).normalize());
        }

        validateImage(file);

        String extension = getSafeExtension(file.getOriginalFilename());
        String fileName = UUID.randomUUID() + extension;

        Path newPath = avatarDir.resolve(fileName).normalize();
        if (!newPath.startsWith(avatarDir)) {
            throw new IllegalArgumentException("Invalid file path");
        }
        Files.copy(file.getInputStream(), newPath, StandardCopyOption.REPLACE_EXISTING);
        return fileName;
    }

    public String addProductImage(MultipartFile file) throws IOException {
        return null;
    }

    public static String buildPublicUrl(String folder, String fileName) {
        if (fileName == null || fileName.isBlank()) {
            return null;
        }
        return ServletUriComponentsBuilder.fromCurrentContextPath()
                .path("/uploads/")
                .path(folder)
                .path("/")
                .path(fileName)
                .toUriString();
    }

    private String getSafeExtension(String original) {
        if (original == null || !original.contains("."))
            return ".png";
        String ext = original.substring(original.lastIndexOf(".")).toLowerCase();
        return switch (ext) {
            case ".jpg", ".jpeg", ".png", ".webp" -> ext;
            default -> throw new IllegalArgumentException("Unsupported image type");
        };
    }

    private void validateImage(MultipartFile file) {
        if (file == null || file.isEmpty()) {
            throw new IllegalArgumentException("File cannot be empty.");
        }

        try (InputStream inputStream = file.getInputStream()) {
            String detectedMimeType = TIKA.detect(inputStream, file.getOriginalFilename());

            if (!ALLOWED_MIME_TYPES.contains(detectedMimeType)) {
                throw new IllegalArgumentException("Unsupported file type: " + detectedMimeType);
            }

        } catch (IOException e) {
            throw new RuntimeException("Failed to read file stream for validation.", e);
        }
    }
}
