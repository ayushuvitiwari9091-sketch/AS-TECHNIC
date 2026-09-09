import React from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Home from './Pages/Home'
import Books from './Pages/Books'
import About from './Pages/About'
import Courses from './Pages/Courses'

const App = () => {
  return (
    <>
      <Router>
        <Routes>

          <Route path='/' element={<Home />} />
          <Route path='/about' element={<About/>} />
          <Route path='/book' element={<Books/>} />
          <Route path='/courses' element={<Courses/>} />

        </Routes>
      </Router>
    </>
  )
}

export default App