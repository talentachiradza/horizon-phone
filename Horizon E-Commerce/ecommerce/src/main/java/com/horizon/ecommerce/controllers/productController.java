package com.horizon.ecommerce.controllers;

import com.horizon.ecommerce.DTO.productDTO;
import com.horizon.ecommerce.Services.productService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.util.List;
import java.util.NoSuchElementException;
import java.util.Optional;

@RestController
@RequestMapping("api/v1/products")
public class productController {

    private final productService productService;

    @Autowired
    public productController(productService productService) {
        this.productService = productService;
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

    @PostMapping
    public void createProduct(@RequestPart("product") productDTO productDTO,
                              @RequestPart("file") MultipartFile file) throws IOException {
        productService.createProduct(productDTO, file);
    }

    @PutMapping("/{id}")
    public void updateProduct(@PathVariable Long id,
                              @RequestPart("product") productDTO productDTO,
                              @RequestPart(value = "file", required = false) MultipartFile file) throws IOException {
        productService.updateProduct(id, productDTO, file);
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
}