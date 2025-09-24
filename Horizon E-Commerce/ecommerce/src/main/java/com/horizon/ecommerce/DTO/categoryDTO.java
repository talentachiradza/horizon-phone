package com.horizon.ecommerce.DTO;

import java.util.HashSet;
import java.util.List;
import java.util.Set;

import com.horizon.ecommerce.DTO.productDTO;

public class categoryDTO {
     private Long id;
    private String name;
    private List<productDTO> products;

    
    public categoryDTO() {
    }
    
    
    public categoryDTO(Long id, String name) {
        this.id = id;
        this.name = name;
    }

    public List<productDTO> getProducts() { return products; }
    public void setProducts(List<productDTO> products) { this.products = products; 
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
}
