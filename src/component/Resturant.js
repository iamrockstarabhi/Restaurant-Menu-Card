import React, { useState } from 'react';
import "./Resturant.css";
import Menu from './MenuApi';
import MenuCard from './MenuCard';
import Navbar from './Navbar';

// If any new category is added in future it  will automatically be displayed in Navbar 
const uniqueList = [
    ...new Set(
        Menu.map((curEle) => {
            return curEle.category
        })
    ),
    "All",
];

const Resturant = () => {
    const [menuData, setMenuData] = useState(Menu);
    const [menuList, setMenuList] = useState(uniqueList);

    const filterItem = (category) => {
        if(category === "All") {
            setMenuData(Menu);
            return;
        }

        const updatedList = Menu.filter((curEle) => {
            return curEle.category === category;
        })

        setMenuData(updatedList);
    }

    return (
        <>
            <Navbar filterItem = {filterItem} menuList = {menuList}></Navbar>

            <MenuCard menuData = {menuData}></MenuCard>
        </>
    )
}

export default Resturant;
