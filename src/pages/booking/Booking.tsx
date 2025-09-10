import React from "react"
import "./Booking.css"
import IntroSection from "../../components/introSection/IntroSection"
import ImageSquare from "../../components/imageSquare/ImageSquare"

export default function Booking() {
  return (
    <>
      <section className="section_booking">
        <div>
          <IntroSection />
          <form></form>
        </div>

        <div>
          <ImageSquare />
        </div>
        <div>
          <p>Mon - Fri: 8PM - 10PM, Sat - Sun: 8PM - 3AM, Phone: +40 729 131 637/+40 726 458 782</p>
        </div>
      </section>
    </>
  )
}
