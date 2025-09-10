import React from "react"
import "./SocialBtn.css"

interface SocialBtnProps {
  to: string
  src: string
  altText: string
}

export default function SocialBtn(props: SocialBtnProps) {
  return (
    <>
      <div>
        <a href={props.to} target="_blank">
          <img src={props.src} alt={props.altText} />
        </a>
      </div>
    </>
  )
}
