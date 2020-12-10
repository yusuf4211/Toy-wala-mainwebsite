import { combineReducers } from 'redux';
import {isError, isLoading, errorMessage } from './utils';
import { loginSuccess, authenticated,sessionExpiry } from './login';
import {NAVDATA,HOMEDATA} from './homepage'
import { registerSuccess } from './register';
import{PRODUCTLIST,VARIANTS} from './product'

export default combineReducers({
  isError,
  isLoading,
  errorMessage,
  NAVDATA,
  HOMEDATA,
  VARIANTS,
  PRODUCTLIST,

  sessionExpiry,

  loginSuccess,

  authenticated,
  registerSuccess,

});

