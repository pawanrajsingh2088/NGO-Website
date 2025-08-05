import React from 'react'
import './Navbar.css'
import logo from "../../assets/logo.png"
import { Link } from 'react-router-dom'

export default function Navbar() {
  return (
    <>
        <div className='part'>
            <div className="part1">
                <Link to="/">
                    <img src={logo} alt="" />
                </Link>
            </div>
            <div className="part2">
                <Link to="/climate">
                <a>
                    Climate Emergencies
                </a>
                </Link>
                <Link to="/initiatives">
                 <a>
                   Initiatives
                </a>
                </Link>
                <Link to="/impact">
                <a>
                    Impact
                </a>
                </Link>
                <Link to="/getinvolved">
                <a>
                    Get Involved
                </a>
                </Link>
                <Link to="/updates">
                <a>
                    Updates
                </a>
                </Link>
                <Link to="/about">
                <a>
                    About Us
                </a>
                </Link>
            </div>
            <div className="part3">
                <a>
                <Link to="/donate">
                    Donate
                </Link>
                </a>
            </div>
        </div>
    </>
  )
}
