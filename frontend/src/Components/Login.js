import React,{useState} from 'react'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'

const Login = () => {

  const [email,setEmail]=useState("")
  const[password,setPassword]=useState("")
  const[message,setMessage]=useState("")
  const navigate=useNavigate("");
  const api=process.env.REACT_APP_URL
   console.log(api)
   const handleSubmit=(e)=>{
    e.preventDefault();
    const data={
      email,password
   }
   console.log(data)
   axios.post(`${api}log/`,data)
   .then((response)=>{
    const msg=response.data.Message
    if(msg==="Login successfully"){
      navigate('/Home',{state:{email}})
    }else{
    setMessage(response.data.Message)
    }
   })
   .catch((error)=>{
    setMessage(error.message)
   })
  }
  return (
    <center><div>
      <form onSubmit={handleSubmit}>
        <label htmlFor='email'>email:</label>
            <input type='text' placeholder='enter the Email'id='email'value={email}onChange={(e)=>setEmail(e.target.value)}required/> <br></br>
        <label htmlFor='password'>password:</label>
            <input type='text' placeholder='enter the password'id='password'value={password}onChange={(e)=>setPassword(e.target.value)}required/><br></br>
        <button input="submit">LOGIN</button>
        {message && <p>{message}</p>}
        </form>
    </div></center>
  )
}
export default Login