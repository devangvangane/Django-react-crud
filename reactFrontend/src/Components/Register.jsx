import axios from 'axios';
import React,{useState} from 'react'
import {Link} from "react-router-dom"
import { useNavigate } from 'react-router-dom';


function Register() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: ''
  });
  const [error, setError] = useState('');

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async(e)=>{
      e.preventDefault();
      setError('');

      if (formData.email !== formData.confirmPassword)

      try{
        await axios.post("http://127.0.0.1:8000/api/users/register/",{
          name: formData.name,
          email: formData.email,
          password: formData.password,
          confirm_password : formData.confirmPassword
        })
        navigate('/login')
        console.log("Registration done");
      }
      catch(err){
        if (err.response && err.response.data) {
          setError(err.response.data.error || 'Registration failed');
          console.log(error);
        } else {
          setError('Something went wrong. Please try again.');
        }
      }
  };

  return (
    <div className="flex flex-col border-2 rounded-3xl p-4">
      <h1 className="my-5">Register</h1>
      <form className="my-5" onSubmit={handleSubmit}>
        <div className="my-2 flex items-center">
          <label className="text-2xl w-50 text-left">Name:</label>
          <input
            className="bg-white text-black text-2xl rounded-md flex-1"
            type="text"
            name="name"
            onChange={handleChange}
            value={formData.name}
          />
        </div>
        <div className="my-2 flex items-center ">
          <label className="text-2xl w-50 text-left">Email:</label>
          <input
            className="bg-white text-black text-2xl rounded-md flex-1"
            type="email"
            name="email"
            onChange={handleChange}
            value={formData.email}
          />
        </div>
        <div className="my-2 flex items-center">
          <label className="text-2xl w-50 text-left">Password:</label>
          <input
            className="bg-white text-black text-2xl rounded-md flex-1"
            type="password"
            name="password"
            onChange={handleChange}
            value={formData.password}
          />
        </div>
        <div className="my-2 flex items-center">
          <label className="text-2xl w-50 text-left">Confirm Password:</label>
          <input
            className="bg-white text-black text-2xl rounded-md flex-1"
            type="password"
            name="confirmPassword"
            onChange={handleChange}
            value={formData.confirmPassword}
          />
        </div>{
          error?<div>{error}</div>:<div></div>
        }
        <div className="my-2 flex justify-center">
          <button
            type="submit"
            className="mt-4 mx-3 text-white px-4 py-2 rounded-md transition"
          >
            Register
          </button>
        </div>
        <Link className="mx-3 text-white px-4 py-2" to="/">
          Home
        </Link>
      </form>
    </div>
  )
}

export default Register