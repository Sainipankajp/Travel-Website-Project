import React from 'react'
import Navbar from './Components/Navbar'
import { Route, Routes } from 'react-router-dom'
import Home from './Home'

import Explore from './Explore'
import Login from './Login'
import Page1 from './Components/Page1/Page1'
import Page2 from './Components/Page2/Page2'
import Page3 from './Components/Page3/Page3'
import Page4 from './Components/Page4/Page4'
import Page5 from './Components/Page5/Page5'
import Page6 from './Components/Page6/Page6'
import Page7 from './Components/Page7/Page7'
import Chardham from './Components/Chardham/Chardham'
import Signup from './Components/Signup'
import Readpage from './Components/Readpage'
import Readnow from './Components/Read/Readnow'
import Page8 from './Components/Page8'





const App = () => {
  return (
    <div className=''>
      
      <Navbar />

      <Routes>
        <Route>
          <Route path='/' element={<Home />}/>
          <Route path='/chardham' element={<Chardham />}/>
          <Route path='/explore' element={<Explore />}/>
          <Route path='/login' element={<Login />}/>
          <Route path='/signup' element={<Signup />}/>
          <Route path='/readpage' element={<Readpage />}/>
          <Route path='/readnow' element={<Readnow />}/>
        </Route>
      </Routes>
      <Page1 />
      <Page2 />
      <Page3 />
      <Page4 />
      <Page5 />
      <Page6 />
      <Page7 />
      <Page8 />
    </div>
  )
}

export default App
