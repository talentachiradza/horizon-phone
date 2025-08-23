package com.horizon.ecommerce.models;

import java.util.HashSet;
import java.util.Set;
import jakarta.persistence.Entity;
import jakarta.persistence.Table;
import jakarta.persistence.OneToMany;
import jakarta.persistence.Id;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import com.horizon.ecommerce.models.product;
import jakarta.persistence.CascadeType;
import jakarta.persistence.FetchType;

@Entity
@Table(name = "categories")
public class Category {

    @Id 
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    private String name;
    
    @OneToMany(mappedBy = "category" , cascade = CascadeType.ALL, orphanRemoval = true)
    private Set<product> products= new HashSet<>();
    
    public Category(){}
    public Category(Long id, String name , Set<product> products){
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
            "Category[id=%d,name='%s',products=products.size]",
            id, name,products
        );
    }

}
