import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchTopSellers } from '../features/orderSlice';
import { TrendingUp, DollarSign, Users, Utensils, Loader2 } from 'lucide-react';

const Dashboard = () => {
  const dispatch = useDispatch();
  const { topSellers, status } = useSelector((state) => state.orders);

  useEffect(() => {
    dispatch(fetchTopSellers());
  }, [dispatch]);

  if (status === 'loading') {
    return (
      <div className="flex h-full items-center justify-center">
        <Loader2 className="animate-spin text-orange-500" size={40} />
      </div>
    );
  }

  return (
    <div className="p-8 space-y-8">
      <header>
        <h1 className="text-3xl font-bold text-gray-800">Business Overview</h1>
        <p className="text-gray-500">Track your restaurant's performance at a glance.</p>
      </header>

      {/* High-Level Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <StatCard title="Total Revenue" value="$4,250" icon={<DollarSign />} color="bg-green-100 text-green-600" />
        <StatCard title="Active Orders" value="12" icon={<Utensils />} color="bg-blue-100 text-blue-600" />
        <StatCard title="Total Customers" value="184" icon={<Users />} color="bg-purple-100 text-purple-600" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Top Selling Items (Aggregation Challenge) */}
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-xl font-bold text-gray-800 flex items-center gap-2">
              <TrendingUp className="text-orange-500" size={20} />
              Top 5 Selling Items
            </h3>
          </div>
          
          <div className="space-y-4">
            {topSellers.map((item, index) => (
              <div key={item._id} className="flex items-center justify-between p-3 hover:bg-gray-50 rounded-xl transition-colors">
                <div className="flex items-center gap-4">
                  <span className="text-lg font-bold text-gray-300 w-6">#{index + 1}</span>
                  <div>
                    <p className="font-semibold text-gray-800">{item.menuDetails?.name || 'eatoes person'}</p>
                    <p className="text-xs text-gray-500">{item.menuDetails?.category || 'special item'}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-bold text-gray-900">{item.totalSold} sold</p>
                  <p className="text-xs text-green-600 font-medium">${item.totalRevenue} total</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Quick Tips/Notice Board */}
        <div className="bg-orange-50 p-6 rounded-2xl border border-orange-100">
          <h3 className="text-xl font-bold text-orange-800 mb-4">Inventory Alerts</h3>
          <p className="text-orange-700 text-sm">
            Three items are currently toggled as "Unavailable". Ensure your kitchen updates stock regularly to maximize sales.
          </p>
          <button className="mt-4 bg-orange-500 text-white px-4 py-2 rounded-lg text-sm font-semibold hover:bg-orange-600 transition shadow-md">
            Check Menu
          </button>
        </div>
      </div>
    </div>
  );
};

// Internal reusable StatCard component
const StatCard = ({ title, value, icon, color }) => (
  <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-center justify-between">
    <div>
      <p className="text-gray-500 text-sm font-medium">{title}</p>
      <h4 className="text-2xl font-bold text-gray-800 mt-1">{value}</h4>
    </div>
    <div className={`p-3 rounded-xl ${color}`}>
      {React.cloneElement(icon, { size: 24 })}
    </div>
  </div>
);

export default Dashboard;