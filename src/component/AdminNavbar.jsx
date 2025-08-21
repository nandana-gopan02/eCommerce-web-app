import React from 'react'
import {Link, useNavigate } from 'react-router-dom'

const AdminNavbar = () => {
    const navigate=useNavigate()

    const handleLogout=()=>{
        localStorage.removeItem('loggedInUser')
        navigate('/')
    }

  return (
     <div className='nav-bar'>
    <h4 className='nav-head'>K'ZERO</h4>

    <nav className='nav-nav'>
        <Link to="/admin">Home</Link>
        <Link to="/admin/product">Product</Link>
        <Link to="/admin/category">Category</Link>
        <Link to ="/admin/offer">Offer</Link>

        <button onClick={handleLogout}>Logout</button>
    </nav>
    </div>
  )
}

export default AdminNavbar
