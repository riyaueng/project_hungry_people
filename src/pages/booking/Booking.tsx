import { useState } from "react"
import "./Booking.css"
import ImageSquare from "../../components/imageSquare/ImageSquare"
import BookingForm from "../../components/BookingForm/BookingForm"
import ConfirmedBooking from "../../components/confirmedBooking/ConfirmedBooking"

export default function Booking() {
  const [confirmation, setConfirmation] = useState<boolean>(false)

  return (
    <>
      <section className="section_booking">
        <div className="wrapper_booking">
          {confirmation ? (
            <ConfirmedBooking />
          ) : (
            <BookingForm confirmation={confirmation} setConfirmation={setConfirmation} />
          )}

          <div className="box_image">
            <ImageSquare src="../../../public/img/bookin_clock.png" altText="Mechanisches Uhrwerk" />
          </div>
        </div>
        <div>
          <p>Mon - Fri: 8PM - 10PM, Sat - Sun: 8PM - 3AM, Phone: +40 729 131 637/+40 726 458 782</p>
        </div>
      </section>
    </>
  )
}
