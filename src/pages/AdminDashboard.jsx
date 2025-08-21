import React from 'react'
import AdminNavbar from '../component/AdminNavbar'
import Home from '../component/Home'

const AdminDashboard = () => {
  return (
    <div>
      <AdminNavbar/>
      <h1>Welcome Admin</h1>
      <Home/>
    </div>
  )
}

export default AdminDashboard
