package com.horizon.ecommerce.Repositories;
import java.util.List;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import com.horizon.ecommerce.models.product;
import org.springframework.data.jpa.repository.Query;


@Repository
public interface productRepository extends JpaRepository<product, Long> {
    List<product> findByNameContainingIgnoreCase(String name);
}
