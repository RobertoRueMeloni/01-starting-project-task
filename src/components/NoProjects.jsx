import React from 'react'
import Button from './Button'
import img from '../assets/no-projects.png'

const NoProjects = ({changeButton}) => {
  return (
    <div className='mt-24 text-center w-2/3'>
      <img src={img} alt="empty chart" className="w-16 h-16 object-contain mx-auto"/>
      <h2 className="text-xl font-bold text-stone-500 my-4">No Project Selected</h2>
      <p className="text-stone-400 mb-4">Select a project or get started with a new one</p>
      <Button onClick={changeButton}>Create a new Project </Button>
    </div>
  )
}

export default NoProjects