import React, { useEffect } from 'react'
import { Outlet, useNavigate } from 'react-router-dom'
import { useAppContext } from '../api/AppContext'

export default function GuestLayout() {
  const {GetToken}=useAppContext()
  const Token =GetToken()
  const navigate=useNavigate()

useEffect(()=>{

  if(Token){
    navigate('/')
  }
},[])
  
  return (
    <div>
        <Outlet/>
    </div>
  )
}
