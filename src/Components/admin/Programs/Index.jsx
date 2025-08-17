import React, { useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { useAppContext } from '../../../api/AppContext'

export default function Index() {
  const{setActive} = useAppContext()
  const{pathname} = useLocation()
useEffect(()=>{
  setActive(pathname)
},[])
  return (
    <div>Index</div>
  )
}
