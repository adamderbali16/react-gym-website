import React from 'react'
import './HomeHero.css'
const HomeHero = () => {
  return (
    <div className='hero'>
       <div className="container">
            <div className='hero-left'>
                <p className='top-para'>Every Rep Brings You Closer</p>
                <h1>Push Your <br /> Limits with Us</h1>
                <p className='hero-para'>From beginner to advanced, we’re here to guide you every step of the way. At IronFit, you’ll find the tools, training, and support to push past limits and achieve the results you’ve always wanted. Your journey starts here — join us and make it count.</p>
                <button className='btn'>Join Now</button>
                <div className='hero-bottom'>
                    <div className="box">
                        <h2>12<span>+</span></h2>
                        <p>Years of Excelence</p>
                    </div>
                    <div className="box">
                        <h2>150<span>+</span></h2>
                        <p>Members</p>
                    </div>
                    <div className="box">
                        <h2>55<span>+</span></h2>
                        <p>Expert Trainers</p>
                    </div>
                </div>
            </div>
       </div>
        
    </div>
  )
}

export default HomeHero
