import React from 'react'
import { useContext } from 'react'
import { AuthContext } from '../../../context/Authprovider'

function AllTask() {
 
  const [userData,setUserData] =  useContext(AuthContext)
   
  return (
    <div className='bg-[#1c1c1c] p-5 roundend mt-5  h-60  '>
        
  <div className=" bg-red-400 mb-2 py-2 px-4 flex justify-between rounded">
    <h2 className=" text-lg font-medium w-1/5">Employee Name</h2>
    <h3 className="text-lg font-medium w-1/5">New Task</h3>
    <h5 className=" text-lg font-medium w-1/5">Active Task</h5>
    <h5 className="text-lg font-medium w-1/5">Completed</h5>
    <h5 className="text-lg font-medium w-1/5">Failed</h5>
  </div>





        <div>
        
        {userData?.employees?.map(function(elem, idx) {

            
   return (
    <div  key={idx} className="border-emerald-500 border-2 mb-2 py-2 px-4 flex justify-between">
      <h2 className="w-1/5 text-lg font-medium "> {elem.firstName} </h2>
      <h3 className="w-1/5 text-lg font-medium text-blue-600 text-white"> {elem.taskCounts.newTask} </h3>
      <h5 className="w-1/5 text-lg font-medium text-yellow-600 text-white"> {elem.taskCounts.active} </h5>
      <h5 className="w-1/5 text-lg font-medium text-white-600 text-white"> {elem.taskCounts.completed} </h5>
      <h5 className="w-1/5 text-lg font-medium text-red-600 text-white"> {elem.taskCounts.failed} </h5>
    </div>
    
  );
  
        

        })}
        </div>
      
        
    </div>
  )
}

export default AllTask
