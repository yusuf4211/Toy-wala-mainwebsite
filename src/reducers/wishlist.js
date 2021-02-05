import {
   
    LOAD_WISHLIST,
  } from '../constants/types';
  
  export function WISHLIST(state = [], action) {
    switch (action.type) {
      case LOAD_WISHLIST:
        return action.wishlists;
      default:
        return state;
    }
  }
 
  
  
  