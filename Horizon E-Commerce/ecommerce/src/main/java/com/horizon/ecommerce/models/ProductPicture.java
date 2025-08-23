package com.horizon.ecommerce.models;


import com.horizon.ecommerce.models.product;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;

@Entity
public class ProductPicture {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String imageUrl;

    @ManyToOne
    @JoinColumn(name = "product_id")
    private product product;

     public ProductPicture() {}

    public ProductPicture(Long id , String imageUrl){
        this.id=id;
        this.imageUrl=imageUrl;
    }
    public Long getId(){return id;}
    public String getImageUrl(){return imageUrl;}

    public void setId(Long id){this.id=id;}
    public void setImageUrl(String imageUrl){this.imageUrl=imageUrl;}

    public product getProduct() {
        return product;
    }

   
    public void setProduct(product product) {
        this.product = product;
    }

}


