import React from 'react';
import { createBrowserRouter } from 'react-router';
import Login from './Pages/Login/Login';
import Chat from './Pages/Chat/Chat';
import Profile from './Pages/Profile/Profile';
import { RouterProvider } from 'react-router-dom';

const App = () => {
  const router =createBrowserRouter([
    {
      path:'/',
      element:<Login/>
    },
    {
      path:'/chat',
      element:<Chat/>
    },
    {
      path:'/profile',
      element:<Profile/>
    }
  ])
  return (
    <div className='font-serif'>
      <RouterProvider router={router}/>
    </div>
  );
};

export default App;