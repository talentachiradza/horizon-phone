import React from 'react';
import AdminLayout from '@/components/admin/AdminLayout.jsx';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useToast } from '@/components/ui/use-toast';
import { FileEdit, Image } from 'lucide-react';

const AdminContent = () => {
    const { toast } = useToast();

    const handleFeatureNotImplemented = () => {
        toast({
            title: "🚧 Feature In Progress",
            description: "This content editing feature is not yet implemented. You can request it in your next prompt! 🚀",
        });
    };

    return (
        <AdminLayout>
            <div className="grid gap-6">
                <Card>
                    <CardHeader>
                        <CardTitle className="flex items-center space-x-2">
                            <FileEdit className="w-5 h-5" />
                            <span>Home Page Content</span>
                        </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Hero Title</label>
                            <Input defaultValue="Latest Tech, Best Prices" />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Hero Subtitle</label>
                            <Input defaultValue="Discover premium smartphones, tablets, and accessories at Zimbabwe's most trusted tech retailer in Harare CBD." />
                        </div>
                        <Button onClick={handleFeatureNotImplemented}>Save Home Page</Button>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader>
                        <CardTitle className="flex items-center space-x-2">
                            <Image className="w-5 h-5" />
                            <span>Image Management</span>
                        </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Hero Image</label>
                             <div className="flex items-center space-x-2">
                                <Input type="file" />
                                <Button variant="outline" onClick={handleFeatureNotImplemented}>Upload</Button>
                            </div>
                        </div>
                        <p className="text-sm text-gray-500">Manage images for the home page, product categories, and blog posts.</p>
                    </CardContent>
                </Card>
            </div>
        </AdminLayout>
    );
};

export default AdminContent;