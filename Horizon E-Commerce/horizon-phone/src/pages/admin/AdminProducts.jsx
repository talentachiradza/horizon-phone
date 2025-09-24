import React, { useState, useEffect } from 'react';
import AdminLayout from '@/components/admin/AdminLayout.jsx';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { useToast } from '@/components/ui/use-toast';
import { getProducts, deleteProduct } from '@/services/apiService';
import { PlusCircle, Trash2, Edit, Loader2 } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const AdminProducts = () => {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const { toast } = useToast();
    const navigate = useNavigate();

    // Navigate or trigger actions
    const handleAction = (action, product) => {
        if (action === 'Add') {
            navigate('/admin/products/new');
        } else if (action === 'Edit') {
            navigate(`/admin/products/edit/${product?.id}`);
        } else if (action === 'Delete' && product?.name) {
            if (window.confirm(`Are you sure you want to delete ${product.name}?`)) {
                handleDelete(product.id);
            }
        }
    };

    // Delete product
    const handleDelete = async (productId) => {
        try {
            await deleteProduct(productId);
            setProducts(prev => prev.filter(p => p.id !== productId));
            toast({
                title: "Product Deleted",
                description: "The product was successfully removed.",
            });
        } catch (error) {
            console.error("Failed to delete product:", error);
            toast({
                title: "Error",
                description: error?.message || "Could not delete the product.",
                variant: "destructive",
            });
        }
    };

    // Fetch products
    useEffect(() => {
        const fetchProducts = async () => {
            try {
                setLoading(true);
                const data = await getProducts();
                setProducts(Array.isArray(data) ? data : []);
            } catch (error) {
                console.error("Failed to fetch products:", error);
                toast({
                    title: "Error",
                    description: "Could not fetch products.",
                    variant: "destructive",
                });
                setProducts([]);
            } finally {
                setLoading(false);
            }
        };

        fetchProducts();
    }, [toast]);

    return (
        <AdminLayout>
            <Card>
                <CardHeader>
                    <div className="flex justify-between items-start">
                        <div>
                            <CardTitle>Manage Products</CardTitle>
                            <CardDescription>
                                View, add, or delete products from your online store.
                            </CardDescription>
                        </div>
                        <Button onClick={() => handleAction('Add')}>
                            <PlusCircle className="mr-2 h-4 w-4" />
                            Add Product
                        </Button>
                    </div>
                </CardHeader>

                <CardContent>
                    {loading ? (
                        <div className="flex justify-center items-center h-64">
                            <Loader2 className="h-8 w-8 animate-spin text-blue-600" />
                        </div>
                    ) : (
                        <div className="border rounded-lg overflow-auto">
                            <table className="w-full text-sm caption-bottom">
                                <thead className="[&_tr]:border-b">
                                    <tr className="border-b transition-colors hover:bg-muted/50">
                                        <th className="h-12 px-4 text-left font-medium text-muted-foreground w-[80px]">
                                            Image
                                        </th>
                                        <th className="h-12 px-4 text-left font-medium text-muted-foreground">
                                            Name
                                        </th>
                                        <th className="h-12 px-4 text-left font-medium text-muted-foreground">
                                            Price
                                        </th>
                                        <th className="h-12 px-4 text-left font-medium text-muted-foreground">
                                            Purchasable
                                        </th>
                                        <th className="h-12 px-4 text-left font-medium text-muted-foreground">
                                            Brand
                                        </th>
                                        <th className="h-12 px-4 text-left font-medium text-muted-foreground">
                                            Category
                                        </th>
                                        <th className="h-12 px-4 text-right font-medium text-muted-foreground">
                                            Actions
                                        </th>
                                    </tr>
                                </thead>

                                <tbody className="[&_tr:last-child]:border-0">
                                    {products.map((product) => {
                                        const price = product?.price ?? 0;
                                        const stockQty = product?.stockQuantity ?? 0;
                                        
                                            const imageUrl = product?.pictures?.length > 0
    ? `http://localhost:8080${product.pictures[0].imageUrl}` // prepend backend URL
    : "https://via.placeholder.com/48";


                                        return (
                                            <tr key={product?.id} className="border-b transition-colors hover:bg-muted/50">
                                                <td className="p-4 align-middle">
                                                    <img
                                                        src={imageUrl}
                                                        alt={product?.name ?? 'Product'}
                                                        className="h-12 w-12 object-cover rounded-md"
                                                    />
                                                </td>
                                                <td className="p-4 align-middle font-medium">
                                                    {product?.name ?? 'N/A'}
                                                </td>
                                                <td className="p-4 align-middle">
                                                    ${price.toFixed(2)}
                                                </td>
                                                <td className="p-4 align-middle">
                                                    <span
                                                        className={`px-2 py-1 text-xs font-semibold rounded-full ${
                                                            stockQty > 0
                                                                ? 'bg-green-100 text-green-800'
                                                                : 'bg-red-100 text-red-800'
                                                        }`}
                                                    >
                                                        {stockQty > 0 ? 'Yes' : 'No'}
                                                    </span>
                                                </td>
                                                <td className="p-4 align-middle">
                                                    {product?.brand?.name ?? "N/A"}
                                                </td>
                                                <td className="p-4 align-middle">
                                                    {product?.category?.name ?? "N/A"}
                                                </td>
                                                <td className="p-4 align-middle text-right">
                                                    <Button variant="ghost" size="icon" onClick={() => handleAction('Edit', product)}>
                                                        <Edit className="h-4 w-4" />
                                                    </Button>
                                                    <Button variant="ghost" size="icon" onClick={() => handleAction('Delete', product)}>
                                                        <Trash2 className="h-4 w-4 text-red-500" />
                                                    </Button>
                                                </td>
                                            </tr>
                                        );
                                    })}
                                </tbody>
                            </table>
                        </div>
                    )}
                </CardContent>
            </Card>
        </AdminLayout>
    );
};

export default AdminProducts;
