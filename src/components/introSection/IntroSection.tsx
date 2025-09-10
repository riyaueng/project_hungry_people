import React from "react"
import "./IntroSection.css"
import IntroText from "../introText/IntroText"
import ImageSquare from "../imageSquare/ImageSquare"

export default function IntroSection() {
  return (
    <>
      <div>
        <IntroText />
      </div>
      <div>
        <ImageSquare />
      </div>
    </>
  )
}
