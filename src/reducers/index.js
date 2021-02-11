import { combineReducers } from 'redux';
import {isError, isLoading, errorMessage } from './utils';
import { loginSuccess, authenticated,sessionExpiry,Mobile,loginstate } from './login';
import {NAVDATA,HOMEDATA,CATSLUG,SUBCATSLUG,BRASLUG,MAILS} from './homepage'
import { registerSuccess } from './register';
import{PRODUCTLIST,PRODUCTBYSLUG,SUBCATEGORY,BRAND,GLOBALTITLE,SLUG,LAT,LONG,VAL,PRODUCTSIMILAR} from './product'
import{WISHLIST} from './wishlist'
import{CARTITEMS,CARTDETAIL} from './cart'
import{LOADADDRESS,LOADADDRESSBYID,ADDRESSID, LOADPROFILE} from './address'

export default combineReducers({
  isError,
  isLoading,
  errorMessage,
  LOADADDRESS,
  LOADADDRESSBYID,
  ADDRESSID,
  loginstate,
  CARTDETAIL,
  MAILS,
  CARTITEMS,
  Mobile,
  NAVDATA,
  WISHLIST,
  HOMEDATA,
  PRODUCTSIMILAR,
  LAT,
  LONG,
  VAL,
  BRAND,
  BRASLUG,
  SLUG,
  GLOBALTITLE,
  SUBCATEGORY,
  CATSLUG,
  PRODUCTBYSLUG,
  PRODUCTLIST,
  SUBCATSLUG,
  sessionExpiry,

  LOADPROFILE,
  
  loginSuccess,
  authenticated,
  registerSuccess,
});

