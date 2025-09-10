import React, { useEffect, useState } from "react"
import "./Menu.css"
import IntroSection from "../../components/introSection/IntroSection"
import FilterBtn from "../../components/filterBtn/FilterBtn"
import MenuList from "../../components/menuList/MenuList"
import hungryData, { type MenuItem } from "../../data/MenuData"

export default function Menu() {
  const [listedMenu, setListedMenu] = useState<MenuItem[]>(hungryData)
  const [filterMenu, setFilterMenu] = useState<string>("pizza")

  // const filteredMenu = () => {
  //   setFilterMenu()
  // }

  useEffect(() => {
    const filterCategory: MenuItem[] = hungryData.filter((menu) => menu.category)
    setListedMenu(filterCategory)
  }, [listedMenu])

  return (
    <>
      <section className="section_menu_intro">
        <IntroSection />
      </section>
      <section className="section_filter_menu">
        <FilterBtn text="Pizza" onClick={setListedMenu} />
        <FilterBtn text="Pasta" />
        <FilterBtn text="Dessert" />
        <FilterBtn text="Drinks" />
      </section>
      <section className="section_menu">
        <MenuList listedMenu={listedMenu} setListedMenu={setListedMenu} />
      </section>
    </>
  )
}
