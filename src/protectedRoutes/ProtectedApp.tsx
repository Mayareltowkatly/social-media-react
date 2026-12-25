import { useContext, useEffect } from "react"
import { authContext } from "../context/tokenContext"
import {  useNavigate } from 'react-router';


export default function ProtectedApp({children}: {children: React.ReactNode}) {
    const {token} = useContext(authContext)
    const navigate = useNavigate()

    useEffect(()=> {
      if(!token){
        navigate('/auth/login')
      }
    },[token])
    
  return (
    <>
        {children}
    </>
  )
}
