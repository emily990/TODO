import React from 'react'
import "./todo.css"
import Listtask from './Listtask'
import Addtask from './Addtask'
import { useState } from 'react'

const Todo = () => {
    const[task,setTask]=useState([])
const addTask=(title)=>{
    const newTask=[...task,{ id: crypto.randomUUID(), title }];
    setTask(newTask);
}
const removeTask=(id)=>{
    const newTask=task.filter((t)=>t.id!==id)
    setTask(newTask)
}

  return (
    <>
        <div className='todo-container'>
            <div className='header'>TODO APP</div>
            <div className='add-task'>
                <Addtask  addTask={addTask}/>
            </div>
            <div className='tasks'>
                {task.map((task)=>(
                   <Listtask task={task} removeTask={removeTask} key={task.id}/>
                ))}
            </div>
        </div>
    </>
  )
}

export default Todo