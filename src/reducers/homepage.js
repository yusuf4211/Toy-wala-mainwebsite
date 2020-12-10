import {
    NAVBARDATA,HOMESECTIONDATA
  } from '../constants/types';
  
  
  export function NAVDATA(state = [], action) {
    switch (action.type) {
      case NAVBARDATA:
        return action.navbardata;
      default:
        return state;
    }
  }
  export function HOMEDATA(state = [], action) {
    switch (action.type) {
      case HOMESECTIONDATA:
        return action.homedata;
      default:
        return state;
    }
  }
  
  