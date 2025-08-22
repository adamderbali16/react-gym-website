import React, { useRef }  from 'react'
import './NavBar.css'
import {motion} from 'framer-motion'
import { GiHamburgerMenu } from "react-icons/gi";
import { MdClose } from "react-icons/md";
import {Link} from 'react-router-dom'
const NavBar = () => {
    
        const navRef = useRef();
        const showNavbar = () => {
            navRef.current.classList.toggle("active");
        }

  return (
    <nav>
        
            <div className='logo-contianer'>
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
            <GiHamburgerMenu className='menu-icon' onClick={showNavbar}/>
            <ul ref={navRef}>
                <div className='colse-menu-icon'>
                    <MdClose onClick={showNavbar} />
                </div>
                
                <Link to='/react-gym-website'><p>Home</p></Link>
                <Link to='/About'><p>About Us</p></Link>
                <Link to='/Gallery'><p>Gallery</p></Link>
                <Link to='/Schedule'><p>Schedule</p></Link> 
                <Link to='/Contact'><p>Contact</p></Link>
                <div className='inside-button'>
                    <button className='btn'>Join classes</button>
                </div>
            </ul>
            <div className='outside-button'>
              <button className='btn-navbar'>Join classes</button>
            </div>
        
    </nav>
  )
}

export default NavBar
