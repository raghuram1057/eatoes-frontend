import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchOrders, updateOrderStatus } from '../features/orderSlice';
import { ChevronLeft, ChevronRight, Loader2 } from 'lucide-react';
import toast from 'react-hot-toast';

const Orders = () => {
  const dispatch = useDispatch();
  
  // 1. Safety Guard: Default 'list' to an empty array and 'pagination' to a default object
  const { list = [], pagination = { pages: 1 }, status } = useSelector((state) => state.orders || {});
  
  const [currentPage, setCurrentPage] = useState(1);
  const [filterStatus, setFilterStatus] = useState('');

  useEffect(() => {
    dispatch(fetchOrders({ page: currentPage, status: filterStatus }));
  }, [dispatch, currentPage, filterStatus]);

  const handleStatusChange = (id, newStatus) => {
    dispatch(updateOrderStatus({ id, status: newStatus }))
      .unwrap() // Use unwrap to catch errors from createAsyncThunk
      .then(() => toast.success(`Status updated!`))
      .catch(() => toast.error("Failed to update status"));
  };

  const getStatusColor = (status) => {
    const colors = {
      'Pending': 'bg-yellow-100 text-yellow-700',
      'Preparing': 'bg-blue-100 text-blue-700',
      'Ready': 'bg-purple-100 text-purple-700',
      'Delivered': 'bg-green-100 text-green-700',
      'Cancelled': 'bg-red-100 text-red-700',
    };
    return colors[status] || 'bg-gray-100 text-gray-700';
  };

  return (
    <div className="p-8">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-800">Orders Dashboard</h1>
          <p className="text-gray-500 text-sm">Manage live kitchen incoming orders.</p>
        </div>

        <select 
          className="border border-gray-200 p-2 rounded-lg bg-white shadow-sm focus:ring-2 focus:ring-orange-500 outline-none"
          value={filterStatus}
          onChange={(e) => { setFilterStatus(e.target.value); setCurrentPage(1); }}
        >
          <option value="">All Statuses</option>
          {['Pending', 'Preparing', 'Ready', 'Delivered', 'Cancelled'].map(s => (
            <option key={s} value={s}>{s}</option>
          ))}
        </select>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-gray-50 border-b border-gray-100">
            <tr>
              <th className="p-4 text-xs font-bold text-gray-400 uppercase">Order Details</th>
              <th className="p-4 text-xs font-bold text-gray-400 uppercase">Items</th>
              <th className="p-4 text-xs font-bold text-gray-400 uppercase">Total</th>
              <th className="p-4 text-xs font-bold text-gray-400 uppercase">Status</th>
              <th className="p-4 text-xs font-bold text-gray-400 uppercase">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-50">
            {/* 2. Safety Guard: Check if list is an array before mapping */}
            {Array.isArray(list) && list.length > 0 ? (
              list.map((order) => (
                <tr key={order._id} className="hover:bg-gray-50/50 transition-colors">
                  <td className="p-4">
                    <p className="font-bold text-gray-800">#{order.orderNumber || order._id.slice(-5)}</p>
                    <p className="text-xs text-gray-500">{order.customerName} • Table {order.tableNumber}</p>
                  </td>
                  <td className="p-4">
                    <div className="max-w-xs truncate text-sm text-gray-600">
                      {order.items?.map(i => `${i.quantity}x ${i.menuItem?.name || 'Item'}`).join(', ')}
                    </div>
                  </td>
                  <td className="p-4 font-semibold text-gray-800">${order.totalAmount}</td>
                  <td className="p-4">
                    <span className={`px-3 py-1 rounded-full text-xs font-bold ${getStatusColor(order.status)}`}>
                      {order.status}
                    </span>
                  </td>
                  <td className="p-4">
                    <select 
                      className="text-xs border p-1 rounded bg-white outline-none"
                      value={order.status}
                      onChange={(e) => handleStatusChange(order._id, e.target.value)}
                    >
                      {['Pending', 'Preparing', 'Ready', 'Delivered', 'Cancelled'].map(s => (
                        <option key={s} value={s}>{s}</option>
                      ))}
                    </select>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="5" className="p-10 text-center text-gray-500 italic">
                  {status === 'loading' ? <Loader2 className="animate-spin mx-auto text-orange-500" /> : "No orders found for this selection."}
                </td>
              </tr>
            )}
          </tbody>
        </table>

        {/* Pagination Footer */}
        <div className="p-4 bg-gray-50 border-t border-gray-100 flex items-center justify-between">
          <p className="text-sm text-gray-500">Page {currentPage} of {pagination.pages || 1}</p>
          <div className="flex gap-2">
            <button 
              disabled={currentPage === 1 || status === 'loading'}
              onClick={() => setCurrentPage(p => p - 1)}
              className="p-2 bg-white border rounded-lg hover:bg-gray-100 disabled:opacity-40"
            >
              <ChevronLeft size={18} />
            </button>
            
            <button 
              disabled={currentPage === pagination.pages || status === 'loading'}
              onClick={() => setCurrentPage(p => p + 1)}
              className="p-2 bg-white border rounded-lg hover:bg-gray-100 disabled:opacity-40"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Orders;