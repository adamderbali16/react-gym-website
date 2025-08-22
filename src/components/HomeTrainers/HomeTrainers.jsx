import React from 'react'
import './HomeTrainers.css'
import triner from "../../assets/images/fitnesMan.png"
import brush from "../../assets/images/brush.png"
import { FaInstagram } from "react-icons/fa6";
import { FaFacebookF } from "react-icons/fa6";
import { MdEmail } from "react-icons/md";

const HomeTrainers = () => {
  return (
    <div className='HomeTrainers'>
        <div className="container HomeTrainers-container">
           <div className='HomeTrainers-header'>
                <div className='HomeTrainers-top-para'>
                    <p>Gym trainers</p>
                    <img src={brush} />
                </div>
                
                <h2>
                    Team of Experts Coaches
                </h2>
                <p>expert team help you to reach any gol</p>
            </div> 
            <div className='HomeTrainers-boxs-contianer'>
                <div className="HomeTrainers-box">
                    <img src={triner} />
                    <div className='trainer-info'>
                        <h2>
                            trainer name
                        </h2>
                        <p>speciality</p>
                        <div className='trainer-social-links'>
                            <FaInstagram className='icon' />
                            <FaFacebookF className='icon' />
                            <MdEmail className='icon' />
                        </div>
                    </div>
                </div>
                <div className="HomeTrainers-box">
                    <img src={triner} />
                    <div className='trainer-info'><h2>
                            trainer name
                        </h2>
                        <p>speciality</p>
                        <div className='trainer-social-links'>
                            <FaInstagram className='icon' />
                            <FaFacebookF className='icon' />
                            <MdEmail className='icon' />
                        </div>
                    </div>
                    
                </div>
                <div className="HomeTrainers-box">
                    <img src={triner} />
                    <div className='trainer-info'><h2>
                            trainer name
                        </h2>
                        <p>speciality</p>
                        <div className='trainer-social-links'>
                            <FaInstagram className='icon' />
                            <FaFacebookF className='icon' />
                            <MdEmail className='icon' />
                        </div>
                    </div>
                </div>
            </div>
        </div>
        
      
    </div>
  )
}

export default HomeTrainers
