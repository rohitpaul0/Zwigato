import { useState } from 'react'
import Navbar from './Components/Navbar'
import {BrowserRouter, Routes , Route} from 'react-router-dom'
import Home from './Pages/Home'
import About from './Pages/About'
import Menu from './Pages/Menu'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <BrowserRouter>
        <Navbar/>
        <Routes>
          <Route path='/' element={<Home/>} />
          <Route path='/about' element={<About/>} />
          <Route path='/menu' element={<Menu/>} />
        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App
