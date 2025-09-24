import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import * as Checkbox from "@radix-ui/react-checkbox";
import * as Select from "@radix-ui/react-select";
import * as Label from "@radix-ui/react-label";
import { useToast } from "@/components/ui/use-toast";
import {
  getProduct,
  createProduct,
  updateProduct,
  getBrands,
  getCategories,
} from "@/services/apiService";
import { Loader2, Save, ArrowLeft, CheckIcon } from "lucide-react";
import ImageForm from "../../components/admin/ImageForm";

const AdminProductForm = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { toast } = useToast();

  const [productData, setProductData] = useState({
    name: "",
    price: "",
    description: "",
    stockQuantity: "",
    isFeatured: false,
    isTrending: false,
    brandId: "",
    categoryId: "",
    pictures: [],
  });

  const [loading, setLoading] = useState(false);
  const [optionsLoading, setOptionsLoading] = useState(true);
  const [brands, setBrands] = useState([]);
  const [categories, setCategories] = useState([]);
  const isEditing = !!id;

  useEffect(() => {
    const fetchOptionsAndProduct = async () => {
      setOptionsLoading(true);
      try {
        const [fetchedBrands, fetchedCategories] = await Promise.all([
          getBrands(),
          getCategories(),
        ]);
        setBrands(fetchedBrands || []);
        setCategories(fetchedCategories || []);
      } catch (error) {
        toast({
          title: "Error",
          description: "Failed to load brands or categories.",
          variant: "destructive",
        });
      } finally {
        setOptionsLoading(false);
      }

      if (isEditing) {
        setLoading(true);
        try {
          const fetchedProduct = await getProduct(id);
          setProductData({
            ...fetchedProduct,
            brandId: fetchedProduct.brand?.id || "",
            categoryId: fetchedProduct.category?.id || "",
            pictures: [], // don’t preload files, just empty
          });
        } catch (error) {
          toast({
            title: "Error",
            description: "Failed to fetch product for editing.",
            variant: "destructive",
          });
        } finally {
          setLoading(false);
        }
      }
    };
    fetchOptionsAndProduct();
  }, [id, isEditing, toast]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setProductData((prev) => ({
      ...prev,
      [name]:
        name === "price" || name === "stockQuantity" ? Number(value) : value,
    }));
  };

  const handleImagesChange = (newImages) => {
    setProductData((prev) => ({
      ...prev,
      pictures: newImages,
    }));
  };

  const handleSelectChange = (name, value) => {
    setProductData((prev) => ({
      ...prev,
      [name]: Number(value),
    }));
  };

  const handleCheckboxChange = (name, checked) => {
    setProductData((prev) => ({
      ...prev,
      [name]: !!checked,
    }));
  };

  const handleSubmit = async (e) => {
  e.preventDefault();
  setLoading(true);

  try {
    const formData = new FormData();

    // instead of appending one by one, wrap into JSON
    const productPayload = {
      name: productData.name,
      price: productData.price,
      description: productData.description,
      stockQuantity: productData.stockQuantity,
      isFeatured: productData.isFeatured,
      isTrending: productData.isTrending,
      brand: { id: productData.brandId },
      category: { id: productData.categoryId },
    };

    formData.append("product", JSON.stringify(productPayload));

    productData.pictures.forEach((file) => {
      if (file instanceof File) {
        formData.append("pictures", file);
      }
    });

    if (isEditing) {
      await updateProduct(id, formData);
      toast({ title: "Product Updated", description: "Product updated successfully." });
    } else {
      await createProduct(formData);
      toast({ title: "Product Added", description: "Product created successfully." });
    }

    navigate("/admin/products");
  } catch (error) {
    toast({
      title: "Error",
      description: error.message || "Failed to save product.",
      variant: "destructive",
    });
  } finally {
    setLoading(false);
  }
};

  if (loading || optionsLoading) {
    return (
      <div className="flex justify-center items-center min-h-screen bg-gray-100">
        <Loader2 className="h-8 w-8 animate-spin text-blue-600" />
      </div>
    );
  }

  return (
    <div className="p-8">
      <div className="bg-white rounded-lg shadow-md p-6 max-w-2xl mx-auto">
        <div className="flex items-center gap-4 mb-6">
          <button
            onClick={() => navigate("/admin/products")}
            className="p-2 rounded-full hover:bg-gray-200"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <h2 className="text-2xl font-semibold">
            {isEditing
              ? `Edit Product: ${productData.name}`
              : "Add New Product"}
          </h2>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <Label.Root htmlFor="name" className="text-sm font-medium">
              Name
            </Label.Root>
            <input
              id="name"
              name="name"
              type="text"
              value={productData.name}
              onChange={handleChange}
              required
              className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2 focus:ring-blue-500 focus:border-blue-500"
            />
          </div>

          <div>
            <Label.Root htmlFor="price" className="text-sm font-medium">
              Price
            </Label.Root>
            <input
              id="price"
              name="price"
              type="number"
              step="0.01"
              value={productData.price}
              onChange={handleChange}
              required
              className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2 focus:ring-blue-500 focus:border-blue-500"
            />
          </div>

          <div>
            <Label.Root htmlFor="description" className="text-sm font-medium">
              Description
            </Label.Root>
            <textarea
              id="description"
              name="description"
              value={productData.description}
              onChange={handleChange}
              required
              className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2 focus:ring-blue-500 focus:border-blue-500"
            />
          </div>

          <div>
            <Label.Root
              htmlFor="stockQuantity"
              className="text-sm font-medium"
            >
              Stock Quantity
            </Label.Root>
            <input
              id="stockQuantity"
              name="stockQuantity"
              type="number"
              value={productData.stockQuantity}
              onChange={handleChange}
              required
              className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2 focus:ring-blue-500 focus:border-blue-500"
            />
          </div>

          {/* Checkboxes */}
          <div className="flex items-center space-x-2">
            <Checkbox.Root
              id="isFeatured"
              checked={productData.isFeatured}
              onCheckedChange={(checked) =>
                handleCheckboxChange("isFeatured", checked)
              }
              className="flex h-4 w-4 shrink-0 rounded-sm border border-gray-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-blue-500 data-[state=checked]:bg-blue-600 data-[state=checked]:text-white"
            >
              <Checkbox.Indicator className="flex items-center justify-center">
                <CheckIcon className="h-4 w-4" />
              </Checkbox.Indicator>
            </Checkbox.Root>
            <Label.Root
              htmlFor="isFeatured"
              className="text-sm font-medium"
            >
              Is Featured
            </Label.Root>
          </div>

          <div className="flex items-center space-x-2">
            <Checkbox.Root
              id="isTrending"
              checked={productData.isTrending}
              onCheckedChange={(checked) =>
                handleCheckboxChange("isTrending", checked)
              }
              className="flex h-4 w-4 shrink-0 rounded-sm border border-gray-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-blue-500 data-[state=checked]:bg-blue-600 data-[state=checked]:text-white"
            >
              <Checkbox.Indicator className="flex items-center justify-center">
                <CheckIcon className="h-4 w-4" />
              </Checkbox.Indicator>
            </Checkbox.Root>
            <Label.Root
              htmlFor="isTrending"
              className="text-sm font-medium"
            >
              Is Trending
            </Label.Root>
          </div>

          {/* Brand Select */}
          <div>
            <Label.Root htmlFor="brandId" className="text-sm font-medium">
              Brand
            </Label.Root>
            <Select.Root
              onValueChange={(value) =>
                handleSelectChange("brandId", value)
              }
              value={productData.brandId ? String(productData.brandId) : ""}
            >
              <Select.Trigger className="flex h-10 w-full items-center justify-between rounded-md border border-gray-300 bg-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500">
                <Select.Value placeholder="Select a brand" />
                <Select.Icon className="h-4 w-4 opacity-50" />
              </Select.Trigger>
              <Select.Portal>
                <Select.Content className="relative z-50 min-w-[8rem] overflow-hidden rounded-md border border-gray-200 bg-white text-gray-900 shadow-md">
                  <Select.Viewport className="p-1">
                    {brands.map((brand) => (
                      <Select.Item
                        key={brand.id}
                        value={String(brand.id)}
                        className="relative flex cursor-default select-none items-center rounded-sm py-1.5 pl-8 pr-2 text-sm outline-none focus:bg-gray-100 data-[state=checked]:font-semibold"
                      >
                        <span className="absolute left-2 flex h-3.5 w-3.5 items-center justify-center">
                          <Select.ItemIndicator>
                            <CheckIcon className="h-4 w-4" />
                          </Select.ItemIndicator>
                        </span>
                        <Select.ItemText>{brand.name}</Select.ItemText>
                      </Select.Item>
                    ))}
                  </Select.Viewport>
                </Select.Content>
              </Select.Portal>
            </Select.Root>
          </div>

          {/* Category Select */}
          <div>
            <Label.Root htmlFor="categoryId" className="text-sm font-medium">
              Category
            </Label.Root>
            <Select.Root
              onValueChange={(value) =>
                handleSelectChange("categoryId", value)
              }
              value={
                productData.categoryId ? String(productData.categoryId) : ""
              }
            >
              <Select.Trigger className="flex h-10 w-full items-center justify-between rounded-md border border-gray-300 bg-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500">
                <Select.Value placeholder="Select a category" />
                <Select.Icon className="h-4 w-4 opacity-50" />
              </Select.Trigger>
              <Select.Portal>
                <Select.Content className="relative z-50 min-w-[8rem] overflow-hidden rounded-md border border-gray-200 bg-white text-gray-900 shadow-md">
                  <Select.Viewport className="p-1">
                    {categories.map((category) => (
                      <Select.Item
                        key={category.id}
                        value={String(category.id)}
                        className="relative flex cursor-default select-none items-center rounded-sm py-1.5 pl-8 pr-2 text-sm outline-none focus:bg-gray-100 data-[state=checked]:font-semibold"
                      >
                        <span className="absolute left-2 flex h-3.5 w-3.5 items-center justify-center">
                          <Select.ItemIndicator>
                            <CheckIcon className="h-4 w-4" />
                          </Select.ItemIndicator>
                        </span>
                        <Select.ItemText>
                          {category.name}
                        </Select.ItemText>
                      </Select.Item>
                    ))}
                  </Select.Viewport>
                </Select.Content>
              </Select.Portal>
            </Select.Root>
          </div>

          {/* Image Upload */}
          <ImageForm
            onImagesChange={handleImagesChange}
            initialImages={productData.pictures}
          />

          <button
            type="submit"
            disabled={loading}
            className="w-full flex items-center justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
          >
            {loading ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <Save className="mr-2 h-4 w-4" />
            )}
            {isEditing ? "Update Product" : "Create Product"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default AdminProductForm;
