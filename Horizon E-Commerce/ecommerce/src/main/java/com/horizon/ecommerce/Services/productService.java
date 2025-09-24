package com.horizon.ecommerce.Services;

import com.horizon.ecommerce.Repositories.productRepository;
import com.horizon.ecommerce.models.product;
import com.horizon.ecommerce.models.Category;

import com.horizon.ecommerce.Repositories.BrandRepository;
import com.horizon.ecommerce.Repositories.CategoryRepository;
import com.horizon.ecommerce.models.Brand;

import com.horizon.ecommerce.models.ProductPicture;
import com.horizon.ecommerce.DTO.productDTO;
import com.horizon.ecommerce.Services.imageService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;
import org.springframework.transaction.annotation.Transactional;
import java.io.IOException;
import java.util.ArrayList;
import java.util.List;
import java.util.NoSuchElementException;
import java.util.stream.Collectors;
import java.util.Optional;

@Service
public class productService {

    private final productRepository productRepo;
    private final imageService imageService;
    private final BrandRepository brandRepository;
    private final CategoryRepository categoryRepository;
    @Autowired
    public productService(productRepository productRepo, imageService imageService,BrandRepository brandRepository, CategoryRepository categoryRepository) {
        this.productRepo = productRepo;
        this.imageService = imageService;
        this.brandRepository = brandRepository;
        this.categoryRepository = categoryRepository;
    }

    public List<productDTO> getAllProducts() {
        List<product> products = productRepo.findAll();
        return productRepo.findAll()
                .stream()
                .map(productDTO::new)
                .collect(Collectors.toList());
    }

    public Optional<productDTO> getProductById(Long id) {
        return productRepo.findById(id)
                .map(productDTO::new);
 
    }    

 public void createProduct(productDTO productDTO, List<MultipartFile> files) throws IOException {
    product product = new product(productDTO);
    product.setPictures(new ArrayList<>()); 

    if (files != null && !files.isEmpty()) {
        for (MultipartFile file : files) {
            String imageUrl = imageService.saveImage(file);
            ProductPicture productPicture = new ProductPicture();
            productPicture.setImageUrl(imageUrl);
            productPicture.setProduct(product);
            product.getPictures().add(productPicture);
        }
    }
    productRepo.save(product);
}

public void updateProduct(Long id, productDTO productDTO, List<MultipartFile> files) throws NoSuchElementException, IOException {
    product existingProduct = productRepo.findById(id)
        .orElseThrow(() -> new NoSuchElementException("product not found with ID: " + id));

    existingProduct.setName(productDTO.getName());
    existingProduct.setPrice(productDTO.getPrice());
    existingProduct.setDescription(productDTO.getDescription());
    existingProduct.setIsFeatured(productDTO.getIsFeatured());
    existingProduct.setIsTrending(productDTO.getIsTrending());
    existingProduct.setStockQuantity(productDTO.getStockQuantity());
    
    Optional<Brand> brand = brandRepository.findById(productDTO.getBrand().getId());
    if (brand.isPresent()) {
        existingProduct.setBrand(brand.get());
    }
    
    Optional<Category> category = categoryRepository.findById(productDTO.getCategory().getId());
    if (category.isPresent()) {
        existingProduct.setCategory(category.get());
    }

    if (files != null && !files.isEmpty()) {
        
        if (existingProduct.getPictures() == null) {
            existingProduct.setPictures(new ArrayList<>());
        }
        
        for (MultipartFile file : files) {
            String newImageUrl = imageService.saveImage(file);
            ProductPicture productPicture = new ProductPicture();
            productPicture.setImageUrl(newImageUrl);
            productPicture.setProduct(existingProduct); 
            existingProduct.getPictures().add(productPicture); 
        }
    }

    productRepo.save(existingProduct);
}
    @Transactional
public void deleteProduct(Long id) {
    product product = productRepo.findById(id)
        .orElseThrow(() -> new RuntimeException("Product not found"));
    
    productRepo.delete(product); // cascades to pictures automatically
}

    public List<productDTO> findProductsByName(String name) {
        
        return productRepo.findByNameContainingIgnoreCase(name).stream()
            .map(productDTO::new)
            .collect(Collectors.toList());
    }
}