import React from "react"
import "./NavBar.css"
import { NavLink } from "react-router"

export default function NavBar() {
  return (
    <>
      <div className="wrapper_navbar">
        <div className="div_nav_text">
          <NavLink to="/">Home</NavLink>
          <NavLink to="/team">Team</NavLink>
        </div>
        <div>
          <img src="../../../public/img/icon_wheel.svg" />
        </div>
        <div className="div_nav_text">
          <NavLink to="/menu">Menu</NavLink>
          <NavLink to="/booking">Booking</NavLink>
        </div>
      </div>
    </>
  )
}
