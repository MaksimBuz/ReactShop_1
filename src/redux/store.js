import {  applyMiddleware, compose, configureStore } from '@reduxjs/toolkit'
import pizzasReducer from './reducers/pizzas'
import filtersReducer from './reducers/filters'
import { thunk } from 'redux-thunk';
import cartReducer from './reducers/cart';


const composeEnhancers = window.__REDUX_DEVTOOLS_EXTENSION_COMPOSE__ || compose;


const store = configureStore({
  reducer:{
    pizzas:pizzasReducer, 
    filters:filtersReducer,
    cart: cartReducer
}
}, composeEnhancers(applyMiddleware(thunk)))


export  {store}
