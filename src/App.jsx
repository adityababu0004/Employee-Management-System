import React,{ useEffect, useState, useContext  } from 'react'
import Login from './components/Auth/Login'
import EmployeeDashboard from './components/Auth/Dashboard/EmployeeDashboard'
import AdminDsahboard from './components/Auth/Dashboard/AdminDsahboard'
import { getLocalStorage, setLocalStorage } from './utils/localStorage'
import { AuthContext } from './context/Authprovider'





function App() {
  
   const [user, setUser] = useState(null)
   const [loggedInUserData, setLoggedInUserData] = useState(null)
   const [userData,SetUserData] = useContext(AuthContext)

   

useEffect(() => {
  const loggedInUser= localStorage.getItem('loggedInuser' )
 
 if(loggedInUser){
  const userData= JSON.parse(loggedInUser)
   setUser(userData.role)
   setLoggedInUserData(userData.data)
  }
//if(authData){
  //const loggedInUser= localStorage.getItem("loggedInUser")
 // if(loggedInUser){
 //   setUser(loggedInUser.role)
 // }
///}
  
}, []);


   const handleLogin =(email,password)=>{

       if(email === 'admin@example.com' && password ==='123'){
        setUser('admin')
        localStorage.setItem('loggedInuser',JSON.stringify({role:'admin'}))
   }else if(userData){
    const emloyee=userData.employees.find((e)=>email==e.email&&password==e.password)
    if(emloyee){
      setUser('employee')
      setLoggedInUserData(emloyee)
      localStorage.setItem('loggedInuser',JSON.stringify({role:'employee',data:emloyee}))
    }
    
     
   }

   else{
    alert("invaild promt")
   }
  }


  return (
  <>
 {  ! user ? <Login  handleLogin={handleLogin} /> : ''}

 {user == 'admin' ? <AdminDsahboard changeUser={setUser} /> : (user == 'employee' ? <EmployeeDashboard changeUser={setUser} data={loggedInUserData} /> : null) }
 
  </>
  )
}

export default App
