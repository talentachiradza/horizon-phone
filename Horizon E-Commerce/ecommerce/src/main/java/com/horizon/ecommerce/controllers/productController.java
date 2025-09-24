package com.horizon.ecommerce.controllers;

import com.horizon.ecommerce.DTO.productDTO;
import com.horizon.ecommerce.Services.productService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import com.fasterxml.jackson.databind.ObjectMapper;
import org.springframework.http.HttpStatus;
import java.util.Map;

import com.horizon.ecommerce.Repositories.BrandRepository;
import com.horizon.ecommerce.Repositories.CategoryRepository;
import com.horizon.ecommerce.Repositories.productRepository;
import com.horizon.ecommerce.Services.imageService;

import com.horizon.ecommerce.models.Brand;
import com.horizon.ecommerce.models.Category;
import com.horizon.ecommerce.models.product;
import com.horizon.ecommerce.models.ProductPicture;


import java.io.IOException;
import java.util.List;
import java.util.NoSuchElementException;
import java.util.Optional;

@RestController
@RequestMapping("api/v1/products")
public class productController {

    private final productService productService;
    private final BrandRepository brandRepository;
    private final CategoryRepository categoryRepository;
    private final imageService imageService;
    private final productRepository productRepo;

    @Autowired
    public productController(
            productService productService,
            BrandRepository brandRepository,
            CategoryRepository categoryRepository,
            imageService imageService,
            productRepository productRepo) {
        this.productService = productService;
        this.brandRepository = brandRepository;
        this.categoryRepository = categoryRepository;
        this.imageService = imageService;
        this.productRepo = productRepo;
    }

    @GetMapping
    public List<productDTO> getAllProducts() {
        return productService.getAllProducts();
    }

    @GetMapping("/{id}")
    public ResponseEntity<productDTO> getProductById(@PathVariable Long id) {
        Optional<productDTO> product = productService.getProductById(id);
        return product.map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

  


    @PutMapping("/{id}")
    public ResponseEntity<?> updateProduct(
            @PathVariable Long id,
            @RequestParam("product") String productJson,
            @RequestParam(value = "pictures", required = false) List<MultipartFile> pictures
    ) {
        try {
            // Deserialize JSON to DTO
            ObjectMapper mapper = new ObjectMapper();
            productDTO dto = mapper.readValue(productJson, productDTO.class);

            // Call service to update
            productService.updateProduct(id, dto, pictures);

            return ResponseEntity.ok(Map.of("message", "Product updated successfully"));

        } catch (NoSuchElementException e) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND)
                    .body(Map.of("error", e.getMessage()));
        } catch (IOException e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body(Map.of("error", "Failed to save images: " + e.getMessage()));
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body(Map.of("error", "Something went wrong: " + e.getMessage()));
        }
    }

                        
    @DeleteMapping("/{id}")
    public void deleteProduct(@PathVariable Long id) {
        productService.deleteProduct(id);
    }

    @GetMapping("/search")
    public ResponseEntity<List<productDTO>> searchProductsByName(@RequestParam String name) {
        List<productDTO> products = productService.findProductsByName(name);
        if (products.isEmpty()) {
            return ResponseEntity.noContent().build();
        }
        return ResponseEntity.ok(products);
    }




    @PostMapping
    public ResponseEntity<?> createProduct(
            @RequestParam("product") String productJson,
            @RequestParam(value = "pictures", required = false) List<MultipartFile> files
    ) {
        try {
            ObjectMapper mapper = new ObjectMapper();
            productDTO dto = mapper.readValue(productJson, productDTO.class);

            product product = new product(dto);

            // Fetch Brand and Category
            Brand brand = brandRepository.findById(dto.getBrand().getId())
                    .orElseThrow(() -> new RuntimeException("Brand not found"));
            Category category = categoryRepository.findById(dto.getCategory().getId())
                    .orElseThrow(() -> new RuntimeException("Category not found"));

            product.setBrand(brand);
            product.setCategory(category);

            // handle images
            if (files != null) {
                for (MultipartFile file : files) {
                    String imageUrl = imageService.saveImage(file);
                    ProductPicture pic = new ProductPicture();
                    pic.setImageUrl(imageUrl);
                    pic.setProduct(product);
                    product.getPictures().add(pic);
                }
            }

            productRepo.save(product);
            return ResponseEntity.ok(Map.of("message", "Product created successfully"));

        } catch (Exception e) {
            e.printStackTrace();
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body(Map.of("error", e.getMessage()));
        }
    }
    
}