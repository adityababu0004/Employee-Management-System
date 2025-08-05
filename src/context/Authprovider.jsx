import React, { createContext,useState, useEffect} from 'react'
import { getLocalStorage, setLocalStorage } from '../utils/localStorage'


export const AuthContext= createContext ()

function Authprovider({children}) {
    setLocalStorage()
    const [userData, setUserData] = useState(null)
   
 useEffect(() => {
    const {employees,admin}= getLocalStorage()
    setUserData({employees,admin})
 }, [])
 
  return (
    <div>
        <AuthContext.Provider value={[userData,setUserData]}>
        {children}
        </AuthContext.Provider>
    </div>
  )
}

export default Authprovider;