package com.horizon.ecommerce.Services;

import com.horizon.ecommerce.Repositories.productRepository;
import com.horizon.ecommerce.models.product;
import com.horizon.ecommerce.models.ProductPicture;
import com.horizon.ecommerce.DTO.productDTO;
import com.horizon.ecommerce.Services.imageService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;
import java.io.IOException;
import java.util.List;
import java.util.NoSuchElementException;
import java.util.stream.Collectors;
import java.util.Optional;

@Service
public class productService {

    private final productRepository productRepo;
    private final imageService imageService;

    @Autowired
    public productService(productRepository productRepo, imageService imageService) {
        this.productRepo = productRepo;
        this.imageService = imageService;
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
    public void createProduct(productDTO productDTO, MultipartFile file) throws IOException {
        product product = new product(productDTO);

        if (file != null && !file.isEmpty()) {
            String imageUrl = imageService.saveImage(file);
            ProductPicture productPicture = new ProductPicture();
            productPicture.setImageUrl(imageUrl);
            productPicture.setProduct(product);
            product.getPictures().add(productPicture);
        }

        productRepo.save(product);
    }

    public void updateProduct(Long id, productDTO productDTO, MultipartFile file) throws NoSuchElementException, IOException {
        product existingproduct = productRepo.findById(id)
        
                .orElseThrow(() -> new NoSuchElementException("product not found with ID: " + id));
        ProductPicture productPicture = new ProductPicture();
        existingproduct.setName(productDTO.getName());
        existingproduct.setPrice(productDTO.getPrice());

        if (file != null && !file.isEmpty()) {
            String newImageUrl = imageService.saveImage(file);
            productPicture.setImageUrl(newImageUrl);
        }

        productRepo.save(existingproduct);
    }

    public void deleteProduct(Long id) throws NoSuchElementException {
        if (!productRepo.existsById(id)) {
            throw new NoSuchElementException("product not found");
        }
        productRepo.deleteById(id);
    }

    public List<productDTO> findProductsByName(String name) {
        
        return productRepo.findByNameContainingIgnoreCase(name).stream()
            .map(productDTO::new)
            .collect(Collectors.toList());
    }
}