import React from "react"
import "./ImageSquare.css"

interface ImageSquareProps {
  src: string
  altText: string
}

export default function ImageSquare(props: ImageSquareProps) {
  const teamPage = window.location.pathname === "/team"

  return (
    <>
      <div className="wrapper_square">
        <div className="wrapper_img">
          <img src={props.src} alt={props.altText} />
        </div>
        <div className={teamPage ? "yellow_square_left" : "yellow_square_right"}></div>
      </div>
    </>
  )
}
