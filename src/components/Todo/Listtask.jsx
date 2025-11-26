import React from 'react'

const Listtask = ({task,removeTask})=>{
  return (
    <>
      <div className='list-task'>
        {task.title}
        <button onClick={()=>removeTask(task.id)} className='del-btn'>Delete</button>
      </div>
    </>
  )
}

export default Listtask