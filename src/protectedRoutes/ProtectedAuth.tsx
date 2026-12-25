import { useContext, useEffect } from "react"
import { useNavigate } from "react-router"
import { authContext } from "../context/tokenContext"


export default function ProtectedAuth({children}: {children: React.ReactNode}) {
  const {token} = useContext(authContext)
  const navigate = useNavigate()
  useEffect(()=>{
    if(token) {
      navigate('/home')
    }
  },[token])
  return (
    <>
        {children}
    </>
  )
}
