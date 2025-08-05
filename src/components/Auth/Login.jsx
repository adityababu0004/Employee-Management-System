import React, { useState } from 'react';


const Login = ({handleLogin}) => {
    
    const [email, setemail] = useState('')
    const [password, setpassword] = useState('')
    
    const sumbitHanndler = (e) => {
     e.preventDefault()
    handleLogin(email,password)
     setemail("")
     setpassword("")
    }


  return (
    
    <div className='flex  h-screen w-screen items-center justify-center'>
        <div className='border-2 rounded-xl border-emerald-600 p-20'>
            <form  onSubmit={(e)=>{
                sumbitHanndler(e)
            }}
            className='flex flex-col items-center justify-center' >
                <input 
                value={email}
                 onChange={(e)=>{
                   setemail(e.target.value)
                }}
                 required className='border-2  border-emerald-600 rounded-full px-3 py-3 text-white text-xl outline-non bg-transparent placeholder:text-white' type='email' placeholder='Enter email'/>
                <input 
                value={password}
                onChange={(e)=>{
                    setpassword(e.target.value)
                }}
                required className='border-2  border-emerald-600 rounded-full px-3 py-3 text-white text-xl outline-non bg-transparent placeholder:text-white mt-3'    type='password' placeholder='password'/>
                <button  className='mt-5 bg-emerald-600 rounded-full px-3 py-3 text-white text-xl outline-non  placeholder:text-white mt-3' >Log in </button>
            </form>
        </div>
    </div>
    
  );
};

export default Login;
 