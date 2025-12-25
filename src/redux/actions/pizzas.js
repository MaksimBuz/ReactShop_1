import axios from 'axios';

export const setPizzas=(items)=>({
    type: 'SET_PIZZAS',
    payload: items ,
    isLoading: true
})

export const fetchPizzas=(category,sortBy)=>(dispatch)=>{
    dispatch(setLoaing(false))
 axios.get(`http://localhost:3001/pizzas?category=${category}&_sort=${sortBy.type}`).then(({ data }) => dispatch(setPizzas(data)))
 console.log(`http://localhost:3001/pizzas?category=${category}&_sort=${sortBy.type}`)
}

export const setLoaing=(payload)=>({
    type: 'SET_LOADING',
    payload
})

export default setPizzas;