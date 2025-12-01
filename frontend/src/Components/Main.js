import React from 'react'
import{BrowserRouter,Route,Routes,Link}from 'react-router-dom'
import Register from './Register'
import Login from './Login'
import Home from './Home'


const Main = () => {
  return (
    <center><div>
        <BrowserRouter>
        <Link to="/">Register</Link>
        <Link to="/login">login</Link>
        {/* <Route path="/Home">Home</Link> */}
        <Routes>
        <Route path="/"element={<Register/>}/>
        <Route path="/login"element={<Login/>}/>
        <Route path="/home" element={<Home/>}/>
        </Routes>
        </BrowserRouter>
    </div></center>
  )
}

export default Main