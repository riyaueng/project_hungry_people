import "./Header.css"
import NavBar from "../navBar/NavBar"
import LinkBtn from "../linkBtn/LinkBtn"
import SocialBtn from "../socialBtn/SocialBtn"

export default function Header() {
  return (
    <>
      <header>
        <div className="wrapper_bg"></div>

        <div className="color_overlay"></div>

        <section className="section_hero">
          <NavBar />
          <div className="wrapper_opening_time">
            <p>Mon - Fri: 8PM - 10PM, Sat - Sun: 8PM - 3AM</p>
          </div>

          <div className="wrapper_hero">
            <p>Restaurant</p>
            <h1>Hungry People</h1>
            <div className="wrapper_linktbtns">
              <LinkBtn to="/booking" text="Book Table" />
              <LinkBtn to="/menu" text="Explore" />
            </div>
            <a href="#to_main">
              <img src="../../../public/img/icon_arrow_down.svg" alt="Pfeil nach unten Scrollen" />
            </a>
          </div>

          <div className="wrapper_socials">
            <SocialBtn
              to="https://www.facebook.com/?locale=de_DE"
              src="../../../public/img/icon_facebook.svg"
              altText="Facebook Icon"
            />
            <SocialBtn to="https://x.com/" src="../../../public/img/icon_twitter.svg" altText="Twitter Icon" />
            <SocialBtn
              to="https://www.instagram.com/"
              src="../../../public/img/icon_instagram.svg"
              altText="Instagram Icon"
            />
          </div>
        </section>
      </header>
    </>
  )
}
