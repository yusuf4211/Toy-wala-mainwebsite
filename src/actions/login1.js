import {
    LOGIN_SUCCESS,SESSIONEXPIRED
  } from '../constants/types';
  
  
  import { isLoading, isError, errorMessage } from './utils';
  
  
  // import * as Api from '../api';
  
  
  export function loginSuccess(user) {
    return {
      type: LOGIN_SUCCESS,
      loginSuccess: user,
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
      dispatch(authenticated(false));
      dispatch(isError(false));
      dispatch(errorMessage(null));
    
    };
  }
  