

// Using a .env variable for the base URL is best practice
// import.meta.env.VITE_API_BASE_URL (for Vite) or process.env.REACT_APP_API_BASE_URL (for CRA)
const API_BASE_URL = 'http://127.0.0.1:8080/api/v1'; 

export async function getProducts() {
  const response = await fetch(`${API_BASE_URL}/products`);
  if (!response.ok) {
    throw new Error(`HTTP error! status: ${response.status}`);
  }
  return await response.json();
}

export async function getProduct(id) {
  const response = await fetch(`${API_BASE_URL}/products/${id}`);
  if (!response.ok) {
    throw new Error(`HTTP error! status: ${response.status}`);
  }
  return await response.json();
}

export async function getProductQuantities(params) {
  // Use URLSearchParams to correctly format query parameters
  const queryString = new URLSearchParams(params).toString();
  const response = await fetch(`${API_BASE_URL}/products/quantities?${queryString}`);

  if (!response.ok) {
    throw new Error(`HTTP error! status: ${response.status}`);
  }

  return await response.json();
}

const handleSearch = async (e) => {
    e.preventDefault();
    if (!searchQuery.trim()) {
        toast.error("Please enter a search query.");
        return;
    }

    setLoading(true);
    setError(null);

    try {
        const results = await getProductsByName(searchQuery);
        if (results.length === 0) {
            toast.info(`No products found for "${searchQuery}".`);
        }
        
        
        onSearchResults(results);
    } catch (err) {
        setError(err.message || 'Failed to perform search.');
        toast.error("Failed to perform search. Please try again.");
    } finally {
        setLoading(false);
    }
};


// apiService.js
export const deleteProduct = async (productId) => {
    const response = await fetch(`http://127.0.0.1:8080/api/v1/products/${productId}`, {
        method: 'DELETE',
        headers: {
            'Content-Type': 'application/json',
        },
    });

    if (!response.ok) {
        // Try to parse error if JSON exists
        let errorMessage = `Failed to delete product. Status: ${response.status}`;
        try {
            const errorData = await response.json();
            errorMessage = errorData?.error || errorMessage;
        } catch (err) {
            // No JSON body, ignore
        }
        throw new Error(errorMessage);
    }

    // DELETE often returns empty body, so just return true
    return true;
};



// src/services/apiService.js

// This function is now correctly configured for multipart/form-data
// src/services/apiService.js

export const createProduct = async (formData) => {
    const response = await fetch(`${API_BASE_URL}/products`, {
        method: 'POST',
        body: formData, // Send the FormData object directly
        // DO NOT include a 'Content-Type' header here, the browser handles it.
    });

    if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || 'Failed to create product');
    }

    return response.json();
};

// Your updateProduct function is already correct for file uploads.
export const updateProduct = async (id, formData) => {
    const response = await fetch(`${API_BASE_URL}/products/${id}`, {
        method: 'PUT',
        body: formData, // The browser handles Content-Type automatically
        // Do NOT include a 'Content-Type' header here
    });

    if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || 'Failed to update product');
    }

    return response.json();
};

export const getBrands = async () => {
    try {
        const response = await fetch(`${API_BASE_URL}/brands`);
        if (!response.ok) {
            throw new Error(`Failed to fetch brands: ${response.statusText}`);
        }
        return await response.json();
    } catch (error) {
        console.error('Error fetching brands:', error);
        throw error;
    }
};

export const getCategories = async () => {
    try {
        const response = await fetch(`${API_BASE_URL}/categories`);
        if (!response.ok) {
            throw new Error(`Failed to fetch categories: ${response.statusText}`);
        }
        return await response.json();
    } catch (error) {
        console.error('Error fetching categories:', error);
        throw error;
    }
};

export const getProductImageUrl = (image) => {
  if (!image || !image.imageUrl) return placeholderImage;
  return `http://localhost:8080${image.imageUrl}`; // replace with your backend URL
};
