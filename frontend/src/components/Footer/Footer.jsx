import React from 'react'
import './Footer.css'
import logoo from '../../assets/logoo.png'
import user_icon from '../../assets/user_icon.svg'
const Footer = () => {
  return (
    <div className='footer'>
        <div className="footer-top">
            <div className="footer-top-left">
                <img src={logoo} alt="" />
                <p>I am a frontend Developer from , india with 1 year of experience </p>
            </div>
            <div className="footer-top-right">
                <div className="footer-emai-input">
                    <img src={user_icon} alt="" />
                    <input type="email" placeholder='Enter your email'/>
                    
                </div>
                <div className="footer-subscribe">
                    Subscribe
                </div>
            </div>
        </div>
        <hr />
          <div className="footer-bottom">
            <p className="footer-bottom-left">© 2025 MyPortfolio. All Rights Reserved.</p>
            <div className="footer-bottom-right">
                <p>Term of Services</p>
                <p>Privacy Policy</p>
                <p>Connect with me</p>
            </div>
          </div>
    </div>
  )
}

export default Footer
