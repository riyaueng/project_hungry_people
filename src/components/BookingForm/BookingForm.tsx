import React, { useRef, useState } from "react"
import IntroText from "../introText/IntroText"
import "./BookingForm.css"

interface IBookingTable {
  name: string
  phone: string
  person: string
  date: string
  time: string
}

interface BookingFormProps {
  confirmation: boolean
  setConfirmation: React.Dispatch<React.SetStateAction<boolean>>
}

export default function BookingForm({ setConfirmation }: BookingFormProps) {
  const [bookTable, setBookTable] = useState<IBookingTable>({
    name: "",
    phone: "",
    person: "",
    date: "",
    time: "",
  })

  const nameRef = useRef<HTMLInputElement>(null)
  const phoneRef = useRef<HTMLInputElement>(null)
  const personRef = useRef<HTMLSelectElement>(null)
  const dateRef = useRef<HTMLInputElement>(null)
  const timeRef = useRef<HTMLInputElement>(null)

  const handleBooking = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const name = nameRef.current?.value || ""
    const phone = phoneRef.current?.value || ""
    const person = personRef.current?.value || ""
    const date = dateRef.current?.value || ""
    const time = timeRef.current?.value || ""

    setBookTable({
      ...bookTable,
      name: name,
      phone: phone,
      person: person,
      date: date,
      time: time,
    })

    setConfirmation(true)
  }

  console.log(bookTable)
  return (
    <>
      <div className="box_booking">
        <IntroText />
        <form className="input_fields" onSubmit={handleBooking}>
          <input type="text" placeholder="Name" /> <input type="mail" placeholder="Email" required ref={nameRef} />
          <input type="tel" placeholder="Phone" required ref={phoneRef} />
          <select required ref={personRef}>
            <option value="Personen">Personen</option>
            <option value="1">1 Person</option>
            <option value="2">2 Personen</option>
            <option value="3">3 Personen</option>
            <option value="4">4 Personen</option>
            <option value="5">5 Personen</option>
            <option value="6">6 Personen</option>
            <option value="7">7 Personen</option>
            <option value="8">8 Personen</option>
            <option value="9">9 Personen</option>
            <option value="10">10 Personen</option>
            <option value="11">11 Personen</option>
            <option value="12">12 Personen</option>
            <option value="13">13 Personen</option>
            <option value="14">14 Personen</option>
            <option value="15">15 Personen</option>
            <option value="16">16 Personen</option>
          </select>
          <input type="date" placeholder="Date" required ref={dateRef} />
          <input type="time" placeholder="Time" required min="08:00" max="22:00" ref={timeRef} />
          <button type="submit" className="last_row">
            Book now
          </button>
        </form>
      </div>
    </>
  )
}
