import {
  LOGIN_SUCCESS,SESSIONEXPIRED,SIGNUP_MOBILE,LOGIN_STATE,VERIFY_STATE
} from '../constants/types';

export function Mobile(state = null, action) {
  switch (action.type) {
    case SIGNUP_MOBILE:
      return action.mobile;
    default:
      return state;
  }
}
export function verifystate(state = false, action) {
  switch (action.type) {
    case VERIFY_STATE:
      return action.Verify;
    default:
      return state;
  }
}
export function loginstate(state = false, action) {
  switch (action.type) {
    case LOGIN_STATE:
      return action.loginSuccess;
    default:
      return state;
  }
}
export function loginSuccess(state = {}, action) {
  switch (action.type) {
    case LOGIN_SUCCESS:
      return action.loginSuccess;
    default:
      return state;
  }
} 
export function sessionExpiry(state = false, action) {
  switch (action.type) {
    case SESSIONEXPIRED:
      return action.session;
    default:
      return state;
  }
}


export function authenticated(state = false, action) {
  switch (action.type) {
    case 'AUTHENTICATED':
      return action.authenticated;
    default:
      return state;
  }
}