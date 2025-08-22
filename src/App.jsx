import React from 'react'
import NavBar from './components/NavBar/NavBar'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Home from './pages/HomePage/Home'
import Footer from './components/Footer/Footer'
import SchedulePage from './pages/SchedulePage/SchedulePage'
import AboutUsPage from './pages/AboutUsPage/AboutUsPage'
import ContactPage from './pages/ContactPage/ContactPage'
import GalleryPage from './pages/GalleryPage/GalleryPage'

const App = () => {
  return (
    <div>
      
      <BrowserRouter>
      <NavBar/>
        <Routes>
          <Route path='/react-gym-website' element={<Home/>}></Route>
          <Route path='/Schedule' element={<SchedulePage/>}></Route>
          <Route path='/About' element={<AboutUsPage/>}></Route>
          <Route path='/Contact' element={<ContactPage/>}></Route>
          <Route path='/Gallery' element={<GalleryPage/>}></Route>
        </Routes>
      </BrowserRouter>
      <Footer/>
    </div>
  )
}

export default App
