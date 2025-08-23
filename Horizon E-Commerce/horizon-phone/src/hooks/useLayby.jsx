import React, { createContext, useContext, useState, useEffect } from 'react';
import { useToast } from '@/components/ui/use-toast';

// Create the context
const LaybyContext = createContext();

// Create a custom hook to use the layby context
export const useLayby = () => {
    return useContext(LaybyContext);
};

// Create the provider component
export const LaybyProvider = ({ children }) => {
    const [laybyItems, setLaybyItems] = useState([]);
    const { toast } = useToast();

    // Load layby items from localStorage on initial mount
    useEffect(() => {
        const storedLayby = JSON.parse(localStorage.getItem('layby') || '[]');
        setLaybyItems(storedLayby);
    }, []);

    // Function to make a payment
    const makePayment = (id, amount) => {
        setLaybyItems(prevItems => {
            const updatedItems = prevItems.map(item => {
                if (item.id === id) {
                    const newPaidAmount = item.paidAmount + amount;
                    const newRemainingAmount = item.totalAmount - newPaidAmount;
                    const newStatus = newRemainingAmount <= 0 ? 'completed' : 'active';
                    return {
                        ...item,
                        paidAmount: newPaidAmount,
                        remainingAmount: Math.max(0, newRemainingAmount),
                        status: newStatus,
                        lastPaymentDate: new Date().toISOString()
                    };
                }
                return item;
            });
            localStorage.setItem('layby', JSON.stringify(updatedItems));
            return updatedItems;
        });

        toast({
            title: "Payment successful! 💳",
            description: `$${amount.toFixed(2)} payment has been processed.`
        });
    };

    // Function to cancel a layby plan
    const cancelLayby = (id) => {
        setLaybyItems(prevItems => {
            const updatedItems = prevItems.map(item =>
                item.id === id ? { ...item, status: 'cancelled' } : item
            );
            localStorage.setItem('layby', JSON.stringify(updatedItems));
            return updatedItems;
        });

        toast({
            title: "Layby cancelled",
            description: "Your layby plan has been cancelled."
        });
    };

    // Function to add a product to a layby plan
    const addToLayby = (product, initialDeposit) => {
        setLaybyItems(prevItems => {
            const newLaybyItem = {
                id: product.id,
                name: product.name,
                image: product.image,
                brand: product.brand,
                totalAmount: product.price,
                paidAmount: initialDeposit,
                remainingAmount: product.price - initialDeposit,
                startDate: new Date().toISOString(),
                status: 'active'
            };
            const updatedItems = [...prevItems, newLaybyItem];
            localStorage.setItem('layby', JSON.stringify(updatedItems));
            return updatedItems;
        });

        toast({
            title: "Layby plan created!",
            description: `${product.name} is now on layby.`
        });
    };

    // The value exposed to the rest of the application
    const value = {
        laybyItems,
        makePayment,
        cancelLayby,
        addToLayby,
        totalLaybyItems: laybyItems.length
    };

    return <LaybyContext.Provider value={value}>{children}</LaybyContext.Provider>;
};