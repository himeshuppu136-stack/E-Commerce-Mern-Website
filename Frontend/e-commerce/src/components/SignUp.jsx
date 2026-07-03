import React, { useContext, useState } from 'react'
import { AuthContext } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

const SignUp = () => {
    const [username,setUsername] = useState('');
    const [email,setEmail] = useState('');
    const [password,setPassword] = useState('');
    const [phoneno,setPhoneno] = useState('');
    const [error,setError] = useState('');
    const navigate = useNavigate();
    const {signup} = useContext(AuthContext)
    const handleSubmit = async (e) =>{
        e.preventDefault();
        setError('')
        const res = await signup(username,email,password,phoneno)
        if(res.success){
            navigate('/login');
        }
        else{
            setError(res.message)
        }
        setUsername('');
        setEmail('');
        setPassword('');
        setPhoneno('');
    }
  return (
    <div className='bg-emerald-400 w-screen h-screen flex justify-center items-center'>
      <div className="bg-white w-1/2 h-3/4 rounded-2xl p-6 flex flex-col items-center gap-16">
        <div className='text-4xl font-extrabold'>Enter Credentials to Sign Up</div>
        <div className="">
          <form onSubmit={handleSubmit} className='flex flex-col items-center gap-5'>
            <div className="">
              <label className='text-2xl font-semibold'>Username : </label>
              <input type="text" value={username} onChange={(e)=>{setUsername(e.target.value)}} className='border-2 rounded-sm'/>
            </div>
            <div className="">
              <label className='text-2xl font-semibold'>Email : </label>
              <input type="text" value={email} onChange={(e)=>{setEmail(e.target.value)}} className='border-2 rounded-sm'/>
            </div>
            <div className="">
              <label className='text-2xl font-semibold'>Password : </label>
              <input type="text" value={password} onChange={(e)=>{setPassword(e.target.value)}} className='border-2 rounded-sm'/>
            </div>
            <div className="">
              <label className='text-2xl font-semibold'>Phone Number : </label>
              <input type="tel" value={phoneno} onChange={(e)=>{setPhoneno(e.target.value)}} className='border-2 rounded-sm'/>
            </div>
            <button type='submit' className='border-2 rounded-sm p-2 text-2xl font-semibold'>Sign Up</button>
          </form>
        </div>
      </div>
    </div>
  )
}

export default SignUp