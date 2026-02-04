import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg';
import './App.css';
import {Routes, Route} from 'react-router-dom';
import Navbar from './components/Navbar.jsx';
import Home from './pages/Home';
import Login from './pages/Login' ;
import Register from './pages/Register';
import Dashboard from './pages/Dashboard'
import axios from 'axios';
import {Toaster} from 'react-hot-toast'
import { userContextProvider } from '../context/userContext.jsx';

axios.defaults.baseURL = 'http://locathost:8000'
axios.defaults.withCredentials = true


function App() {


  return (
    <>
    <userContextProvider>
    <Navbar/>
    <Toaster position = 'bottom-right' toastOptions ={{duration : 2000 }} />
    <Routes>
      <Route path='/' element={<Home/>}/>
      <Route path='/Login' element={<Login/>}/>
      <Route path='/Register' element={<Register/>}/>
      <Route path='/Dashboard' element={<Dashboard/>}/>
    </Routes>
    </userContextProvider>
    </>
  )
}

export default App
