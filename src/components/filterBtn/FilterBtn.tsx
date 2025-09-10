import React from "react"

interface FilterBtnProps {
  text: string
  onClick?: undefined
}

export default function FilterBtn(props: FilterBtnProps) {
  return (
    <>
      <button onClick={props.onClick}>{props.text}</button>
    </>
  )
}
