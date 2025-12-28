import React from 'react'
import './Hero.css'
import Naushad_img from '../../assets/Naushad_img.png'
import AnchorLink from 'react-anchor-link-smooth-scroll'
const Hero = () => {
  return (
    <div id="home" className='hero'>
      <img src={Naushad_img}alt="" />
      <h1><span>I'm Naushad, </span>fronted developer.</h1>
      <p>I am A fronted developer from moradabad, india with  6 month experience in comapany like microsoft . </p>
      <div className="hero-action">
        <div className="hero-connect"><AnchorLink className='anchor-link ' offset={50} href='#contact'>Connect with me</AnchorLink>
            <div className="hero-resume">
              
              <a
               href="/Naushad_Resume.pdf"
              target="_blank"
              rel='noopener noreferrer'
              style={{
                textDecoration:"none",color: "inherit"
              }}>
                My Resume
                </a>
              </div>
        </div>
      </div>
    </div>
  )
}

export default Hero
