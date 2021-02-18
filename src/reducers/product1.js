import {
  PRODUCTLISTDATA,
  SUBCATEGORYLIST,
  BRANDLIST,
  SEARCHGLOBALTITLE,
  PRODUCTSLUG,
  PRODUCTDETAIL, LATITUDE,
  LONGITUDE,
  SIMILARPRODUCTS,
  VALUE,
  BLOCKBUSTERLIST,
  MOSTSOLDLIST,
  MOSTVIEWEDLIST,
  PRODUCTREVIEWS,
  LASTVIEWEDLIST
} from '../constants/types';

export function GLOBALTITLE(state = null, action) {
  switch (action.type) {
    case SEARCHGLOBALTITLE:
      return action.global;
    default:
      return state;
  }
}

export function BLOCKBUSTER(state = [], action) {
  switch (action.type) {
    case BLOCKBUSTERLIST:
      return action.product;
    default:
      return state;
  }
}
export function LASTVIEWED(state = [], action) {
  switch (action.type) {
    case LASTVIEWEDLIST:
      return action.product;
    default:
      return state;
  }
}
export function MOSTSOLD(state = [], action) {
  switch (action.type) {
    case MOSTSOLDLIST:
      return action.product;
    default:
      return state;
  }
}
export function MOSTVIEWED(state = [], action) {
  switch (action.type) {
    case MOSTVIEWEDLIST:
      return action.product;
    default:
      return state;
  }
}
export function LAT(state = null, action) {
  switch (action.type) {
    case LATITUDE:
      return action.lat;
    default:
      return state;
  }
}
export function LONG(state = null, action) {
  switch (action.type) {
    case LONGITUDE:
      return action.long;
    default:
      return state;
  }
}
export function VAL(state = null, action) {
  switch (action.type) {
    case VALUE:
      return action.val;
    default:
      return state;
  }
}
export function REVIEWS(state = [], action) {
  switch (action.type) {
    case PRODUCTREVIEWS:
      return action.review;
    default:
      return state;
  }
}
export function PRODUCTSIMILAR(state = [], action) {
  switch (action.type) {
    case SIMILARPRODUCTS:
      return action.product;
    default:
      return state;
  }
}
export function PRODUCTLIST(state = [], action) {
  switch (action.type) {
    case PRODUCTLISTDATA:
      return action.product;
    default:
      return state;
  }
}
export function SLUG(state = [], action) {
  switch (action.type) {
    case PRODUCTSLUG:
      return action.slug;
    default:
      return state;
  }
}
export function BRAND(state = [], action) {
  switch (action.type) {
    case BRANDLIST:
      return action.brand;
    default:
      return state;
  }
}
export function PRODUCTBYSLUG(state = null, action) {
  switch (action.type) {
    case PRODUCTDETAIL:
      return action.product;
    default:
      return state;
  }
}
export function SUBCATEGORY(state = [], action) {
  switch (action.type) {
    case SUBCATEGORYLIST:
      return action.subcategory;
    default:
      return state;
  }
}



