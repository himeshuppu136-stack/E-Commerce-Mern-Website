import React, { useContext } from 'react'
import { AuthContext } from '../context/AuthContext'
import { useNavigate } from 'react-router-dom';

const Header = () => {
  const {user,logout} = useContext(AuthContext);
  const navigate = useNavigate();
  const handleLogout = async () => {
    await logout();
    navigate('/login')
  }
  return (
    <div className='bg-emerald-400 w-full h-16 flex justify-between items-center p-2'>
      <div className='text-3xl font-bold'>
        E-commerce
      </div>
      {
        user ? (
          <div className="bg-white p-1.5 w-20 text-center rounded-2xl">
            <button className='w-full h-full' onClick={handleLogout}>Logout</button>
          </div>
        ) : (
          <div className="flex gap-4">
          <div className="bg-white p-1.5 w-20 text-center rounded-2xl">
            <button className='w-full h-full' onClick={() => {navigate('/login')}}>Log In</button>
          </div>
          <div className="bg-white p-1.5 w-20 text-center rounded-2xl">
            <button className='w-full h-full' onClick={() => {navigate('/signup')}}>Sign Up</button>
          </div>
        </div>
        )
      }
    </div>
  )
}

export default Header