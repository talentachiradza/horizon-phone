import React from 'react';
import { Link } from 'react-router-dom';
import AdminLayout from '@/components/admin/AdminLayout.jsx';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { DollarSign, ShoppingCart, Users, Settings, FileText } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useToast } from '@/components/ui/use-toast';

const AdminDashboard = () => {
  const { toast } = useToast();

  const handleFeatureClick = () => {
    toast({
      title: '🚧 Feature Not Implemented',
      description: "This feature isn't implemented yet—but don't worry! You can request it in your next prompt! 🚀",
    });
  };

  const overviewCards = [
    { title: 'Total Sales', value: '$12,345', icon: DollarSign, change: '+12.5%' },
    { title: 'New Orders', value: '152', icon: ShoppingCart, change: '+5.2%' },
    { title: 'New Customers', value: '45', icon: Users, change: '-1.8%' },
  ];
  
  const quickLinks = [
    { title: 'Manage Content', href: '/admin/content', icon: FileText },
    { title: 'Edit Settings', href: '/admin/settings', icon: Settings },
  ];

  return (
    <AdminLayout>
      <div className="grid gap-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {overviewCards.map((card, index) => (
            <Card key={index} onClick={handleFeatureClick} className="cursor-pointer hover:shadow-md transition-shadow">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">{card.title}</CardTitle>
                <card.icon className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{card.value}</div>
                <p className="text-xs text-muted-foreground">{card.change} from last month</p>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Card>
            <CardHeader>
              <CardTitle>Quick Links</CardTitle>
            </CardHeader>
            <CardContent className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {quickLinks.map((link, index) => (
                <Link to={link.href} key={index}>
                  <Button variant="outline" className="w-full justify-start h-12 text-base">
                    <link.icon className="h-5 w-5 mr-3" />
                    {link.title}
                  </Button>
                </Link>
              ))}
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader>
              <CardTitle>Recent Activity</CardTitle>
            </CardHeader>
            <CardContent onClick={handleFeatureClick} className="cursor-pointer">
              <p className="text-sm text-muted-foreground">Recent activity feed will be displayed here.</p>
            </CardContent>
          </Card>
        </div>
      </div>
    </AdminLayout>
  );
};

export default AdminDashboard;