package com.horizon.ecommerce.Services;

import com.horizon.ecommerce.DTO.categoryDTO;
import com.horizon.ecommerce.DTO.productDTO;
import com.horizon.ecommerce.models.Category;
import com.horizon.ecommerce.Repositories.CategoryRepository;
import org.springframework.stereotype.Service;

import java.util.stream.Collectors;
import java.util.List;

@Service
public class CategoryService {
    private final CategoryRepository categoryRepository;

    public CategoryService(CategoryRepository categoryRepository) {
        this.categoryRepository = categoryRepository;
    }

    

    public List<categoryDTO> getAllCategories() {
        return categoryRepository.findAll().stream()
            .map(this::convertToDTO)
            .collect(Collectors.toList());
    }

    private categoryDTO convertToDTO(Category category) {
        categoryDTO dto = new categoryDTO();
        dto.setId(category.getId());
        dto.setName(category.getName());
        
        List<productDTO> productDTOs = category.getProducts().stream()
           .map(p -> new productDTO(p))
           .collect(Collectors.toList());

        dto.setProducts(productDTOs);
        return dto;
    }
}
