import React, { useCallback } from 'react'
import { Categories, LoadingBLock, PizzaBlock, SortPopUp } from '../components';
import { connect, useDispatch, useSelector } from 'react-redux';
import { setCategory, setSortBy } from '../redux/actions/filters';
import { fetchPizzas } from '../redux/actions/pizzas';
import { useEffect, useState } from 'react';
import { addPizzaToCart } from '../redux/actions/cart';

function Home({ pizzas }) {

    const dispatch = useDispatch()
    const items = useSelector(({ pizzas }) => pizzas.items)
      const cartItems = useSelector(({ cart }) => cart.items)
    const isLoaded = useSelector(({ pizzas }) => pizzas.isLoading)
   const {sortBy,category} = useSelector(({ filters }) => filters)

    const categoryNames = ["Мясные", "Вегетарианская", "Гриль", "Острые", "Закрытые"]
    const sortIems = [
  { name: 'популярности', type: 'popular', order: 'desc' },
  { name: 'цене', type: 'price', order: 'desc' },
  { name: 'алфавит', type: 'name', order: 'asc' },
];

    useEffect(() => {
        dispatch(fetchPizzas(category,sortBy))

    }, [sortBy,category])


    const onSelectCategory = useCallback((index) => {
        dispatch(setCategory(index))
   
    }, [])

const onSelectSortType = React.useCallback((type) => {
    dispatch(setSortBy(type));
  }, []);

  const addPizza=obj=>{
dispatch(addPizzaToCart(obj))
  }
    return (
        <div className="container">
            <div className="content__top">
                <Categories activeCategory={category} items={categoryNames} onClickCategory={onSelectCategory} />
                <SortPopUp activeSortType={sortBy.type} onClickSortType={onSelectSortType} items={sortIems} />
            </div>
            <h2 className="content__title">Все пиццы</h2>
            <div className="content__items">
                {  isLoaded? 
                items.map((obj, index) => (
                  <PizzaBlock key={obj.id} {...obj}  isLoading ={true} onClickAddPizza={ addPizza} addedCount={cartItems[obj.id]&&cartItems[obj.id].length}/>)
                  ) :  
                  Array(10).fill(<LoadingBLock/>)}
                 
            </div>
        </div>
    )
}

export default Home