
import { createRoot } from 'react-dom/client'
import './index.css'
import {BrowserRouter,Routes,Route} from 'react-router-dom'
import Navbar from './components/Navbar/Navbar'
import Home from './components/Home/Home'




createRoot(document.getElementById('root')!).render(
  <BrowserRouter>
  
  <Navbar></Navbar>
  <Routes>
    <Route path='/' element={<Home></Home>}></Route>
  </Routes>
  </BrowserRouter>
)
