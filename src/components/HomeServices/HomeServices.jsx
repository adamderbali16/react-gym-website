import React from 'react'
import './HomeServices.css'
import gym from '../../assets/images/gym.png'
import muscle from '../../assets/images/muscle.png'
import report from '../../assets/images/report.png'
import boxing from '../../assets/images/boxing-glove.png'
const HomeServices = () => {
  return (
     <div className='homeservices-container container'>
      <div className='homeservices-left'>
        <div className='homeservices-left-container'>
            <div className='tag'><h1>gymfitness</h1></div>
        </div>
        
      </div>
      <div className='homeservices-right'>
        <div className='homeservices-right-header'>
            <p>our best features</p>
            <h2>WHY CHOSE US?</h2>
        </div>
        
        <div className='featurs-container'>
          <div className='featur'>
            <img src={muscle}/>
            <h3>PROGRESSION</h3>
            <p>We track your growth step by step, ensuring you constantly challenge yourself and move closer to your goals.</p>
          </div>
          <div className='featur'> 
            <img src={gym}/>
            <h3>WORKOUT</h3>
            <p>From strength training to cardio, our tailored workout plans keep you motivated and engaged every session.</p>
          </div>
          <div className='featur'>
            <img src={report}/>
            <h3>NUTRITION</h3>
            <p>We guide you with practical nutrition tips and meal plans that fuel your performance and recovery.</p>
          </div>
          <div className='featur'>
            <img src={boxing}/>
            <h3>SELF DEFENCE</h3>
            <p>Learn practical skills to protect yourself while improving your confidence, coordination, and fitness.</p>
          </div>
          <div className='featurs-container-bottom'>
            <button className='homeservices-btn'>Explore Our Classes</button>
          </div>
          
        </div>
      </div>
      
    </div>
  )
}

export default HomeServices
