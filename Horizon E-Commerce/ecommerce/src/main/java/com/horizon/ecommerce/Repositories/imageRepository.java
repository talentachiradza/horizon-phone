package com.horizon.ecommerce.Repositories;

import com.horizon.ecommerce.models.product;
import com.horizon.ecommerce.models.ProductPicture;
import org.springframework.stereotype.Repository;
import org.springframework.data.jpa.repository.JpaRepository;

@Repository
public interface imageRepository extends JpaRepository<ProductPicture,Long>{

}
