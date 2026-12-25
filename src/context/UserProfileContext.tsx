import { isAxiosError } from "axios"
import { createContext, useContext, useEffect, useState } from "react"
import type { IUserProfile } from "../types/profile"
import { getMyProfile } from "../services/profile.services"
import { authContext } from "./tokenContext"

export const userContext = createContext<{ user?: IUserProfile }>({})
export default function UserProfileContextProvider({children} : {children: React.ReactNode}) {

  const [user, setUserProData] = useState<IUserProfile>()
  const {token} = useContext(authContext)
  async function getProfile() {
    try {
     const {data} = await getMyProfile()
      const ProfileData : IUserProfile = data.user
        setUserProData(ProfileData)
        console.log(data)

        
      } catch (error) {
        if(isAxiosError(error)){
          console.log(error.response)
    }     
  }
}

  useEffect(()=>{
      if(token){
        getProfile()
      }
  },[token])
    return (
    <userContext.Provider value={{
        user 
    }}>
        {children}
    </userContext.Provider>
  )
}
