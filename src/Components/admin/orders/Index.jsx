import React, { useEffect, useState } from "react";
import axiosClient from "../../../api/axiosClient";
import { formatDistanceToNow } from "date-fns";
import { useAppContext } from "../../../api/AppContext";

export default function Index() {
  const [orders, setOrders] = useState([]);
  const [filtred, setFiltred] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const myAxios = axiosClient();
  const {NotificationSocket,setActive} = useAppContext()

  useEffect(() => {
    setActive("/administration/orders")
    const fetchOrders = async () => {
      try {
        const response = await myAxios.get("/order");
        console.log(response.data)
        setOrders(response.data);
        setFiltred(response.data);
      } catch (err) {
        setError(err);
      } finally {
        setLoading(false);
      }
    };

    fetchOrders();
  }, []);

  const getTotalPrice = (order) => {
    let total = 0;
    if (order.supplements) {
      order.supplements.forEach((sup) => {
        total += sup.price * (sup.qty || 0);
      });
    }

    if (order.materials) {
      order.materials.forEach((mat) => {
        total += mat.price * (mat.qty || 0);
      });
    }

    return total;
  };

  const notify=(id)=>{
    NotificationSocket.emit("notify_user_approved_order",id)
  }

  const handleApprovement = async (orderId, approved) => {
    try {
      await myAxios.put(`/order/${orderId}`, { approved });
    
    } catch (err) {
      console.error(err);
      setError("Failed to update order");
    }
  };

  if (loading) return <div className="text-center py-4">Loading...</div>;
  if (error)
    return (
      <div className="text-center py-4 text-red-600">Error loading orders</div>
    );

  return (
    <div className="p-6 max-w-6xl mx-auto">
      <h1 className="text-3xl font-bold mb-6">Orders</h1>
      {orders.length === 0 ? (
        <p className="text-center text-gray-500">No orders available</p>
      ) : (
        <div className="space-y-4">
          {filtred.map((order) => {
            const orderDate = new Date(order.createdAt);
            const dateStr = isNaN(orderDate.getTime())
              ? "Invalid date"
              : formatDistanceToNow(orderDate, { addSuffix: true });

            return (
              <div
                key={order._id}
                className="bg-white shadow-lg rounded-lg p-6 border border-gray-200 flex flex-col h-full"
              >
                <section className="flex items-center mb-4">
                  <div className="text-[25px] font-bold">
                    <h2 className="text-gray-600 inline">Order ID:</h2>{" "}
                    {order.n_command}
                  </div>
                  <div className="flex justify-end space-x-2 ml-auto">
                    <button
                      onClick={() => {handleApprovement(order._id, true);notify(order.user._id)}}
                      className="500 text-white px-4 py-2 rounded-lg bg-green-600 transition"
                    >
                      Approve
                    </button>
                    <button
                      onClick={() => handleApprovement(order._id, false)}
                      className="bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600 transition"
                    >
                      Reject
                    </button>
                  </div>
                </section>
                <div className="flex flex-col md:flex-row md:items-center mb-4">
                  <img
                    className="w-16 h-16 rounded-full object-cover mr-4"
                    src={`http://localhost:8000/profiles/${order.user.image}`}
                    alt={order.user.name}
                  />
                  <div>
                    <h2 className="text-xl font-semibold">{order.user.name}</h2>
                    <p className="text-gray-600">{order.user.email}</p>
                  </div>
                </div>
                <div className="flex mb-6">
                  <div className="flex-1">
                    <h3 className="text-lg font-semibold text-gray-800 mb-2">
                      Address Details
                    </h3>
                    <div className="space-y-4">
                      <div><strong className="text-gray-700">City:</strong> {order.city}</div>
                      <div><strong className="text-gray-700">Address:</strong> {order.address}</div>
                      <div><strong className="text-gray-700">Region:</strong> {order.region}</div>
                      <div><strong className="text-gray-700">Postal:</strong> {order.postal}</div>
                      <div><strong className="text-gray-700">Country:</strong> {order.country}</div>
                      <div><strong className="text-gray-700">Phone:</strong> {order.phone}</div>
                      <div><strong className="text-gray-700">Date:</strong> {dateStr}</div>
                    </div>
                  </div>
                  <div className="flex-1 ml-6">
                    <h3 className="text-lg font-semibold text-gray-800 mb-2">
                      Supplements & Materials
                    </h3>
                    <div className="flex space-x-4">
                      {order.supplements && (
                        <div className="flex-1 bg-gray-50 p-4 rounded-lg shadow-md">
                          <h4 className="text-lg font-semibold text-gray-700 mb-2">Supplements</h4>
                          <ul className="space-y-2">
                            {order.supplements.map((sup) => (
                              <li key={sup._id} className="flex items-center space-x-4 border-t border-gray-300 pt-2">
                                <img src={`http://localhost:8000/Supplements/${sup.image}`} alt={sup.name} className="w-16 h-16 object-cover rounded" />
                                <div>
                                  <div><strong>Name:</strong> {sup.name}</div>
                                  <div><strong>Quantity:</strong> {sup.qty}</div>
                                </div>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}
                      {order.materials.length > 0 && (
                        <div className="flex-1 bg-gray-50 p-4 rounded-lg shadow-md ml-4">
                          <h4 className="text-lg font-semibold text-gray-700 mb-2">Materials</h4>
                          <ul className="space-y-2">
                            {order.materials.map((mat) => (
                              <li key={mat._id} className="flex items-center space-x-4 border-t border-gray-300 pt-2">
                                <img src={`http://localhost:8000/Materials/${mat.image}`} alt={mat.name} className="w-16 h-16 object-cover rounded" />
                                <div>
                                  <div><strong>Name:</strong> {mat.name}</div>
                                  <div><strong>Quantity:</strong> {mat.qty}</div>
                                  <div><strong>Price:</strong> MAD {mat.qty * mat.price}</div>
                                </div>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
                <div className="mt-auto text-2xl font-bold text-red-700">
                  <span className='font-semibold'>Total Price:</span> MAD {getTotalPrice(order)}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
