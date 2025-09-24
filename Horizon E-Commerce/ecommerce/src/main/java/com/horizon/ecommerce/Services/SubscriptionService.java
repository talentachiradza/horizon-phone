package com.horizon.ecommerce.Services;

import com.horizon.ecommerce.models.Subscription;
import com.horizon.ecommerce.Repositories.SubscriptionRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

@Service
public class SubscriptionService {

    private final SubscriptionRepository subscriptionRepository;

    @Autowired
    public SubscriptionService(SubscriptionRepository subscriptionRepository) {
        this.subscriptionRepository = subscriptionRepository;
    }

    public void saveSubscription(String email) {
        if (subscriptionRepository.findByEmail(email).isPresent()) {
            throw new IllegalArgumentException("This email is already subscribed.");
        }

        Subscription subscription = new Subscription();
        subscription.setEmail(email);
        subscriptionRepository.save(subscription);
    }
}