import {
   
    LOAD_CART,
    CART_DETAILS,
    BUYNOWSLUG,
    BUYNOWQUANTITY,
    REORDER,
    WALLETCASH,
    BUY_NOW_CART,
    REORDER_CART,
    BUY_NOW_CART_ITEMS,
    REORDER_CART_ITEMS
  } from '../constants/types';
  
  export function CARTITEMS(state = [], action) {
    switch (action.type) {
      case LOAD_CART:
        return action.loadcart;
      default:
        return state;
    }
  }
  export function BUYNOWITEMS(state =null, action) {
    switch (action.type) {
      case BUY_NOW_CART:
        return action.loadcart;
      default:
        return state;
    }
  }
  export function BUYNOWDETAILS(state =[], action) {
    switch (action.type) {
      case BUY_NOW_CART_ITEMS:
        return action.loadcart;
      default:
        return state;
    }
  }
  export function REORDERDETAILS(state =[], action) {
    switch (action.type) {
      case REORDER_CART_ITEMS:
        return action.loadcart;
      default:
        return state;
    }
  }
  export function REORDERITEMS(state = null, action) {
    switch (action.type) {
      case REORDER_CART:
        return action.loadcart;
      default:
        return state;
    }
  }
  export function WALLET(state = false, action) {
    switch (action.type) {
      case WALLETCASH:
        return action.wallet;
      default:
        return state;
    }
  }
  export function ORDERID(state =null, action) {
    switch (action.type) {
      case REORDER:
        return action.reorder;
      default:
        return state;
    }
  }
  export function SLUGBUYNOW(state = null, action) {
    switch (action.type) {
      case BUYNOWSLUG:
        return action.slug;
      default:
        return state;
    }
  }
 
  export function QUANTITYBUYNOW(state = null, action) {
    switch (action.type) {
      case BUYNOWQUANTITY:
        return action.quantity;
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
  
  