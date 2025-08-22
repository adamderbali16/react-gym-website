import React from 'react'
import './GalleryPage.css'
import pic from '../../assets/images/background.jpg'
const GalleryPage = () => {
  return (
    <div>
      <div className='header'>
            <h1>Gallery</h1>
        </div>
        <div className='container gallery-container'>
            <img src={pic}/>
            <img src={pic}/>
            <img src={pic}/>
            <img src={pic}/>
            <img src={pic}/>
            <img src={pic}/>
            <img src={pic}/>
            <img src={pic}/>
        </div>
    </div>
  )
}

export default GalleryPage
