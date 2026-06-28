'use client';

import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import Link from 'next/link';

interface Car {
  id: number;
  brand: string;
  model: string;
  year: number;
  price: number;
  condition: string;
  available: boolean;
}

interface VipNumber {
  id: number;
  number: string;
  series: string;
  price: number;
  available: boolean;
}

export default function AdminPage() {
  const [activeTab, setActiveTab] = useState<'cars' | 'vip' | 'orders'>('cars');
  const [cars, setCars] = useState<Car[]>([]);
  const [vipNumbers, setVipNumbers] = useState<VipNumber[]>([]);
  const [loading, setLoading] = useState(true);
  const [showCarForm, setShowCarForm] = useState(false);
  const [showVipForm, setShowVipForm] = useState(false);

  const [carForm, setCarForm] = useState({
    brand: '',
    model: '',
    year: 2024,
    price: 0,
    condition: 'NEW',
    available: true
  });

  const [vipForm, setVipForm] = useState({
    number: '',
    series: 'GOLD',
    price: 0,
    available: true
  });

  useEffect(() => {
    const token = localStorage.getItem('token');
    const userData = localStorage.getItem('user');
    
    if (!token) {
      window.location.href = '/login';
      return;
    }

    if (userData) {
      const user = JSON.parse(userData);
      if (user.role !== 'ADMIN') {
        window.location.href = '/dashboard';
        return;
      }
    }

    fetchCars();
    fetchVipNumbers();
  }, []);

  const fetchCars = async () => {
    try {
      const response = await fetch('http://localhost:8080/api/cars');
      if (response.ok) {
        const data = await response.json();
        setCars(data);
      }
    } catch (err) {
      console.error('Failed to fetch cars');
    } finally {
      setLoading(false);
    }
  };

  const fetchVipNumbers = async () => {
    try {
      const response = await fetch('http://localhost:8080/api/vip-numbers');
      if (response.ok) {
        const data = await response.json();
        setVipNumbers(data);
      }
    } catch (err) {
      console.error('Failed to fetch VIP numbers');
    }
  };

  const handleAddCar = async (e: React.FormEvent) => {
    e.preventDefault();
    const token = localStorage.getItem('token');
    
    try {
      const response = await fetch('http://localhost:8080/api/cars', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`,
        },
        body: JSON.stringify(carForm),
      });

      if (response.ok) {
        setShowCarForm(false);
        setCarForm({ brand: '', model: '', year: 2024, price: 0, condition: 'NEW', available: true });
        fetchCars();
      }
    } catch (err) {
      console.error('Failed to add car');
    }
  };

  const handleAddVipNumber = async (e: React.FormEvent) => {
    e.preventDefault();
    const token = localStorage.getItem('token');
    
    try {
      const response = await fetch('http://localhost:8080/api/vip-numbers', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`,
        },
        body: JSON.stringify(vipForm),
      });

      if (response.ok) {
        setShowVipForm(false);
        setVipForm({ number: '', series: 'GOLD', price: 0, available: true });
        fetchVipNumbers();
      }
    } catch (err) {
      console.error('Failed to add VIP number');
    }
  };

  const handleDeleteCar = async (id: number) => {
    const token = localStorage.getItem('token');
    
    try {
      const response = await fetch(`http://localhost:8080/api/cars/${id}`, {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${token}`,
        },
      });

      if (response.ok) {
        fetchCars();
      }
    } catch (err) {
      console.error('Failed to delete car');
    }
  };

  const handleDeleteVipNumber = async (id: number) => {
    const token = localStorage.getItem('token');
    
    try {
      const response = await fetch(`http://localhost:8080/api/vip-numbers/${id}`, {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${token}`,
        },
      });

      if (response.ok) {
        fetchVipNumbers();
      }
    } catch (err) {
      console.error('Failed to delete VIP number');
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    window.location.href = '/';
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-gray-600">Loading...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 shadow-sm">
        <div className="container mx-auto px-4 py-4">
          <div className="flex justify-between items-center">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-slate-900 rounded-full flex items-center justify-center">
                <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm0-14c-3.31 0-6 2.69-6 6s2.69 6 6 6 6-2.69 6-6-2.69-6-6-6zm0 10c-2.21 0-4-1.79-4-4s1.79-4 4-4 4 1.79 4 4-1.79 4-4 4z"/>
                </svg>
              </div>
              <div>
                <h1 className="text-xl font-bold text-gray-900">Garry Prime Wheels</h1>
                <p className="text-xs text-gray-500">Admin Panel</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <Link href="/dashboard">
                <Button variant="outline">User Dashboard</Button>
              </Link>
              <Button onClick={handleLogout} variant="outline">
                Logout
              </Button>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        {/* Tabs */}
        <div className="flex gap-4 mb-6">
          <Button
            onClick={() => setActiveTab('cars')}
            variant={activeTab === 'cars' ? 'default' : 'outline'}
            className={activeTab === 'cars' ? 'bg-slate-900 text-white' : ''}
          >
            Cars Management
          </Button>
          <Button
            onClick={() => setActiveTab('vip')}
            variant={activeTab === 'vip' ? 'default' : 'outline'}
            className={activeTab === 'vip' ? 'bg-slate-900 text-white' : ''}
          >
            VIP Numbers
          </Button>
        </div>

        {/* Cars Tab */}
        {activeTab === 'cars' && (
          <Card>
            <CardHeader>
              <div className="flex justify-between items-center">
                <div>
                  <CardTitle>Cars Management</CardTitle>
                  <CardDescription>Manage your car inventory</CardDescription>
                </div>
                <Button onClick={() => setShowCarForm(true)} className="bg-blue-600 hover:bg-blue-700">
                  Add New Car
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              {showCarForm && (
                <form onSubmit={handleAddCar} className="mb-6 p-4 bg-gray-50 rounded-lg">
                  <div className="grid md:grid-cols-3 gap-4 mb-4">
                    <Input
                      placeholder="Brand"
                      value={carForm.brand}
                      onChange={(e) => setCarForm({ ...carForm, brand: e.target.value })}
                      required
                    />
                    <Input
                      placeholder="Model"
                      value={carForm.model}
                      onChange={(e) => setCarForm({ ...carForm, model: e.target.value })}
                      required
                    />
                    <Input
                      type="number"
                      placeholder="Year"
                      value={carForm.year}
                      onChange={(e) => setCarForm({ ...carForm, year: parseInt(e.target.value) })}
                      required
                    />
                    <Input
                      type="number"
                      placeholder="Price"
                      value={carForm.price}
                      onChange={(e) => setCarForm({ ...carForm, price: parseFloat(e.target.value) })}
                      required
                    />
                    <select
                      value={carForm.condition}
                      onChange={(e) => setCarForm({ ...carForm, condition: e.target.value })}
                      className="border border-gray-300 rounded-md px-3 py-2"
                      required
                    >
                      <option value="NEW">New</option>
                      <option value="USED">Used</option>
                    </select>
                  </div>
                  <div className="flex gap-2">
                    <Button type="submit" className="bg-green-600 hover:bg-green-700">
                      Add Car
                    </Button>
                    <Button type="button" variant="outline" onClick={() => setShowCarForm(false)}>
                      Cancel
                    </Button>
                  </div>
                </form>
              )}

              <div className="space-y-4">
                {cars.map((car) => (
                  <div key={car.id} className="border border-gray-200 rounded-lg p-4 flex justify-between items-center">
                    <div>
                      <p className="font-medium text-gray-900">{car.brand} {car.model}</p>
                      <p className="text-sm text-gray-500">{car.year} • {car.condition} • ₹{car.price.toLocaleString()}</p>
                      <span className={`inline-block mt-2 px-2 py-1 rounded text-xs ${car.available ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                        {car.available ? 'Available' : 'Sold'}
                      </span>
                    </div>
                    <Button
                      onClick={() => handleDeleteCar(car.id)}
                      variant="destructive"
                      size="sm"
                    >
                      Delete
                    </Button>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        )}

        {/* VIP Numbers Tab */}
        {activeTab === 'vip' && (
          <Card>
            <CardHeader>
              <div className="flex justify-between items-center">
                <div>
                  <CardTitle>VIP Numbers Management</CardTitle>
                  <CardDescription>Manage VIP number inventory</CardDescription>
                </div>
                <Button onClick={() => setShowVipForm(true)} className="bg-blue-600 hover:bg-blue-700">
                  Add VIP Number
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              {showVipForm && (
                <form onSubmit={handleAddVipNumber} className="mb-6 p-4 bg-gray-50 rounded-lg">
                  <div className="grid md:grid-cols-3 gap-4 mb-4">
                    <Input
                      placeholder="VIP Number"
                      value={vipForm.number}
                      onChange={(e) => setVipForm({ ...vipForm, number: e.target.value })}
                      required
                    />
                    <select
                      value={vipForm.series}
                      onChange={(e) => setVipForm({ ...vipForm, series: e.target.value })}
                      className="border border-gray-300 rounded-md px-3 py-2"
                      required
                    >
                      <option value="GOLD">Gold</option>
                      <option value="SILVER">Silver</option>
                      <option value="BRONZE">Bronze</option>
                    </select>
                    <Input
                      type="number"
                      placeholder="Price"
                      value={vipForm.price}
                      onChange={(e) => setVipForm({ ...vipForm, price: parseFloat(e.target.value) })}
                      required
                    />
                  </div>
                  <div className="flex gap-2">
                    <Button type="submit" className="bg-green-600 hover:bg-green-700">
                      Add VIP Number
                    </Button>
                    <Button type="button" variant="outline" onClick={() => setShowVipForm(false)}>
                      Cancel
                    </Button>
                  </div>
                </form>
              )}

              <div className="space-y-4">
                {vipNumbers.map((vip) => (
                  <div key={vip.id} className="border border-gray-200 rounded-lg p-4 flex justify-between items-center">
                    <div>
                      <p className="font-medium text-gray-900">{vip.number}</p>
                      <p className="text-sm text-gray-500">{vip.series} • ₹{vip.price.toLocaleString()}</p>
                      <span className={`inline-block mt-2 px-2 py-1 rounded text-xs ${vip.available ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                        {vip.available ? 'Available' : 'Sold'}
                      </span>
                    </div>
                    <Button
                      onClick={() => handleDeleteVipNumber(vip.id)}
                      variant="destructive"
                      size="sm"
                    >
                      Delete
                    </Button>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}
