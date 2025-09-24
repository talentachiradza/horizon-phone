// src/main/java/com/horizon/ecommerce/repositories/SubscriptionRepository.java
package com.horizon.ecommerce.Repositories;

import com.horizon.ecommerce.models.Subscription;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
public interface SubscriptionRepository extends JpaRepository<Subscription, Long> {
    Optional<Subscription> findByEmail(String email);
}