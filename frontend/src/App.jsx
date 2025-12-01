import { useState } from 'react'


import { BrowserRouter, Routes, Route } from 'react-router-dom'
import HomePage from './pages/HomePage/HomePage'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
     <BrowserRouter>
        <Routes>      
          <Route path="/" element={<HomePage/>}/>
          <Route path="/about" element={<h1>Out Page</h1>}/>
        </Routes>
      </BrowserRouter>

    </>
  )
}

export default App
