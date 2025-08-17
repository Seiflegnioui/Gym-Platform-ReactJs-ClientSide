import React, { useEffect, useState } from 'react';
import axiosClient from '../../../api/axiosClient';
import { FiBox, FiCheckCircle, FiClock, FiTruck } from 'react-icons/fi';
import { MdOutlineShoppingCart } from 'react-icons/md';

export default function MyOrders() {
  const [orders, setOrders] = useState([]);
  const myAxios = axiosClient();

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const response = await myAxios.get('/order/mine');
        setOrders(response.data);
      } catch (error) {
        console.error('Error fetching orders:', error);
      }
    };
    fetchOrders();
  }, []);

  return (
    <div className="p-6 space-y-6 max-w-4xl mx-auto">
      {orders.length === 0 ? (
        <div className="text-center py-44 text-gray-500">
          <MdOutlineShoppingCart size={60} className="mx-auto mb-4 text-gray-400" />
          <p className="text-lg font-semibold">No orders yet</p>
          <p className="text-sm">Your orders will appear here when available.</p>
        </div>
      ) : (
        orders.map((order) => {
          const { supplements = [], materials = [] } = order;
          return (
            <div key={order._id} className="bg-white shadow-lg rounded-lg p-6 border border-gray-200">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-bold text-red-800">Order #{order.n_command}</h2>
                <div className="flex items-center space-x-2">
                  <p className="text-sm text-gray-600">Created: {new Date(order.createdAt).toLocaleDateString()}</p>
                  {order.approved ? (
                    <FiCheckCircle className="text-green-500" title="Approved" />
                  ) : (
                    <FiClock className="text-yellow-500" title="Pending Approval" />
                  )}
                  {order.delivered ? (
                    <FiTruck className="text-green-500" title="Delivered" />
                  ) : (
                    <FiTruck className="text-gray-500" title="Not Delivered" />
                  )}
                </div>
              </div>
              
              {/* Supplements Section */}
              <div className="mb-4">
                <h3 className="text-md font-semibold mb-2">Supplements</h3>
                {supplements.length === 0 ? (
                  <p className="text-gray-500">No supplements</p>
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {supplements.map((supplement) => (
                      <div key={supplement._id} className="flex items-center space-x-4 p-2 border rounded-md">
                        <img
                          src={supplement.image}
                          alt={supplement.name}
                          className="w-16 h-16 object-cover rounded"
                        />
                        <div>
                          <p className="font-semibold">{supplement.name}</p>
                          <p className="text-sm text-gray-600">Quantity: {supplement.qty}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Materials Section */}
              <div>
                <h3 className="text-md font-semibold mb-2">Materials</h3>
                {materials.length === 0 ? (
                  <p className="text-gray-500">No materials</p>
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {materials.map((material) => (
                      <div key={material._id} className="flex items-center space-x-4 p-2 border rounded-md">
                        <img
                          src={material.image}
                          alt={material.name}
                          className="w-16 h-16 object-cover rounded"
                        />
                        <div>
                          <p className="font-semibold">{material.name}</p>
                          <p className="text-sm text-gray-600">Quantity: {material.qty}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          );
        })
      )}
    </div>
  );
}
  