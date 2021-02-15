import { combineReducers } from 'redux';
import {isError, isLoading, errorMessage } from './utils';
import { loginSuccess, authenticated,sessionExpiry,Mobile,loginstate,verifystate } from './login';
import {NAVDATA,HOMEDATA,CATSLUG,SUBCATSLUG,BRASLUG,MAILS} from './homepage'
import { registerSuccess } from './register';
import{PRODUCTLIST,PRODUCTBYSLUG,SUBCATEGORY,BRAND,GLOBALTITLE,SLUG,LAT,LONG,VAL,PRODUCTSIMILAR,BLOCKBUSTER,MOSTSOLD,MOSTVIEWED,REVIEWS,LASTVIEWED} from './product'
import{WISHLIST} from './wishlist'
import{CARTITEMS,CARTDETAIL,SLUGBUYNOW,QUANTITYBUYNOW,ORDERID,WALLET} from './cart'
import{LOADADDRESS,LOADADDRESSBYID,ADDRESSID,LOADPROFILE,LOADWALLET,ACTIVEACCOUNT} from './address'

export default combineReducers({
  LOADWALLET,
  verifystate,
  LOADPROFILE,
  LASTVIEWED,
  REVIEWS,
  WALLET,
  MOSTVIEWED,
  BLOCKBUSTER,
  MOSTSOLD,
  ACTIVEACCOUNT,
  ORDERID,
  isError,
  isLoading,
  errorMessage,
  LOADADDRESS,
  QUANTITYBUYNOW,
  SLUGBUYNOW,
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

  loginSuccess,

  authenticated,
  registerSuccess,

});

