import React, { createContext, useState, type SetStateAction } from 'react'

 type AuthContextType = {
  isLoggedIn : boolean ,
  setIsLoggedIn : React.Dispatch<SetStateAction<boolean>>,
  userToken : string | null,
   setUserToken : React.Dispatch<SetStateAction<string | null>>
}
export const authContext = createContext<AuthContextType | null>(null)

export default function AuthContextProvider({children}:{children:React.ReactNode}) {
    const [isLoggedIn, setIsLoggedIn] = useState(localStorage.getItem('userToken')!=null)
    const [userToken, setUserToken] = useState(localStorage.getItem('userToken'))
  return <authContext.Provider value={{isLoggedIn,setIsLoggedIn,userToken,setUserToken}}>
    {children}
  </authContext.Provider>
}
