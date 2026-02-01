import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchMenu, updateItemOptimistically, rollbackItem } from '../features/menuSlice';
import { useDebounce } from '../hooks/useDebounce';
import api from '../api/axiosInstance';
import { Search, Loader2 } from 'lucide-react';
import toast from 'react-hot-toast';
import image from "../../public/image.png"

const MenuManagement = () => {
  const dispatch = useDispatch();
  const { items } = useSelector(state => state.menu);
  const [search, setSearch] = useState('');
  const debouncedSearch = useDebounce(search, 300);

  useEffect(() => {
    dispatch(fetchMenu(debouncedSearch));
  }, [debouncedSearch, dispatch]);

  const handleToggle = async (item) => {
    const originalStatus = item.isAvailable;
    // 1. Optimistic Update in Redux
    dispatch(updateItemOptimistically({ id: item._id }));

    try {
      await api.patch(`/menu/${item._id}/availability`);
      toast.success(`${item.name} updated!`);
    } catch (err) {
      // 2. Rollback if API fails
      dispatch(rollbackItem({ id: item._id, originalStatus }));
      toast.error("Update failed. Reverting...");
    }
  };

  return (
    <div className="p-8">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold">Menu Items</h1>
        <div className="relative w-80">
          <Search className="absolute left-3 top-2.5 text-gray-400" size={20} />
          <input
            type="text"
            placeholder="Search menu..."
            className="w-full pl-10 pr-4 py-2 border rounded-xl focus:ring-2 focus:ring-orange-500"
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {items.map(item => (
          <div key={item._id} className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
            <h3 className="text-xl font-bold">{item.name}</h3>
            <img src={image} className='w-10 h-10'/>
            <p className="text-orange-600 font-semibold mb-4">${item.price}</p>
            <div className="flex justify-between items-center">
              <span className={`text-sm ${item.isAvailable ? 'text-green-600' : 'text-red-500'}`}>
                {item.isAvailable ? 'Available' : 'Unavailable'}
              </span>
              <button 
                onClick={() => handleToggle(item)}
                className={`w-12 h-6 rounded-full transition-colors relative ${item.isAvailable ? 'bg-green-500' : 'bg-gray-300'}`}
              >
                <div className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-all ${item.isAvailable ? 'right-1' : 'left-1'}`} />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default MenuManagement;