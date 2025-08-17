import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import axiosClient from '../../../api/axiosClient'; // Adjust the import path as needed

export default function Show() {
    const myAxios = axiosClient();
    const { id } = useParams();
    const [request, setRequest] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [isPopupOpen, setIsPopupOpen] = useState(false);
    const [message, setMessage] = useState('');
    const navigate = useNavigate()

    const fetchRequestDetails = async () => {
        try {
            const {data} = await myAxios.get(`/coach/${id}`); 
            setRequest(data);
        } catch (error) {
            setError('Failed to load details.');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchRequestDetails();
    }, [id]);

    const handleRejectRequest = async () => {
        try {
            await myAxios.delete(`/coach/reject/${id}`);
            setIsPopupOpen(false); 
            navigate('/administration/coaches');
        } catch (error) {
            console.error('Failed to reject request:', error); 
            alert('Failed to reject request.');
        }
    };
    
    const handleGenerateAccount = async (e) => {
        e.preventDefault();
        try {
            await myAxios.put(`/coach/generate/${id}`, {});
            setIsPopupOpen(false); 
            navigate('/administration/coaches');
        } catch (error) {
            console.error('Failed to generate account:', error); 
            alert('Failed to generate account.');
        }
    };
    
    const handleSendMessage = async (e) => {
        e.preventDefault();
        try {
            await myAxios.post(`/coach/send/smsemail/${id}/`, { message });
            alert('Message sent successfully.');
            setIsPopupOpen(false);
        } catch (error) {
            console.error('Failed to send message:', error); 
            alert('Failed to send message.');
        }
    };
    
    
    const handleSendEmailAndSMS = () => {
        setIsPopupOpen(true); 
    };

    const handleClosePopup = () => {
        setIsPopupOpen(false); 
    };
    if (loading) {
        return <div className="text-center p-8">Loading...</div>;
    }

    if (error) {
        return <div className="text-center p-8 text-red-500">{error}</div>;
    }

    if (!request) {
        return <div className="text-center p-8">No details found</div>;
    }

    return (
        <div className="max-w-6xl mx-auto p-8">
            <h1 className="text-3xl font-bold mb-6">Coach Details</h1>
            <div className="bg-white shadow-lg rounded-lg border border-gray-200 p-6">
                <div className="flex items-center mb-4">
                    {request.image && (
                        <img
                            src={`http://localhost:8000/coachs/${request.image}`}
                            alt={request.name}
                            className="w-32 h-32 object-cover rounded-full mr-4 border border-gray-300"
                        />
                    )}
                    <div>
                        <h2 className="text-xl font-semibold mb-1">{request.name}</h2>
                        <p className="text-gray-700 mb-2">{request.email}</p>
                        <p className="text-gray-600 mb-2">Phone: {request.phone}</p>
                    </div>
                </div>
                <p className="text-gray-600 mb-4">{request.about}</p>
                <p className="text-gray-600 mb-4">Experiences: {request.experiences}</p>
                <p className="text-gray-600 mb-4">Date of Birth: {new Date(request.datenaiss).toLocaleDateString()}</p>
                <p className="text-gray-600 mb-4">Country: {request.pays}</p>
                <p className="text-gray-600 mb-4">City: {request.city}</p>
                <p className="text-gray-600 mb-4">Address: {request.address}</p>
                <p className="text-gray-600 mb-4">Height: {request.height}</p>
                <p className="text-gray-600 mb-4">Weight: {request.weight}</p>
                {request.image && (
                    <a
                        href={`http://localhost:8000/coachs/${request.image}`}
                        className="text-blue-600 hover:text-blue-800"
                        target="_blank"
                        rel="noopener noreferrer"
                    >
                        View Certificate
                    </a>
                )}
                <div className="mt-6 flex gap-4">
                    <button
                        onClick={handleSendEmailAndSMS}
                        className="bg-blue-500 text-white px-6 py-3 rounded-lg shadow-lg hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    >
                        Send Email & SMS
                    </button>
                    <button
                        onClick={handleRejectRequest}
                        className="bg-red-500 text-white px-6 py-3 rounded-lg shadow-lg hover:bg-red-600 focus:outline-none focus:ring-2 focus:ring-red-500"
                    >
                        Reject 
                    </button>
                    <button
                        onClick={handleGenerateAccount}
                        className="bg-red-500 text-white px-6 py-3 rounded-lg shadow-lg hover:bg-red-600 focus:outline-none focus:ring-2 focus:ring-red-500"
                    >
                        Generate Account
                    </button>
                </div>
            </div>

            {/* Popup Form */}
            {isPopupOpen && (
                <div className="fixed inset-0 flex items-center justify-center z-50 bg-black bg-opacity-50 transition-opacity duration-300 ease-in-out">
                    <div className="bg-white rounded-lg shadow-lg w-full max-w-md p-6 relative">
                        <button
                            onClick={handleClosePopup}
                            className="absolute top-2 right-2 text-gray-600 hover:text-gray-800"
                        >
                            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path>
                            </svg>
                        </button>
                        <h2 className="text-xl font-semibold mb-4">Send a Text Message</h2>
                        <form onSubmit={handleSendMessage}>
                            <div className="mb-4">
                                <label className="block text-gray-700 text-sm font-medium mb-1">Email</label>
                                <input
                                    type="text"
                                    value={request.email}
                                    disabled
                                    className="w-full p-2 border border-gray-300 rounded-md bg-gray-100 cursor-not-allowed"
                                />
                            </div>
                            <div className="mb-4">
                                <label className="block text-gray-700 text-sm font-medium mb-1">Phone</label>
                                <input
                                    type="text"
                                    value={request.phone}
                                    disabled
                                    className="w-full p-2 border border-gray-300 rounded-md bg-gray-100 cursor-not-allowed"
                                />
                            </div>
                            <div className="mb-4">
                                <label className="block text-gray-700 text-sm font-medium mb-1">Message</label>
                                <textarea
                                    value={message}
                                    onChange={(e) => setMessage(e.target.value)}
                                    className="w-full p-3 border border-gray-300 rounded-md"
                                    rows="5"
                                    placeholder="Enter your message here"
                                    required
                                />
                            </div>
                            <div className="flex justify-end gap-4">
                                <button
                                    type="button"
                                    onClick={handleClosePopup}
                                    className="bg-gray-500 text-white px-4 py-2 rounded-lg shadow-lg hover:bg-gray-600 focus:outline-none focus:ring-2 focus:ring-gray-500"
                                >
                                    Cancel
                                </button>
                                <button
                                    type="submit"
                                    className="bg-blue-500 text-white px-4 py-2 rounded-lg shadow-lg hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-500"
                                >
                                    Send
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
}
