import React from 'react'
import './Footer.css'
import { FaInstagram } from "react-icons/fa6";
import { FaFacebookF } from "react-icons/fa6";
import { MdEmail } from "react-icons/md";
import {motion} from 'framer-motion'
const Footer = () => {
  return (
    <footer>
        <div class="container">
            <div class="footer-content">
                <div class="footer-column">
                    <div className='footer-logo'>
                        <motion.span 
                        className="logo"
                        animate={{ rotate: [0, 15, 0] }}
                        transition={{ repeat: Infinity, duration: 2 }}
                    >
                    FIT
                    </motion.span>
                    <h1 className="logo">
                        Zone
                        </h1>
                    </div>
                    <div class="footer-about">
                        <p>Transform your life with our state-of-the-art facilities, expert trainers, and supportive community.</p>
                        <div class="footer-social">
                            <FaInstagram className='icon' />
                            <FaFacebookF className='icon' />
                            <MdEmail className='icon' />
                        </div>
                    </div>
                </div>
                <div class="footer-column">
                    <h3>Quick Links</h3>
                    <ul class="footer-links">
                        <li><a href="#home">Home</a></li>
                        <li><a href="#about">About Us</a></li>
                        <li><a href="#pricing">Membership</a></li>
                        <li><a href="#contact">Contact</a></li>
                        <li><a href="#">Blog</a></li>
                    </ul>
                </div>
                <div class="footer-column">
                    <h3>Our Services</h3>
                    <ul class="footer-links">
                        <li><a href="#">Personal Training</a></li>
                        <li><a href="#">Group Classes</a></li>
                        <li><a href="#">Nutrition Planning</a></li>
                        <li><a href="#">Yoga & Meditation</a></li>
                        <li><a href="#">Corporate Wellness</a></li>
                    </ul>
                </div>
                <div class="footer-column">
                    <h3>Opening Hours</h3>
                    <ul class="footer-links">
                        <li>Monday - Friday: 5am - 11pm</li>
                        <li>Saturday: 7am - 10pm</li>
                        <li>Sunday: 8am - 8pm</li>
                        <li>Holidays: 8am - 4pm</li>
                    </ul>
                </div>
            </div>
            <div class="copyright">
                <p>&copy; 2025 FitZone Gym. All rights reserved.</p>
            </div>
        </div>
    </footer>
  )
}

export default Footer
