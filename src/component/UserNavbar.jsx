import React from 'react'
import {Link, useNavigate } from 'react-router-dom'
import './Navbar.css'
const UserNavbar = () => {
    const navigate=useNavigate();

    const handleLogout=()=>{
        localStorage.removeItem('loggedInUser')
        navigate('/')
    };
  return (
     <div className='nav-bar'>
    <h4 className='nav-head'>K'ZERO</h4>

    <nav className='nav-nav'>
        <Link to="/user">Home</Link>
        <Link to="/user/cartpage">Cart Page</Link>
        <Link to="/user/view-auction">Wishlist Page</Link>

        <button onClick={handleLogout}>Logout</button>
    </nav>
    </div>
  )
}

export default UserNavbar
