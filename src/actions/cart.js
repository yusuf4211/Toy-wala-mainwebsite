import {

    LOAD_CART,
    CART_DETAILS,
    ADD_TO_CART,
    REMOVE_FROM_CART,
    BUYNOWSLUG,
    BUYNOWQUANTITY,
    REORDER,
    WALLETCASH,
    BUY_NOW_CART,
    REORDER_CART,
    BUY_NOW_CART_ITEMS,
    REORDER_CART_ITEMS
  } from '../constants/types';
  import { ADD_CART_URL,REORDER_CART_URL,REMOVE_CART_URL,UPDATE_CART_URL,LOAD_CART_URL,SMART_BUY_URL,EMPTY_CART_URL,BUY_NOW_CART_URL } from '../Api/constants';
  
  
  import axiosauth from '../Api/axios-auth';
  export function fetchcarts(data) {
    return {
      type: LOAD_CART,
      loadcart: data,
    };
  }
  export function fetchcartsbuynow(data) {
    return {
      type: BUY_NOW_CART,
      loadcart: data,
    };
  }
  export function fetchcartdetailsbuynow(data) {
    return {
      type: BUY_NOW_CART_ITEMS,
      loadcart: data,
    };
  }
  export function fetchcartdetailsreorder(data) {
    return {
      type: REORDER_CART_ITEMS,
      loadcart: data,
    };
  }
  export function fetchcartsreorder(data) {
    return {
      type: REORDER_CART,
      loadcart: data,
    };
  }
  export function walletcash(data) {
    return {
      type: WALLETCASH,
      wallet: data,
    };
  }
  export function reorder(data) {
    return {
      type: REORDER,
      reorder: data,
    };
  }
  export function fetchbuynowslug(data) {
    return {
      type: BUYNOWSLUG,
      slug: data,
    };
  }
  export function fetchbuynowquantity(data) {
    return {
      type: BUYNOWQUANTITY,
      quantity: data,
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
  export const fetchcart= (addToast) => (async (dispatch,getState) => { 
    try {
        let obj = {
            walletCash:getState().WALLET,
            voucherCode:addToast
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
  export const buynowcart= (wallet,voucher) => (async (dispatch,getState) => { 
    try {
        let obj = {
          productId:getState().SLUGBUYNOW,
          quantity:getState().QUANTITYBUYNOW,
            walletCash:wallet,
            voucherCode:voucher
         }; 
        axiosauth
          .post(BUY_NOW_CART_URL, obj)
          .then((response) => {
            const res = JSON.parse(response.data);
            if (res.status === true) {
                dispatch(fetchcartsbuynow(res.cart_details));
                dispatch(fetchcartdetailsbuynow([res.products]))    
             
            } else {
              // addToast(res.message, { appearance: "error", autoDismiss: true });
                  alert(res.message)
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
  export const reordercart= (wallet,voucher) => (async (dispatch,getState) => { 
    try {
        let obj = {
          orderId:getState().ORDERID,
            walletCash:wallet,
            voucherCode:voucher
         }; 
        axiosauth
          .post(REORDER_CART_URL, obj)
          .then((response) => {
            const res = JSON.parse(response.data);
            if (res.status === true) {
                dispatch(fetchcartsreorder(res.cart_details));
                // dispatch(fetchcartdetail(res.cart_details))    
             
            } else {
              alert(res.message)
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
  export const smartbuy= (addToast) => (async dispatch => { 
    try {
        let obj = {
            
         }; 
        axiosauth
          .post(SMART_BUY_URL, obj)
          .then((response) => {
            const res = JSON.parse(response.data);
            if (res.status === true) {
            dispatch(fetchcart()) 
             
            } else {
              alert(res.message)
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

  export const emptycart= (addToast) => (async dispatch => { 
    try {
        let obj = {
            
         }; 
        axiosauth
          .post(EMPTY_CART_URL, obj)
          .then((response) => {
            const res = JSON.parse(response.data);
            if (res.status === true) {
              dispatch(fetchcarts([]));
              dispatch(fetchcartdetail(null))     
             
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
  export const addcart = (productId,quantity, addToast) => async (
    dispatch
  ) => {
    try {
        let obj = {
            "productId": productId,
            "quantity":quantity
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
              addToast(res.message, { appearance: "error", autoDismiss: true });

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
              alert(res.message)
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
  
  