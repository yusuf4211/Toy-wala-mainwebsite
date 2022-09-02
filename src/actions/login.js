import {
  LOGIN_SUCCESS,SESSIONEXPIRED,SIGNUP_MOBILE,LOGIN_STATE,VERIFY_STATE
} from '../constants/types';


import { isLoading, isError, errorMessage } from './utils';


// import * as Api from '../api';

export function loginState(user) {
  return {
    type: LOGIN_STATE,
    loginSuccess: user,
  };
}
export function verifyState(user) {
  return {
    type: VERIFY_STATE,
    Verify: user,
  };
}
export function loginSuccess(user) {
  return {
    type: LOGIN_SUCCESS,
    loginSuccess: user,
  };
}
export function signupmobile(user) {
  return {
    type: SIGNUP_MOBILE,
    mobile: user,
  };
}
export function sessionexpire(user) {
  return {
    type: SESSIONEXPIRED,
    session: user,
  };
}

export function authenticated(bool) {
  return {
    type: 'AUTHENTICATED',
    authenticated: bool,
  };
}



export function loginUser(arg) {
  return async(dispatch) => {
    dispatch(isLoading(true));
    dispatch(isError(false));
    try {
      
      localStorage.setItem('access_token',arg);
      // dispatch(loginSuccess(user));
      dispatch(authenticated(true));
      dispatch(isError(false));
      dispatch(isLoading(false));
    } catch(e) {
      dispatch(isError(true));
      dispatch(errorMessage(e.message));
      dispatch(isLoading(false));
    }
  };
}


export function logoutUser() {
  localStorage.clear();
  return (dispatch) => {
    dispatch(loginSuccess({}));
    dispatch(verifyState(false));

    dispatch(authenticated(false));
    dispatch(isError(false));
    dispatch(errorMessage(null));
  
  };
}
