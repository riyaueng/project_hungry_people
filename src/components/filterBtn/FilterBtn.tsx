import React from "react"

interface FilterBtnProps {
  text: string
  onClick?: React.MouseEventHandler<HTMLButtonElement>
}

export default function FilterBtn(props: FilterBtnProps) {
  return (
    <>
      <button onClick={props.onClick}>{props.text}</button>
    </>
  )
}
