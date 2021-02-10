import {
   
   
    LOAD_ADDRESS,
    LOAD_ADDRESS_BY_ID,
    ADDRESS_ID
  } from '../constants/types';
  
  export function LOADADDRESS(state = [], action) {
    switch (action.type) {
      case LOAD_ADDRESS:
        return action.address;
      default:
        return state;
    }
  }
 
  export function LOADADDRESSBYID(state = null, action) {
    switch (action.type) {
      case LOAD_ADDRESS_BY_ID:
        return action.loadaddressbyid;
      default:
        return state;
    }
  }
  
  export function ADDRESSID(state = [], action) {
    switch (action.type) {
      case ADDRESS_ID:
        return action.idaddress;
      default:
        return state;
    }
  }