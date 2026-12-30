import React, { useContext } from 'react'
import { Navigate } from 'react-router-dom'
import { authContext } from '../Context/AuthContext'

export default function GuestProtectedRoute({children}:{children:React.ReactNode}) {
    let {isLoggedIn} = useContext(authContext)!
    console.log(isLoggedIn);
    

  return isLoggedIn?children:<Navigate to={'/login'}/>
}

