package com.horizon.ecommerce.Services;
import com.horizon.ecommerce.Services.imageService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import com.horizon.ecommerce.Repositories.imageRepository;

import org.springframework.web.multipart.MultipartFile;
import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.util.UUID;

@Service
public class imageService {
    private final imageRepository imageRepo;
    @Autowired
    public imageService(imageRepository imageRepo){
        this.imageRepo= imageRepo;
    }
    // Define the directory where images will be stored
    private final Path rootLocation = Paths.get("src/main/resources/static/images");

    /**
     * Saves an uploaded MultipartFile to the file system.
     * * @param file The uploaded file.
     * @return The relative URL/path of the saved image.
     * @throws IOException if the file cannot be stored.
     */
    public String saveImage(MultipartFile file) throws IOException {
        // Create the storage directory if it doesn't exist
        Files.createDirectories(rootLocation);

        // Generate a unique file name to avoid conflicts
        String uniqueFileName = UUID.randomUUID().toString() + "_" + file.getOriginalFilename();
        
        try {
            // Copy the file's input stream to the target location
            Files.copy(file.getInputStream(), this.rootLocation.resolve(uniqueFileName));
            
            // Return the relative URL that can be stored in the database
            return "/images/" + uniqueFileName;
        } catch (Exception e) {
            throw new IOException("Could not store the file. Error: " + e.getMessage(), e);
        }
    }
}
