import React, { useEffect,useState } from 'react'
import { useAppContext } from '../api/AppContext'
import Footer from './User/Footer';
import Infos from './User/Infos';
import NavBar from './User/NavBar';
import { Outlet, useNavigate } from 'react-router-dom';
import Categories from './User/Categories';
import axiosClient from '../api/axiosClient';

export default function ProductsLayout() {
  
  const [Auth, setAuth] = useState({auth:false,data:null})
  const {CurrentUser,setCurrentUser} = useAppContext()
  
  const myAxios = axiosClient()
  const navigate = useNavigate()
  const checkForToken = async()=>{
    try {
      const {data} = await myAxios.get('/Auth')
      setAuth({auth:true,data})
      setCurrentUser({auth:true,data,role:"user"})
      console.log(data.user[0].isAdmin)
      if(data.user[0].isAdmin){
        console.log('navigate');

        navigate('/dashboard')
      }
      
    } catch (error) {
      setAuth({auth:false,data:null})
      
    }
  }
  
  useEffect(()=>{
    checkForToken()
  },[])

  return (
    <div>
        <header className="fixed top-0 left-0 w-full bg-white z-50">
            <Infos/>
            <NavBar auth={Auth}/>
        </header>
        <main className="pt-16 flex-1 mt-16">
            <Outlet/>
        </main>
        <footer>
            <Footer/>
        </footer>
    </div>
  )
}
