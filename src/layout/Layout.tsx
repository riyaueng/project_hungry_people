import React from "react"
import "./Layout.css"
import { Outlet } from "react-router"
import Header from "../components/header/Header"
import Footer from "../components/footer/Footer"

export default function Layout() {
  return (
    <>
      <Header />
      <main id="to_main">
        <Outlet />
      </main>
      <Footer />
    </>
  )
}
