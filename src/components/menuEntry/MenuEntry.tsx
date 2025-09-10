import "./MenuEntry.css"

interface MenuEntryProps {
  category?: string
  name: string
  price: string
  description?: string
}

export default function MenuEntry(menu: MenuEntryProps) {
  return (
    <div className="div_menu_entry">
      <div className="wrapper_menu_head_price">
        <h3>{menu.name}</h3>
        <p>{menu.price}</p>
      </div>
      <p>{menu.description}</p>
    </div>
  )
}
