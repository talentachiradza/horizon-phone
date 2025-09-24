package com.horizon.ecommerce.DTO;

import com.horizon.ecommerce.models.product;
import com.horizon.ecommerce.DTO.productPictureDTO;
import com.horizon.ecommerce.DTO.brandDTO;
import com.horizon.ecommerce.DTO.categoryDTO;
import java.util.List;
import java.util.stream.Collectors;

public class productDTO {

    private Long id;
    private String name;
    private Double price;
    private String description;
    private String imageUrl;
    private Boolean isFeatured;
    private Boolean isTrending;
    private Long stockQuantity;
    
    private brandDTO brand;
    private categoryDTO category;
    private List<productPictureDTO> pictures;

    public productDTO() {
    }
    
    public productDTO(product product) {
        this.id = product.getId();
        this.name = product.getName();
        this.description = product.getDescription();
        this.price = product.getPrice();
        this.isFeatured = product.getIsFeatured();
        this.isTrending = product.getIsTrending();
        this.stockQuantity = product.getStockQuantity();

        // Mapping a single brand and category
        if (product.getBrand() != null) {
            this.brand = new brandDTO(product.getBrand().getId(), product.getBrand().getName());
        }
        if (product.getCategory() != null) {
            this.category = new categoryDTO(product.getCategory().getId(), product.getCategory().getName());
        }

        // Mapping a collection of pictures
        if (product.getPictures() != null) {
            this.pictures = product.getPictures().stream()
                .map(p -> new productPictureDTO(p.getId(), p.getImageUrl()))
                .collect(Collectors.toList());
        }
    }

    // Getters and Setters
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    public String getName() { return name; }
    public void setName(String name) { this.name = name; }
    public Double getPrice() { return price; }
    public void setPrice(Double price) { this.price = price; }
    public String getDescription() { return description; }
    public void setDescription(String description) { this.description = description; }
    public Boolean getIsFeatured() { return isFeatured; }
    public void setIsFeatured(Boolean isFeatured) { this.isFeatured = isFeatured; }
    public Boolean getIsTrending() { return isTrending; }
    public void setIsTrending(Boolean isTrending) { this.isTrending = isTrending; }
    public Long getStockQuantity() { return stockQuantity; }
    public void setStockQuantity(Long stockQuantity) { this.stockQuantity = stockQuantity; }
    public brandDTO getBrand() { return brand; }
    public void setBrand(brandDTO brand) { this.brand = brand; }
    public categoryDTO getCategory() { return category; }
    public void setCategory(categoryDTO category) { this.category = category; }
    public List<productPictureDTO> getPictures() { return pictures; }
    public void setPictures(List<productPictureDTO> pictures) { this.pictures = pictures; }
}