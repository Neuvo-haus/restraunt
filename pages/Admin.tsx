import React, { useState } from 'react';
import { Lock, Plus, Upload, LayoutDashboard, Coffee } from 'lucide-react';
import { MENU_ITEMS } from '../constants';

const Admin: React.FC = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [password, setPassword] = useState('');

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (password === 'mirchi123') { // Mock password
      setIsLoggedIn(true);
    } else {
      alert('Invalid password (Try: mirchi123)');
    }
  };

  if (!isLoggedIn) {
    return (
      <div className="min-h-screen pt-32 flex items-center justify-center bg-gray-100 dark:bg-mirchi-charcoal px-4">
        <div className="bg-white dark:bg-mirchi-night p-8 rounded-2xl shadow-xl w-full max-w-md">
          <div className="text-center mb-8">
             <div className="w-16 h-16 bg-mirchi-red rounded-full mx-auto flex items-center justify-center text-white mb-4">
                <Lock size={30} />
             </div>
             <h1 className="text-2xl font-bold dark:text-white">Admin Portal</h1>
             <p className="text-gray-500">Authorized personnel only</p>
          </div>
          <form onSubmit={handleLogin} className="space-y-4">
            <input 
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter password"
              className="w-full px-4 py-3 border rounded-xl dark:bg-gray-800 dark:border-gray-700 dark:text-white"
            />
            <button className="w-full bg-mirchi-charcoal dark:bg-mirchi-red text-white py-3 rounded-xl font-bold">Login</button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-32 pb-20 bg-gray-50 dark:bg-mirchi-charcoal px-4 md:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="flex justify-between items-center mb-8">
            <h1 className="text-3xl font-bold dark:text-white flex items-center gap-3">
                <LayoutDashboard /> Dashboard
            </h1>
            <button 
                onClick={() => setIsLoggedIn(false)}
                className="text-red-500 hover:text-red-700 font-bold"
            >
                Logout
            </button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
            <div className="bg-white dark:bg-mirchi-night p-6 rounded-xl shadow-sm border border-gray-100 dark:border-gray-800">
                <h3 className="text-gray-500 text-sm font-bold uppercase mb-2">Total Menu Items</h3>
                <p className="text-3xl font-bold dark:text-white">{MENU_ITEMS.length}</p>
            </div>
             <div className="bg-white dark:bg-mirchi-night p-6 rounded-xl shadow-sm border border-gray-100 dark:border-gray-800">
                <h3 className="text-gray-500 text-sm font-bold uppercase mb-2">Reservations Today</h3>
                <p className="text-3xl font-bold text-mirchi-saffron">12</p>
            </div>
             <div className="bg-white dark:bg-mirchi-night p-6 rounded-xl shadow-sm border border-gray-100 dark:border-gray-800">
                <h3 className="text-gray-500 text-sm font-bold uppercase mb-2">Pending Orders</h3>
                <p className="text-3xl font-bold text-mirchi-green">5</p>
            </div>
        </div>

        {/* Manage Menu */}
        <div className="bg-white dark:bg-mirchi-night rounded-2xl shadow-sm p-8 border border-gray-100 dark:border-gray-800">
            <div className="flex justify-between items-center mb-6">
                <h2 className="text-xl font-bold dark:text-white flex items-center gap-2">
                    <Coffee size={20} /> Manage Menu
                </h2>
                <button className="bg-mirchi-red text-white px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-red-700 transition">
                    <Plus size={18} /> Add Item
                </button>
            </div>

            <div className="overflow-x-auto">
                <table className="w-full text-left">
                    <thead className="bg-gray-50 dark:bg-gray-800 text-gray-600 dark:text-gray-300">
                        <tr>
                            <th className="p-4 rounded-tl-lg">Item</th>
                            <th className="p-4">Category</th>
                            <th className="p-4">Price</th>
                            <th className="p-4 rounded-tr-lg">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100 dark:divide-gray-700">
                        {MENU_ITEMS.map((item) => (
                            <tr key={item.id} className="hover:bg-gray-50 dark:hover:bg-gray-800/50">
                                <td className="p-4 dark:text-gray-200 font-medium">{item.name}</td>
                                <td className="p-4 dark:text-gray-400 text-sm">{item.category}</td>
                                <td className="p-4 dark:text-mirchi-saffron font-bold">${item.price.toFixed(2)}</td>
                                <td className="p-4">
                                    <button className="text-blue-500 hover:underline mr-4">Edit</button>
                                    <button className="text-red-500 hover:underline">Delete</button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>

        {/* Image Upload Stub */}
        <div className="mt-8 bg-dashed border-2 border-dashed border-gray-300 dark:border-gray-700 rounded-2xl p-8 flex flex-col items-center justify-center text-gray-500 cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-800/30 transition">
            <Upload size={32} className="mb-2" />
            <p>Drag and drop food images here to upload</p>
        </div>
      </div>
    </div>
  );
};

export default Admin;
