package com.horizon.ecommerce.Services;

import com.horizon.ecommerce.DTO.brandDTO;
import com.horizon.ecommerce.models.Brand;
import com.horizon.ecommerce.Repositories.BrandRepository;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
public class BrandService {
    private final BrandRepository brandRepository;

    public BrandService(BrandRepository brandRepository) {
        this.brandRepository = brandRepository;
    }

    public List<brandDTO> getAllBrands() {
        return brandRepository.findAll().stream()
                .map(this::convertToDTO)
                .collect(Collectors.toList());
    }

    private brandDTO convertToDTO(Brand brand) {
        return new brandDTO(brand.getId(), brand.getName());
    }
}