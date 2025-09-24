package com.horizon.ecommerce.controllers;
import com.horizon.ecommerce.Services.CategoryService;
import com.horizon.ecommerce.DTO.categoryDTO;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api/v1/categories")
public class CategoryController {
    private final CategoryService categoryService;

    public CategoryController(CategoryService categoryService) {
        this.categoryService = categoryService;
    }

    @GetMapping
    public List<categoryDTO> getAllCategories() {
        return categoryService.getAllCategories();
    }
}
