import React, { useEffect, useState } from 'react';
import Footer from './User/Footer';
import Infos from './User/Infos';
import NavBar from './User/NavBar';
import { Outlet, useNavigate } from 'react-router-dom';
import Categories from './User/Categories';
import axiosClient from '../api/axiosClient';
import { useAppContext } from '../api/AppContext';

export default function UserLayout() {
  const [Auth, setAuth] = useState({ auth: false, data: null });
  const myAxios = axiosClient();
  const navigate = useNavigate();
  const {CurrentUser,setCurrentUser,StoreComponent} = useAppContext()


  const checkForToken = async () => {
    try {
      const { data } = await myAxios.get('/Auth');
      setAuth({ auth: true, data });
      setCurrentUser({auth:true,data,role:"user"})
      if (data.user[0].isAdmin) {
        navigate('/dashboard');
      }
      console.log(data);
    } catch (error) {
      setAuth({ auth: false, data: null });
    }
  };

  useEffect(() => {
    checkForToken();
  }, []);

  return (
    <div className="">
      <header className="fixed top-0 left-0 w-full bg-white z-50">
        <div className="">
          <Infos />
          <NavBar auth={Auth} />
        </div>
      </header>
      <main className="pt-16 flex-1 mt-16">
        <Categories />
       
        <Outlet />
      </main>
        <Footer />
    </div>
  );
}
