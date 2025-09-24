package com.horizon.ecommerce.models;
import java.util.ArrayList;
import java.util.List;

import com.horizon.ecommerce.DTO.productDTO;
import com.horizon.ecommerce.models.Brand;
import com.horizon.ecommerce.models.Category;

import jakarta.persistence.Entity;
import jakarta.persistence.Table;
import jakarta.persistence.Id;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.OneToMany;
import jakarta.persistence.FetchType;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.CascadeType;
@Entity
@Table(name = "products")
public class product {

    @Id 
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String name;
    private Double price;
    private String Description;
    private Boolean isFeatured;
    private Boolean isTrending;
    private Long stockQuantity;

    @OneToMany(mappedBy = "product", cascade = CascadeType.ALL, orphanRemoval = true)
    private List<ProductPicture> pictures = new ArrayList<>();

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "category_id", nullable = false)
    private Category category;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "brand_id", nullable = false)
    private Brand brand;

    public product(){}
    public product(productDTO productDTO){}
    public product(Long id , String name , String Description,Double price,List<ProductPicture> pictures,Boolean isFeatured , Boolean isTrending, Category category, Brand brand, Long stockQuantity){
        this.id=id;
        this.name=name;
        this.Description = Description;
        this.price = price;
        this.pictures = pictures;
        this.isFeatured = isFeatured;
        this.isTrending = isTrending;
        this.category = category;
        this.brand = brand;
        this.stockQuantity = stockQuantity;

    }

    public Long getId(){
        return id;
    }
    public void setId(Long id){
        this.id=id;
    }

    public String getName(){
        return name;
    }
    public void setName(String name){
        this.name=name;
    }
    public Double getPrice(){
        return price;
    }
    public void setPrice(Double price){
        this.price=price;
    }

    public String getDescription(){
        return Description;
    }

    public void setDescription(String description){
        this.Description = description;
    }

    public List<ProductPicture> getPictures(){
        return pictures;
    }

    public void setPictures(List<ProductPicture> pictures){
        this.pictures = pictures;
    }
    public Boolean getIsFeatured() {
        return isFeatured;
    }
    public void setIsFeatured(Boolean isFeatured) {
        this.isFeatured = isFeatured;
    }

    public Boolean getIsTrending() {
        return isTrending;
    }

    public Category getCategory() {
        return category;
    }
    public void setCategory(Category category) {
        this.category = category;
    }
    public Brand getBrand() {
        return brand;
    }
    public void setBrand(Brand brand) {
        this.brand = brand;
    }

    public void setIsTrending(Boolean isTrending){
        this.isTrending = isTrending;
    }

    public Long getStockQuantity() {
        return stockQuantity;
    }

    public void setStockQuantity(Long stockQuantity) {
        this.stockQuantity = stockQuantity;
    }

    public String toString(){
        return String.format(
            "product[id=%d,name='%s', Description='%s',Price='%f', pictures.size(),isFeatured='%s',isTrending='%s' , brand='%s' , category='%s' , stockQuantity='%d'] ",
            id, name, Description, price, pictures, isFeatured,isTrending , category , brand , stockQuantity 
        );
    }
}
