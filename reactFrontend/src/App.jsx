import React from 'react'
import './App.css'
import {Link} from "react-router-dom"


function App() {
  return (
    <div className='bg-transparent'>
      <h1 className='my-2 text-amber-50'>Welcome to Devang's Submission</h1>
      <div className='flex flex-row justify-evenly my-5'>
        <Link to='/login' className='text-3xl'>Login</Link>
        <Link to='/register' className='text-3xl'>Register</Link>
      </div>
    </div>
  )
}

export default App