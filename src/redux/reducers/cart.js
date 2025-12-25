const initialState = {
    items: {},
    totalPrice: 0,
    totalCount: 0,
};


const cart = (state = initialState, action) => {
    switch (action.type) {
        case 'SET_TOTA:_PRICE':
            return {
                ...state,
                totalPrice: action.payload,
            };
        case 'SET_TOTA:_COUNT':
            return {
                ...state,
                totalCount: action.payload,
            };
        case 'ADD_PIZZA_CART': {
            const newItem = {
                ...state.items,
                [action.payload.id]: !state.items[action.payload.id] ? [action.payload] : [...state.items[action.payload.id], action.payload],
            }
            const allPizzas=[].concat.apply([],Object.values(newItem))
           const  totalPrice=allPizzas.reduce((sum, obj) => obj.price + sum, 0)
            return {
                ...state,
                items: newItem,
                totalCount:[].concat.apply([],Object.values(newItem)).length,
                totalPrice
            }
        }
        default:
            return state;
    }
};
export default cart;