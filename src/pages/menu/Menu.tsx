import React, { useState } from "react"
import "./Menu.css"
import FilterBtn from "../../components/filterBtn/FilterBtn"
import MenuList from "../../components/menuList/MenuList"
import hungryData, { type MenuItem } from "../../data/MenuData"
import IntroText from "../../components/introText/IntroText"

export default function Menu() {
  const [listedMenu, setListedMenu] = useState<MenuItem[]>(hungryData)

  // * -------- Filtern nach Kategorien ------------

  const filterPizza: MenuItem[] = hungryData.filter((menu) => {
    return menu.category === "pizza"
  })

  const filterPasta: MenuItem[] = hungryData.filter((menu) => {
    return menu.category === "pasta"
  })

  const filterDessert: MenuItem[] = hungryData.filter((menu) => {
    return menu.category === "dessert"
  })

  const filterDrinks: MenuItem[] = hungryData.filter((menu) => {
    return menu.category === "getränke"
  })

  const menuPizza = () => {
    setListedMenu(() => filterPizza)
  }

  const menuPasta = () => {
    setListedMenu(() => filterPasta)
  }

  const menuDessert = () => {
    setListedMenu(() => filterDessert)
  }

  const menuDrinks = () => {
    setListedMenu(() => filterDrinks)
  }

  return (
    <>
      <section className="section_menu_intro">
        <IntroText />
      </section>
      <section className="section_filter_menu">
        <FilterBtn text="Pizza" onClick={menuPizza} />
        <FilterBtn text="Pasta" onClick={menuPasta} />
        <FilterBtn text="Dessert" onClick={menuDessert} />
        <FilterBtn text="Drinks" onClick={menuDrinks} />
      </section>
      <section className="section_menu">
        <MenuList listedMenu={listedMenu} setListedMenu={setListedMenu} />
      </section>
    </>
  )
}
