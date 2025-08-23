// src/services/apiService.js

// Using a .env variable for the base URL is best practice
// import.meta.env.VITE_API_BASE_URL (for Vite) or process.env.REACT_APP_API_BASE_URL (for CRA)
const API_BASE_URL = 'http://localhost:8080/api/v1'; 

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