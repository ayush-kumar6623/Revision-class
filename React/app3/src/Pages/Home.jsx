import React from 'react'
import { useNavigate } from 'react-router-dom'
import Header from '../Components/Header'

const Home = () => {

    const navigate=useNavigate()

    useEffect(()=>{
    if(!localStorage.getItem('email')){
        navigate('/login')
    }
},[])
  return (
    <>
    <Header/>
    
    </>
  )
}

export default Home