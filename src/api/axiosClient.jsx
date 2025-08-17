import axios from 'axios';

const axiosClient = () => {
    
    const axiosInstance = axios.create({
        baseURL: 'http://localhost:8000'
    });
    
    axiosInstance.interceptors.request.use((req) => {
        const token = localStorage.getItem('ACCESS_TOKEN');
        if (token) {
            req.headers.Authorization = token;
        }
        return req;
    });

    axiosInstance.interceptors.response.use(
        (response) => {
            return response;
        },
        (error) => {
           

            return Promise.reject(error);
        }
    );

    return axiosInstance;
}

export default axiosClient;
