import {

    LOAD_CART,
    CART_DETAILS,
    ADD_TO_CART,
    REMOVE_FROM_CART
  } from '../constants/types';
  import { ADD_CART_URL,REMOVE_CART_URL,UPDATE_CART_URL,LOAD_CART_URL } from '../Api/constants';
  
  
  import axiosauth from '../Api/axios-auth';
  export function fetchcarts(data) {
    return {
      type: LOAD_CART,
      loadcart: data,
    };
  }
  export function fetchcartdetail(data) {
    return {
      type: CART_DETAILS,
      cartdetail: data,
    };
  }
  //   const fetchcartdetail= wishlists => ({
  //     type: CART_DETAILS,
  //     payload: wishlists
  //   });
  export const addToCart = (item, addToast) => {
  return dispatch => {
    if (addToast) {
      addToast("Added To Cart", {
        appearance: "success",
        autoDismiss: true
      });
    }
    dispatch({ type: ADD_TO_CART, payload: item });
  };
  };
  export const deleteFromCart = (item, addToast) => {
  return dispatch => {
    if (addToast) {
      addToast("Removed From Cart", {
        appearance: "error",
        autoDismiss: true
      });
    }
    dispatch({ type: REMOVE_FROM_CART, payload: item });
  };
  };
  export const fetchcart= (addToast) => (async dispatch => { 
    try {
        let obj = {
            
         }; 
        axiosauth
          .post(LOAD_CART_URL, obj)
          .then((response) => {
            const res = JSON.parse(response.data);
            if (res.status === true) {
                dispatch(fetchcarts(res.products));
                dispatch(fetchcartdetail(res.cart_details))    
             
            } else {
              console.log(res.message);
            }
      }).catch((error) => {
          console.log(error);
      }).then(() => {
          console.log("-----always executes");
      })
       
      } catch(e) {
      
      } 
   
  
  }) 
  
  
  export const addcart = (productId, addToast) => async (
    dispatch
  ) => {
    try {
        let obj = {
            "productId": productId,
            "quantity":1
         }; 
        axiosauth
          .post(ADD_CART_URL, obj)
          .then((response) => {
            const res = JSON.parse(response.data);
            if (res.success === true) {
                dispatch(fetchcart());
                addToast("Added To Cart", { appearance: "success", autoDismiss: true });
  
                dispatch(addToCart(addToast))
  
  
            } else {
              console.log(res.message);
            }
      }).catch((error) => {
          console.log(error);
      }).then(() => {
          console.log("-----always executes");
      })
       
      } catch(e) {
      
      } 
  }; 
  export const updatecart = (productId,quantity, addToast) => async (
    dispatch
  ) => {
    try {
        let obj = {
            "productId": productId,
            "quantity":quantity   
         }; 
        axiosauth
          .post(UPDATE_CART_URL, obj)
          .then((response) => {
            const res = JSON.parse(response.data);
            if (res.message === "success") {
                dispatch(fetchcart());
                     
             
            } else {
              console.log(res.message);
            }
      }).catch((error) => {
          console.log(error);
      }).then(() => {
          console.log("-----always executes");
      })
       
      } catch(e) {
      
      } 
  }; 
  
  export const deletecart = (productId, addToast) => async (
    dispatch
  ) => {
    try {
        let obj = {
            "productId": productId   
         }; 
        axiosauth
          .post(REMOVE_CART_URL, obj)
          .then((response) => {
            const res = JSON.parse(response.data);
            if (res.message === "success") {
                dispatch(fetchcart());
                addToast("Removed From Cart", { appearance: "error", autoDismiss: true });
                dispatch(deleteFromCart(addToast))
  
               
             
            } else {
              console.log(res.message);
            }
      }).catch((error) => {
          console.log(error);
      }).then(() => {
          console.log("-----always executes");
      })
       
      } catch(e) {
      
      } 
  }; 
  
  