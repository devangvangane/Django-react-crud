import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import axios from 'axios'

function Login() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    email:'',
    password: ''
  })
  const [error, setError] = useState('');

   const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit =async (e)=>{
    e.preventDefault();
    setError('');

    try{
      const res = await axios.post("http://127.0.0.1:8000/api/users/login/", {
        email: formData.email,
        password: formData.password
      });

      localStorage.setItem("access", res.data.access);
      localStorage.setItem("refresh", res.data.refresh);
      
      navigate('/dashboard');
      console.log("Login done")
    } catch(err){
      if (err.response && err.response.status === 401) {
        setError('Invalid email or password');
      } else {
        setError('Something went wrong. Please try again.');
      }

    }
  }
  

  return (
    <div className='flex flex-col border-2 rounded-3xl p-4'>
      <h1 className='my-5'>Login</h1>
      <form className='my-5 ' onSubmit={handleSubmit}>
        <div className='my-2 flex items-center'>
          <label className='text-3xl w-50 text-left'>Email:</label>
          <input className='bg-white text-black p-1 text-1xl rounded-md flex-1' type="email" name="email" onChange={handleChange} value={formData.email} />
        </div>
        <div className='my-2 flex items-center'>
          <label className='text-3xl w-50 text-left'>Password:</label>
          <input className='bg-white text-black p-1 text-1xl rounded-md flex-1 w-3xs' type="password" name="password"  onChange={handleChange} value={formData.password}/>
        </div>
         {error && <p className="text-red-500 text-xl my-2">{error}</p>}
        <div className='my-2 flex justify-center'>
            <button type="submit" className='mt-4 mx-3 text-white px-4 py-2 rounded-md transition'>Login</button>
        </div>
        <Link className='mx-3 text-white px-4 py-2' to={'/'}>Home</Link>
      </form>
    </div>
  )
}

export default Login