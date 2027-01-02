import React, { useRef, useState } from 'react'

const App = () => {
  const demoRef=useRef()
  const [text,setText]=useState('Hello coderd')
  const handleChange=()=>{
    console.log(demoRef);
    demoRef.current.style.color="green"
    setText('Welcome coders')
    
    
  }
  return (
    <>
    
    <h1 ref={demoRef}>{text}</h1>
    <button onClick={handleChange}>Change Text</button>

    </>
  )
}

export default App
