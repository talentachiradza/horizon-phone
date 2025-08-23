package com.horizon.ecommerce.models;

import jakarta.persistence.Id;
import jakarta.persistence.Entity;
import jakarta.persistence.Table;

import java.util.HashSet;
import java.util.Set;

import com.horizon.ecommerce.models.product;

import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.OneToMany;
import com.horizon.ecommerce.models.product;
import jakarta.persistence.CascadeType;
import jakarta.persistence.FetchType;

@Entity
@Table(name = "brands")
public class Brand {
    @Id 
    @GeneratedValue(strategy=GenerationType.IDENTITY)
    private Long id;
    private String name;

    @OneToMany(mappedBy = "brand", cascade = CascadeType.ALL, orphanRemoval = true)
    private Set<product> products = new HashSet<>();

    public Brand(){}
    public Brand(Long id, String name , Set<product> products){
        this.id = id;
        this.name = name;
        this.products = products;
    }

    public Long getId(){
        return id;
    }
    public void setId(Long id){
        this.id = id;
    }
    public String getName(){
        return name;
    }
    public void setName(String name){
        this.name = name;
    }
    public Set<product> getProducts(){
        return products;
    }
    public void setProducts(Set<product> products){
        this.products = products;
    }

    @Override
    public String toString(){
        return String.format(
            "Brand[id=%d,name='%s',products=products.size]",
            id, name,products
        );
    }
}
