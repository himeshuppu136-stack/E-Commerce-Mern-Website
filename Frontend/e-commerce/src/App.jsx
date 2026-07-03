import React, { useContext } from 'react'
import { AuthContext } from './context/AuthContext'
import Header from './components/Header';
import { Outlet } from 'react-router-dom';

const App = () => {
  const {user,loading} = useContext(AuthContext);
  if (loading) {
  return (
    <div className="w-screen h-screen flex justify-center items-center bg-gray-50">
      <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-emerald-500"></div>
    </div>
  );
}
  return (
      <>
        <Header/>
        <Outlet/>
      </>
  )
}

export default App