package com.horizon.ecommerce.controllers;

import com.horizon.ecommerce.DTO.brandDTO;
import com.horizon.ecommerce.Services.BrandService;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api/v1/brands")
public class BrandController {
    private final BrandService brandService; 

    public BrandController(BrandService brandService) {
        this.brandService = brandService;
    }

    @GetMapping
    public List<brandDTO> getAllBrands() {
        return brandService.getAllBrands(); 
    }
}