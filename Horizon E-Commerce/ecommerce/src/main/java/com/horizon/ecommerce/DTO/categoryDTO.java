package com.horizon.ecommerce.DTO;

import java.util.HashSet;
import java.util.Set;

import com.horizon.ecommerce.models.product;

public class categoryDTO {
     private Long id;
    private String name;
    
    
    public categoryDTO(Long id, String name ){
        this.id = id;
        this.name = name;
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
