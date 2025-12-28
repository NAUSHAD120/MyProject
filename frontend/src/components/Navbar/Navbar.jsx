import React from 'react'
import './Navbar.css'
import  logo from'../../assets/logo.svg'
import AnchorLink from 'react-anchor-link-smooth-scroll'
import menu_open from '../../assets/menu_open.svg'
import menu_close from '../../assets/menu_close.svg'
import { useState } from 'react'
const Navbar = () => {
  const [menu, setMenu] = useState("home");
  const [open, setOpen] = useState(false); // MOBILE MENU STATE

  return (
    <div className='navbar'>
      <img src={logo} alt="logo" className="logo" />

      {/* Mobile menu open icon */}
      <img
        src={menu_open}
        alt="open menu"
        className='nav-mob-open'
        onClick={() => setOpen(true)}
      />

      <ul className={open ? "nav-menu nav-active" : "nav-menu"}>
        {/* Mobile close icon */}
        <img
          src={menu_close}
          alt="close menu"
          className='nav-mob-close'
          onClick={() => setOpen(false)}
        />

        <li className={menu === "home" ? "active" : ""}>
          <AnchorLink className='anchor-link' href='#home'>
            <p onClick={() => { setMenu("home"); setOpen(false); }}>Home</p>
          </AnchorLink>
        </li>

        <li className={menu === "about" ? "active" : ""}>
          <AnchorLink className='anchor-link' offset={50} href='#about'>
            <p onClick={() => { setMenu("about"); setOpen(false); }}>About Me</p>
          </AnchorLink>
        </li>

        <li className={menu === "services" ? "active" : ""}>
          <AnchorLink className='anchor-link' offset={50} href='#services'>
            <p onClick={() => { setMenu("services"); setOpen(false); }}>Services</p>
          </AnchorLink>
        </li>

        <li className={menu === "work" ? "active" : ""}>
          <AnchorLink className='anchor-link' offset={50} href='#work'>
            <p onClick={() => { setMenu("work"); setOpen(false); }}>Portfolio</p>
          </AnchorLink>
        </li>

        <li className={menu === "contact" ? "active" : ""}>
          <AnchorLink className='anchor-link' offset={50} href='#contact'>
            <p onClick={() => { setMenu("contact"); setOpen(false); }}>Contact</p>
          </AnchorLink>
        </li>
      </ul>

      <div className="nav-connect">
        <AnchorLink className='anchor-link' offset={50} href='#contact'>
          Connect With Me
        </AnchorLink>
      </div>
    </div>
  );
};

export default Navbar
