import React from 'react'
import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <nav className="bg-gray-800 text-white px-6 py-4 flex justify-between items-center">
      <h2 className="text-xl font-semibold">Job Tracker</h2>
      <ul className="flex gap-6"> 
        <li><Link className="hover:text-blue-400" to="/">Dashboard</Link></li>
        <li><Link className="hover:text-blue-400" to="/Application">Application</Link></li>
        <li><Link className="hover:text-blue-400" to="/AddJob">Add Job</Link></li>
        <li><Link className="hover:text-blue-400" to="/Analytics">Analytics</Link></li>
      </ul>
    </nav>
  )
}

export default Navbar
