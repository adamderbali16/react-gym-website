import React from 'react'
import './AboutUsPage.css'
import pic from '../../assets/images/background.jpg'
const AboutUsPage = () => {
  return (
    <div>
        <div className='header'>
            <h1>About Us</h1>
        </div>
        
            
            <div className='container AboutUs-conainer'>
                <p className='AboutUs-conainer-top-p'>Discover our mission, values, and the facilities that make us unique</p>
                <div className='AboutUs-row'>
                    <div className="AboutUs-para">
                        <h2>Who We Are?</h2>
                        <p>At FITZONE, fitness is more than a workout — it’s a lifestyle. Our mission is to provide a welcoming space where everyone can train, grow, and achieve their goals. With expert coaches, modern equipment, and a supportive community, we’re here to help you get stronger, healthier, and more confident every day.
                        </p>
                    </div>
                    <div className="AboutUs-pic">
                        <img src={pic} />
                    </div>
                </div>
            
                <div className='AboutUs-row'>
                    <div className="AboutUs-pic">
                        <img src={pic} />
                    </div>
                    <div className="AboutUs-para">
                        <h2>Our Mission</h2>
                        <p>At FitLife, we believe fitness should be accessible to everyone, regardless of age, fitness level, or background. Our mission is to empower individuals to take control of their health through personalized fitness solutions.

                        With over 10,000 sq ft of premium training space, we offer the latest equipment, diverse classes, and expert trainers to guide you every step of the way.
                        </p>
                    </div>
                </div>
            
            </div>
        
      
    </div>
  )
}

export default AboutUsPage
