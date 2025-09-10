import "./MenuList.css"
import MenuEntry from "../menuEntry/MenuEntry"
import { type MenuItem } from "../../data/MenuData"

interface MenuListProps {
  listedMenu: MenuItem[]
  setListedMenu: React.Dispatch<React.SetStateAction<MenuItem[]>>
}

export default function MenuList({ listedMenu }: MenuListProps) {
  return (
    <>
      {listedMenu.map((menu, index) => (
        <div key={index} className="div_menu_entry">
          <MenuEntry name={menu.name} price={menu.price} description={menu.description ? menu.description : ""} />
        </div>
      ))}
    </>
  )
}
