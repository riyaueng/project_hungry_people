import { Link } from "react-router"
import "./LinkBtn.css"

interface LinkBtnProps {
  to: string
  text: string
}

export default function LinkBtn(props: LinkBtnProps) {
  return (
    <>
      <Link to={props.to}>{props.text}</Link>
    </>
  )
}
