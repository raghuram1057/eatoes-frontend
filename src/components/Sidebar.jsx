import { LayoutDashboard, Utensils, ShoppingCart } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';

const Sidebar = () => {
  const { pathname } = useLocation();
  const navItems = [
    { label: 'Dashboard', path: '/', icon: LayoutDashboard },
    { label: 'Menu', path: '/menu', icon: Utensils },
    { label: 'Orders', path: 'orders', icon: ShoppingCart },
  ];

  return (
    <aside className="w-64 bg-gray-900 text-white flex flex-col h-screen sticky top-0">
      <div className="p-6 text-2xl font-bold border-b border-gray-800">Eatoes Admin</div>
      <nav className="flex-1 p-4 space-y-2">
        {navItems.map((item) => (
          <Link
            key={item.path}
            to={item.path}
            className={`flex items-center gap-3 p-3 rounded-lg transition ${
              pathname === item.path ? 'bg-orange-600 text-white' : 'text-gray-400 hover:bg-gray-800'
            }`}
          >
            <item.icon size={20} /> {item.label}
          </Link>
        ))}
      </nav>
    </aside>
  );
};

export default Sidebar;