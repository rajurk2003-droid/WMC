import { useState } from 'react'
import {BrowserRouter,Routes,Route, Link} from 'react-router-dom';
import Home from './pages/Home';
import Navbar from './components/Navbar.jsx';
import Learning from './pages/Learning.jsx';
import "./index.css";
import ApiCaller from './pages/apiCaller.jsx';



function App() {
  

  return (
    <>
   <  BrowserRouter>
      <Navbar/>
      <Routes>

        {/* Every one can access of this routes; */}
        <Route path='/' element={<Home/>}/>
        <Route path='/api' element={<ApiCaller/>}/>
        <Route path='/learning' element={<Learning/>}/>
        

        
      </Routes>
    </BrowserRouter>
    </>
  )
}

export default App
