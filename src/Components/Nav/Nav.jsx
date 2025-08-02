import React from 'react'
import { NavLink } from 'react-router-dom'
import { Link } from 'react-router-dom'

export default function Nav() {
  return (
    <>
      <nav className="bg-second-color text-white py-10">
        <div className="container flex flex-col md:flex-row md:justify-between md:items-center gap-4">
          <Link className="font-bold uppercase text-4xl w-1/3" to={""}>Start Framework</Link>

          <div className='w-2/3'>
            <ul className="text-white uppercase font-bold flex flex-col md:flex-row justify-end gap-4">
              <li className="me-10">
                <NavLink className={({ isActive }) =>
                  `${isActive ? "active" : ""}`} to={"about"}>About</NavLink>
              </li>
              <li className="me-10">
                <NavLink className={({ isActive }) =>
                  `${isActive ? "active" : ""}`} to={"portfolio"}>Portfolio</NavLink>
              </li>
              <li className="me-10">
                <NavLink className={({ isActive }) =>
                  `${isActive ? "active" : ""}`} to={"contact"}>Contact</NavLink>
              </li>
            </ul>
          </div>
        </div>
      </nav>
    </>
  )
}
