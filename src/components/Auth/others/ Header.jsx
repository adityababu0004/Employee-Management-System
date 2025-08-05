import React from 'react'
import { setLocalStorage } from '../../../utils/localStorage'

function  Header(props) {


  const logoutUser =()=>{
    localStorage.setItem('loggedInuser','')
   props.changeUser('')
   // window.location.reload()
  }
  
  return (
   

    

    

   
   
    <div className='flex items-end justify-between bg-white-200'> 
        <h1 className='text-white text-2xl font-medium'>Heloo<br/> <span className='text-3xl font-semibold'>heloo</span></h1>
        <button onClick={logoutUser} className=' text-lg bg-red-500 rounded-sm font-bold' > Log out</button>
    </div>
  )
}

export default  Header
