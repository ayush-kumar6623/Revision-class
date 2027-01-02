import React from 'react'
import Home from './Home'
import Login from './Login'

import { BrowserRouter as Router,Routes,Route } from 'react-router-dom'
import About from './About'

const App = () => {
  return (
    <>
      <Router>
      <Home/>

      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/about" element={<About />} />
      </Routes>
      </Router>
   
   


    </>
  )
}

export default App