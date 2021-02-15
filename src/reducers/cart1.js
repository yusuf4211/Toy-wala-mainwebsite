import {
   
    LOAD_CART,
    CART_DETAILS
  } from '../constants/types';
  
  export function CARTITEMS(state = [], action) {
    switch (action.type) {
      case LOAD_CART:
        return action.loadcart;
      default:
        return state;
    }
  }
  
  export function CARTDETAIL(state = null, action) {
    switch (action.type) {
      case CART_DETAILS:
        return action.cartdetail;
      default:
        return state;
    }
  }
  
  