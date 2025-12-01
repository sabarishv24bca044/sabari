import React, { useState } from 'react'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'
const Register = () => {
  const[firstname,setFirstname]=useState("")
  const[lastname,setLastname]=useState("")
  const[email,setEmail]=useState("")
  const[phone,setPhone]=useState("")
  const[password,setPassword]=useState("")
  const[confirmpassword,setConfirmpassword]=useState("")
  const[address,setAddress]=useState("")
  const[Message,setMessage]=useState("")
  const api=process.env.REACT_APP_URL
  const navigate=useNavigate()
  const handleSubmit=(e)=>{
    e.preventDefault();
          const data={
        firstname,lastname,email,phone,password,confirmpassword,address
      }
      console.log(data)
      axios.post(`${api}reg/`,data)
      .then((response)=>{
        setMessage(response.data.Message)
      })
      .catch((error)=>{
        setMessage(error.Message)
      })
    }
    const handleLogin=()=>{
      navigate("/login")
    }
  return (
    <div class="form-container">
        <center><h1>
            welcome to the Register page
        </h1></center>
        <form onSubmit={handleSubmit}>
            <label htmlFor='firstname'>First Name:</label>
            <input type="text" placeholder='enter the name'id='firstname' value={firstname} onChange={(e)=>setFirstname(e.target.value)} required/><br></br>

            <label htmlFor='lastname'>Last Name:</label>
            <input type="text" placeholder='enter the name'id='lastname' value={lastname} onChange={(e)=>setLastname(e.target.value)} required/> <br></br>

            <label htmlFor='email'>Email:</label>
            <input type="text" placeholder='enter the mail'id='email' value={email} onChange={(e)=>setEmail(e.target.value)} required/> <br></br>

            <label htmlFor='phone'>phone:</label>
            <input type="text" placeholder='enter the number'id='phone' value={phone} onChange={(e)=>setPhone(e.target.value)} required/> <br></br>

            <label htmlFor='password'>password:</label>
            <input type="text" placeholder='enter the password'id='password' value={password} onChange={(e)=>setPassword(e.target.value)} required/> <br></br>

            <label htmlFor='confirmpassword'>confirmpassword:</label>
            <input type="text" placeholder='enter the password'id='confirmpassword' value={confirmpassword} onChange={(e)=>setConfirmpassword(e.target.value)} required/> <br></br>

            <label htmlFor='address'>address:</label>
            <input type="text" placeholder='enter the address'id='address' value={address} onChange={(e)=>setAddress(e.target.value)} required/><br></br>

            <button input="Reset">Reset</button>
            <button >Submit</button>
            {Message && <p>{Message}</p>}
        </form>
        <button onClick={handleLogin}>Login</button>
    </div>
  )
}

export default Register