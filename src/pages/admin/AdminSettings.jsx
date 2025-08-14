import React, { useState } from 'react';
import AdminLayout from '@/components/admin/AdminLayout.jsx';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import useAdminStore from '@/hooks/useAdmin.js';
import { useToast } from '@/components/ui/use-toast';
import { Mail, MapPin, Link as LinkIcon, Key, Facebook, Twitter, Instagram, Youtube } from 'lucide-react';

const AdminSettings = () => {
    const { toast } = useToast();
    const { 
        contactEmail, 
        subscriptionEmail, 
        mapCoordinates, 
        socialLinks, 
        paypalClientId,
        updateSettings 
    } = useAdminStore();

    const [settings, setSettings] = useState({
        contactEmail,
        subscriptionEmail,
        mapCoordinates,
        socialLinks: { ...socialLinks },
        paypalClientId,
    });

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setSettings(prev => ({ ...prev, [name]: value }));
    };

    const handleSocialChange = (e) => {
        const { name, value } = e.target;
        setSettings(prev => ({
            ...prev,
            socialLinks: {
                ...prev.socialLinks,
                [name]: value,
            },
        }));
    };

    const handleSave = () => {
        updateSettings(settings);
        toast({
            title: "Settings Saved!",
            description: "Your new settings have been applied successfully.",
        });
    };

    const socialMediaPlatforms = [
        { name: 'Facebook', key: 'facebook', icon: Facebook },
        { name: 'Twitter', key: 'twitter', icon: Twitter },
        { name: 'Instagram', key: 'instagram', icon: Instagram },
        { name: 'Youtube', key: 'youtube', icon: Youtube },
    ];

    return (
        <AdminLayout>
            <div className="grid gap-6">
                <Card>
                    <CardHeader>
                        <CardTitle className="flex items-center space-x-2"><Mail className="w-5 h-5"/><span>Email Settings</span></CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Contact Form Email</label>
                            <Input name="contactEmail" value={settings.contactEmail} onChange={handleInputChange} />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Subscription Email</label>
                            <Input name="subscriptionEmail" value={settings.subscriptionEmail} onChange={handleInputChange} />
                        </div>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader>
                        <CardTitle className="flex items-center space-x-2"><MapPin className="w-5 h-5"/><span>Location Settings</span></CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Map Coordinates (Lat, Lng)</label>
                            <Input name="mapCoordinates" value={settings.mapCoordinates} onChange={handleInputChange} />
                        </div>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader>
                        <CardTitle className="flex items-center space-x-2"><LinkIcon className="w-5 h-5"/><span>Social Media Links</span></CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        {socialMediaPlatforms.map(platform => (
                             <div key={platform.key}>
                                <label className="flex items-center text-sm font-medium text-gray-700 mb-1"><platform.icon className="w-4 h-4 mr-2"/>{platform.name} URL</label>
                                <Input name={platform.key} value={settings.socialLinks[platform.key]} onChange={handleSocialChange} />
                            </div>
                        ))}
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader>
                        <CardTitle className="flex items-center space-x-2"><Key className="w-5 h-5"/><span>Payment Integration</span></CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">PayPal Client ID</label>
                            <Input name="paypalClientId" value={settings.paypalClientId} onChange={handleInputChange} placeholder="Enter your PayPal Client ID" />
                        </div>
                    </CardContent>
                </Card>
                
                <Button onClick={handleSave} size="lg">Save All Settings</Button>
            </div>
        </AdminLayout>
    );
};

export default AdminSettings;