import React from 'react'
import './App.css'
import { RouterProvider } from 'react-router-dom' 
import { Outlet } from 'react-router-dom'
import Router from './router/Router'
import SideBar from './components/SideBar'
import NavBar from './components/NavBar'




const App = () => {
  return (
    <RouterProvider router={Router}/>
  )
}

export default App;