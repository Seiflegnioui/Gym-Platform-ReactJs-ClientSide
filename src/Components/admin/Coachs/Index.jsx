import React, { useEffect, useState } from 'react';
import axiosClient from '../../../api/axiosClient';
import { Link } from 'react-router-dom';
import { useAppContext } from '../../../api/AppContext';

export default function Index() {
    const myAxios = axiosClient();
    const [requests, setRequests] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const {setActive} = useAppContext()

    const getCoachsRequests = async () => {
        try {
            const response = await myAxios.get("/coach/all");
            setRequests(response.data); 
        } catch (error) {
            setError('Failed to load data.');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        setActive("/administration/coaches")
        getCoachsRequests();
    }, []);

    if (loading) {
        return <div className="text-center p-8">Loading...</div>;
    }

    if (error) {
        return <div className="text-center p-8 text-red-500">{error}</div>;
    }

    return (
        <div className="max-w-6xl  p-8">
            <h1 className="text-3xl font-bold mb-6 text-center">Coach Requests</h1>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {requests.length === 0 ? (
                    <div className="text-center p-8">No requests available</div>
                ) : (
                    requests.map((request) => (
                        <div key={request.id} className="bg-white shadow-lg rounded-lg border w-80 border-gray-200 p-6 flex flex-col">
                            <div className="flex items-center mb-4">
                                {request.image && (
                                    <img
                                        src={`http://localhost:8000/coachs/${request.image}`}
                                        alt={request.name}
                                        className="w-24 h-24 object-cover rounded-full mr-4 border border-gray-300"
                                    />
                                )}
                                <div className="flex-grow">
                                    <h2 className="text-xl font-semibold mb-1">{request.name}</h2>
                                    <p className="text-gray-800 mb-2 truncate">{request.email}</p>
                                    <p className="text-gray-600 mb-2">Phone: {request.phone}</p>
                                </div>
                            </div>
                            <p className="text-gray-600 mb-4 flex-grow truncate">Experiences: {request.experiences}</p>
                            <Link
                                to={`/administration/coach/${request._id}`}
                                className="text-blue-600 hover:text-blue-800 font-semibold"
                            >
                                View More
                            </Link>
                        </div>
                    ))
                )}
            </div>
        </div>
    );
}
