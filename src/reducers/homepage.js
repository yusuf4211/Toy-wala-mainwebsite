import {
  NAVBARDATA,HOMESECTIONDATA,CATEGORYSLUG,SUBCATEGORYSLUG,BRANDSLUG,EMAIL,SUBCATDATA,HOMESECTIONADATA,HOMESECTIONBDATA
} from '../constants/types';


export function NAVDATA(state = [], action) {
  switch (action.type) {
    case NAVBARDATA:
      return action.navbardata;
    default:
      return state;
  }
}
export function HOMEADATA(state = [], action) {
  switch (action.type) {
    case HOMESECTIONADATA:
      return action.homedata;
    default:
      return state;
  }
}
export function HOMEBDATA(state = [], action) {
  switch (action.type) {
    case HOMESECTIONBDATA:
      return action.homedata;
    default:
      return state;
  }
}
export function SUBCATEGORYDATAS(state = [], action) {
  switch (action.type) {
    case SUBCATDATA:
      return action.subcat;
    default:
      return state;
  }
}
export function MAILS(state = [], action) {
  switch (action.type) {
    case EMAIL:
      return action.email;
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

export function CATSLUG(state = null, action) {
  switch (action.type) {
    case CATEGORYSLUG:
      return action.catslug;
    default:
      return state;
  }
}
export function BRASLUG(state = null, action) {
  switch (action.type) {
    case BRANDSLUG:
      return action.braslug;
    default:
      return state;
  }
}

export function SUBCATSLUG(state = null, action) {
  switch (action.type) {
    case SUBCATEGORYSLUG:
      return action.subcatslug;
    default:
      return state;
  }
}