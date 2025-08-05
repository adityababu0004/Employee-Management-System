import React, { useState,useContext } from 'react'
import { AuthContext } from '../../../context/Authprovider'

function CreateTask() {

  const [userData, setUserData] = useContext(AuthContext)

  const [taskTitle, setTaskTitle] = useState('')
  const [taskDescription, setTaskDescription] = useState('')
  const [taskDate, setTaskDate] = useState('')
  const [category, setCategory] = useState('')
  const [assignTo, setAssignTo] = useState('')

  const [newTask, setNewTask] = useState({})
  const sumbitHandler = (e) => {
    e.preventDefault()
  
    const task = { 
      taskTitle, 
      taskDescription, 
      taskDate, 
      category, 
      active: false, 
      newTask: true, 
      failed: false, 
      completed: false 
    }
  
    // Deep clone userData to avoid mutating state directly
    const updatedData = JSON.parse(JSON.stringify(userData))
      console.log(updatedData)
    updatedData.employees.forEach(function(elem) {
      if (assignTo === elem.firstName) {
        elem.tasks.push(task)
        elem.taskCounts.newTask = elem.taskCounts.newTask + 1
      }
    })
  
    setUserData(updatedData)
  
    // Reset form fields
    setTaskTitle('')
    setTaskDescription('')
    setTaskDate('')
    setCategory('')
    setAssignTo('')
  }
  
  
  

  


  return (
    <div className='p-5 bg-[#1c1c1c] mt-5 rounded'>
    <form  onSubmit={(e)=>{
       sumbitHandler(e)
    }} className='flex flex-wrap w-full items-start justify-between'>
        <div className='text-sm text-gray-300 mb-0.5'>
        <div>
        <h3 className='text-sm text-gray-300 mb-0.5'>Task title</h3>
        <input
        value={taskTitle}
        onChange={(e)=>{
          setTaskTitle(e.target.value)
        }}
         className='text-sm py-1 px-2 w-4/5 rounded outline-none bg-transparent border-[1px] border-gray-200 mb-4' type="text" placeholder='Make a UI design'
         />   
        </div>
       
        <div className='text-sm text-gray-300 mb-0.5'>
        <h3>Date</h3>
        <input 
         value={taskDate}
         onChange={(e)=>{
           setTaskDate(e.target.value)
         }}

         className=' text-sm py-1 px-2 w-4/5 rounded outline-none bg-transparent border-[1px] border-gray-400 mb-4'type="date" />
        </div>
        <div>
        <h3>Asign</h3>
        <input
         value={assignTo}
         onChange={(e)=>{
           setAssignTo(e.target.value)
         }}
        className='text-sm py-1 px-2 w-4/5 rounded outline-none bg-transparent border-[1px] border-gray-400 mb-4' type="text"  placeholder='employee name'/>
        </div>
        <div>
        <h3>Category</h3>
        <input
         value={category}
         onChange={(e)=>{
           setCategory(e.target.value)
         }}
        className='text-sm py-1 px-2 w-4/5 rounded outline-none bg-transparent border-[1px] border-gray-400 mb-4' type="text" placeholder='desgin ,dev,etc'/>
        </div>
        </div>
        <div className='w-2/5 flex flex-col items-star'>
        <h3>Description</h3>
        <textarea 
         value={taskDescription}
         onChange={(e)=>{
           setTaskDescription(e.target.value)
         }}
         className='w-full h-44 text-sm py-2 px-4 rounded outline-none bg-transparent border-[1px] border-gray-400'

        name=""id="" cols="" row="" ></textarea>
        </div>
        <button type='submit' className='bg-red-500 rounded m-5 p-1'> create Task</button>
        

    </form>
</div>

  )
}

export default CreateTask;