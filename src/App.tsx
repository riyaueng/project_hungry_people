import { createBrowserRouter, createRoutesFromElements, Route, RouterProvider } from "react-router"
import "./App.css"
import Home from "./pages/home/Home"
import Layout from "./layout/Layout"
import Team from "./pages/team/Team"
import Menu from "./pages/menu/Menu"
import Booking from "./pages/booking/Booking"

function App() {
  const router = createBrowserRouter(
    createRoutesFromElements(
      <>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="team" element={<Team />} />
          <Route path="menu" element={<Menu />} />
          <Route path="booking" element={<Booking />} />
        </Route>
      </>
    )
  )

  return (
    <>
      <RouterProvider router={router} />
    </>
  )
}

export default App
