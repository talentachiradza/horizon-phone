import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import useAdminStore from '@/hooks/useAdmin.js';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Smartphone, Lock } from 'lucide-react';
import { useToast } from '@/components/ui/use-toast';

const AdminLoginPage = () => {
  const [password, setPassword] = useState('');
  const navigate = useNavigate();
  const login = useAdminStore((state) => state.login);
  const { toast } = useToast();

  const handleLogin = (e) => {
    e.preventDefault();
    if (password === 'admin123') {
      login();
      navigate('/admin/dashboard');
      toast({
        title: "Login Successful",
        description: "Welcome to the admin panel!",
      });
    } else {
      toast({
        title: "Login Failed",
        description: "Incorrect password. Please try again.",
        variant: "destructive",
      });
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100">
      <Card className="w-full max-w-sm">
        <CardHeader className="text-center">
          <div className="mx-auto w-16 h-16 bg-gradient-to-br from-blue-600 to-purple-600 rounded-lg flex items-center justify-center mb-4">
            <Smartphone className="w-8 h-8 text-white" />
          </div>
          <CardTitle className="text-2xl">Admin Login</CardTitle>
          <CardDescription>Smartgadgets Zw Control Panel</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleLogin} className="space-y-4">
            <div className="relative">
              <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <Input
                type="password"
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="pl-10"
                required
              />
            </div>
            <Button type="submit" className="w-full">
              Login
            </Button>
          </form>
           <p className="text-xs text-center text-gray-500 mt-4">
              Default password: <span className="font-mono">admin123</span>
            </p>
        </CardContent>
      </Card>
    </div>
  );
};

export default AdminLoginPage;