import {
   
   
    LOAD_ADDRESS,
    LOAD_ADDRESS_BY_ID,
    ADDRESS_ID,
    LOAD_PROFILE,
    LOAD_WALLET,
    ACTIVE_ACCOUNT

  } from '../constants/types';
  
  export function LOADADDRESS(state = [], action) {
    switch (action.type) {
      case LOAD_ADDRESS:
        return action.address;
      default:
        return state;
    }
  }
  export function ACTIVEACCOUNT(state = null, action) {
    switch (action.type) {
      case ACTIVE_ACCOUNT:
        return action.active;
      default:
        return state;
    }
  }
  export function LOADPROFILE(state = [], action) {
    switch (action.type) {
      case LOAD_PROFILE:
        return action.profile;
      default:
        return state;
    }
  }
  export function LOADWALLET(state = [], action) {
    switch (action.type) {
      case LOAD_WALLET:
        return action.wallet;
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