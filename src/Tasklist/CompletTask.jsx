import React from 'react'

function CompletTask({data}) {
  return (
    <div className='flex-shrink-0  h-full w-[300px] bg-blue-400 rounded-xl' >
            
    <div className='flex justify-between iteam-centre'>
        <h3 className='bg-red-600 text-sm  px-3  py-1 rounded mx-1 my-2'>{data.category}</h3>
        <h4 className='text-sm py-1 my-2'>{data.taskDate}</h4>
    </div>
    <h2 className='mt-5 text-2xl font-semibold'>{data.taskTitle}</h2>
    <p className='text-sm mt-2'>{data.taskDescription}</p>
   <div className='mt-4'>
    <button className='bg-blue-200  w-full'>Task completd</button>
   </div>
</div>

  )
}

export default CompletTask;