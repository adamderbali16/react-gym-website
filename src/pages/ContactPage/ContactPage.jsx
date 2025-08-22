import React from 'react'
import "./ContactPage.css"
import { FaLocationDot } from "react-icons/fa6";
import { IoIosMail } from "react-icons/io";
import { FaPhone } from "react-icons/fa6";


const ContactPage = () => {
  return (
    <div>
        <div className='header'>
            <h1>Contact Us</h1>
        </div>
        <div className='container contact-container'>
            <p className='contact-top-para'>Have questions? Reach out to our team anytime</p>
            <div className='contact-content'>
                <div className="contact-info">
                    <div className="contact-item">
                        <FaLocationDot className='contact-icon' />
                        <div className="contact-text">
                            <h2>
                                Our Location
                            </h2>
                            <p>
                                123 Fitness Street, Health District <br />
                                LOCATION, NY 10001
                            </p>
                        </div>
                    </div>
                    <div className="contact-item">
                        <FaPhone className='contact-icon' />
                        <div className="contact-text">
                            <h2>Phone Number</h2>
                            <p>+1 (555) 123-4567</p>
                        </div>
                    </div>
                    <div className="contact-item">
                        <IoIosMail className='contact-icon' />
                        <div className="contact-text">
                            <h2>Email Address</h2>
                            <p>xxxxxxx@gmail.com</p>
                        </div>
                    </div>
                    <div class="map">
                        <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d193595.15830869428!2d-74.11976397304603!3d40.69766374874431!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c24fa5d33f083b%3A0xc80b8f06e177fe62!2sNew%20York%2C%20NY%2C%20USA!5e0!3m2!1sen!2s!4v1629990000000!5m2!1sen!2s" allowfullscreen="" loading="lazy"></iframe>
                    </div>
                </div>
                <div className="contact-form">
                    <form>
                        <div class="form-group">
                            <label for="name">Full Name</label>
                            <input type="text" id="name" required/>
                            <div class="form-group">
                            <label for="email">Email Address</label>
                            <input type="email" id="email" required/>
                        </div>
                        <div class="form-group">
                            <label for="message">Your Message</label>
                            <textarea id="message" rows="5" required></textarea>
                        </div>
                        <button type="submit" class="btn">Send Message</button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    </div>
  )
}

export default ContactPage
