import React from 'react'
import AcceptTask from './AcceptTask'
import NewTask from './NewTask'
import CompletTask from './CompletTask'
import FailedTask from './FailedTask'

function Tasklist({data}) {
    
  return (
    <div className='h-[55%] w-full overflow-x-auto flex iteam-centre justify-start  flex-nowrap gap-5 py-5  mt-10'>
       {data.tasks.map((elem,idx)=>{
 
        if(elem.active){
            return <AcceptTask key={idx} data={elem} />
        }
        if(elem.newTask){
            return <NewTask key={idx} data={elem} />

        }
        if(elem.completed){
            return <CompletTask key={idx}  data={elem}/>
            
        }
        if(elem.failed){
            return <FailedTask key={idx} data={elem} />
        }
       })}
        
       
        
        
        </div>
  )
}

export default Tasklist