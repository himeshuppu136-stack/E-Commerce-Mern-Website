import React, { useContext, useState } from 'react'
import { AuthContext } from '../context/AuthContext';
import { Link, useNavigate } from 'react-router-dom';

const Login = () => {
    const [email,setEmail] = useState('');
    const [password,setPassword] = useState('');
    const [error,setError] = useState('');
    const {login} = useContext(AuthContext);
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        const res = await login(email,password);
        if(res.success){
            navigate('/');
        }
        else{
            setError(res.message)
        }
        setEmail('');
        setPassword('');
    }
    return (
        <div className='bg-emerald-400 w-screen h-screen flex justify-center items-center'>
      <div className="bg-white w-1/2 h-3/4 rounded-2xl p-6 flex flex-col items-center gap-16">
        <div className='text-4xl font-extrabold'>Enter Credentials to Log In</div>
        <div className="">
          <form onSubmit={handleSubmit} className='flex flex-col items-center gap-5'>
            <div className="">
              <label className='text-2xl font-semibold'>Email : </label>
              <input type="email" value={email} onChange={(e)=>{setEmail(e.target.value)}} className='border-2 rounded-sm'/>
            </div>
            <div className="">
              <label className='text-2xl font-semibold'>Password : </label>
              <input type="password" value={password} onChange={(e)=>{setPassword(e.target.value)}} className='border-2 rounded-sm'/>
            </div>
            <button type='submit' className='border-2 rounded-sm p-1 text-2xl font-semibold'>Log In</button>
          </form>
        </div>
        <div className="flex flex-col items-center justify-center">
          <div className="">Do not have an account??</div>
          <Link to='/signup' className='text-blue-400 underline'>Sign Up</Link>
        </div>
      </div>
    </div>
    )
}

export default Login