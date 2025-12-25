import React, { useState } from 'react'

const Categories = ({ items, onClickCategory , activeCategory}) => {


    return (
        <div className="categories">
            <ul>
                <li className={activeCategory === null ? 'active' : ''} onClick={() => onClickCategory(null)} >Все</li>
                {items && items.map((item, index) => (
                    <li onClick={() => onClickCategory(index)} className={activeCategory === index ? 'active' : ''} key={`${item}_${index}`}>{item}</li>
                ))}
            </ul>
        </div>
    )
}

export default Categories