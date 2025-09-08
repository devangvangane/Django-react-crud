import React, {useState, useEffect, useRef } from 'react'
import axios from 'axios';
import { useNavigate } from 'react-router-dom';


function Dashboard() {
  const [userTasks, setTasks] = useState([]);
  const [error, setError] = useState('');
  const [userDetails, setUser] = useState({
    name: '',
    email:''
  })
   const [formData, setFormData] = useState({ title: "", description: "" });
   const [editTaskId, setEditTaskId] = useState(null);
   const [bText, setBText] = useState('Create New task');

  const navigate = useNavigate();

  useEffect(()=>{
    const fetchTask = async ()=>{
      try{
        const token = localStorage.getItem('access');
        if (!token){
          setError('You are not logged in');
          navigate('/login');
          return;
        }

        const res = await axios.get('http://127.0.0.1:8000/api/tasks/', {
          headers: {
            Authorization : `Bearer ${token}`
          }
        })
        setTasks(res.data.tasks);
        setUser(res.data.user)
      }
      catch(err){
        if (err.response?.status === 401) {
          setError("Session expired. Please log in again.");
          handleLogout();
        } else {
          setError("Failed to load tasks");
          handleLogout();
        }
      }
    };

    fetchTask();
  },[]);

  const handleChange= (e)=>{
    setFormData((prev)=>({
      ...prev,[e.target.name]:e.target.value,
    }))
  }

  const handleSubmit = async (e)=>{
    e.preventDefault();
    const token = localStorage.getItem('access');
    try{
      if(editTaskId){
        await axios.put(`http://127.0.0.1:8000/api/tasks/${editTaskId}/`, formData,{
          headers:{
            Authorization:`Bearer ${token}`
          }
        })

        setFormData({title:'', description:''})
        const res = await axios.get('http://127.0.0.1:8000/api/tasks/',
          {
            headers: {
              Authorization : `Bearer ${token}`
            }
          }
        );
        setTasks(res.data.tasks)
        setBText("Create New Task")
      }
      else{

      
        await axios.post('http://127.0.0.1:8000/api/tasks/', formData,{
          headers:{
            Authorization:`Bearer ${token}`
          }
        })

        setFormData({title:'', description:''})

        const res = await axios.get('http://127.0.0.1:8000/api/tasks/',
          {
            headers: {
              Authorization : `Bearer ${token}`
            }
          }
        );
        setTasks(res.data.tasks)
      }

    }
    catch(err){
        console.log(err);
    }
  }

   const handleLogout = () => {
    localStorage.removeItem('access');
    localStorage.removeItem('refresh');
    navigate('/login');
    console.log("Log out")
  };

  const handleDelete = async (id, title)=>{
    const confirmDelete = window.confirm(`Delete task ${title}?`);
    if (!confirmDelete) return;


    const token = localStorage.getItem('access');
    if(!token) return;

    try{
      await axios.delete(`http://127.0.0.1:8000/api/tasks/${id}/`, {
        headers:{
          Authorization: `Bearer ${token}`
        }
      })

      setTasks((prev)=> prev.filter((task)=> task.id !== id))
    }
    catch(err){
      alert('Delete failed');
    }
  }

  const handleEdit =  (id)=>{
    const task = userTasks.find((t)=> t.id == id);
    setEditTaskId(id);
    setFormData({title: task.title, description:task.description});
    setBText("Edit Task")
    
  }

  return (
    <div className="p-4 flex flex-col">
      <div className='flex ps-10'>
            <h1 className="text-3xl mb-4">Dashboard</h1>
            <div>
                <button className="" onClick={handleLogout}>Logout</button>
                <p>{userDetails.email}</p>
            </div>
      </div>
      <div className='p-4 w-auto h-auto flex flex-col gap-3'>
          <div className='flex flex-col border-2 rounded-2xl p-4'>            
            {error && <p className="text-red-500">{error}</p>}
            <form onSubmit={handleSubmit}>
                <div className='my-2 flex items-center'>
                  <label className='text-3xl w-50 text-left'>Title:</label>
                  <input className='bg-white text-black p-1 text-1xl rounded-md flex-1' type="text" name="title" onChange={handleChange} value={formData.title} />
                </div>
                <div className='my-2 flex items-center'>
                  <label className='text-3xl w-50 text-left'>Description:</label>
                  <input className='bg-white text-black p-1 text-1xl rounded-md flex-1' type="text" name="description"  onChange={handleChange} value={formData.description}/>
                </div>
    
                <div className='my-2 flex justify-center'>
                    <button type="submit" className='mt-4 mx-3 text-white px-4 py-2 rounded-md transition'>{bText}</button>
                </div>
            </form>
            </div> 
            <div className='w-auto h-auto inline-flex flex-col border-2 rounded-2xl p-4' >
                <ul className="list-disc pl-6">
                  {userTasks.length>0? <div className='gap-1'>{userTasks.map((task) => (
                    <div key={task.id} className="my-2 flex justify-between">
                        <div className='flex items-center justify-center'><strong>{task.title}</strong> — {task.description} </div>
                        <div className='flex gap-2'>
                            <button onClick={(e)=>{e.stopPropagation(); handleDelete(task.id, task.title)}}>Delete</button>
                            <button onClick={(e)=>{e.stopPropagation(); handleEdit(task.id)}}>Edit</button>
                        </div>
                    </div>
                  ))}</div>:<p>NO TASKS YET</p>}
                </ul>
            </div>
      </div>
    </div>
  )
}

export default Dashboard