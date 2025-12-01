import React from 'react'

const Javascript = () => {
    //const data=<h1>Hello World</h1>
    let name="sabari"
    let login=true
  return (
    <div>
        {name}
        {login && <p>Hello world</p>}
    </div>
  )
}

export default Javascript