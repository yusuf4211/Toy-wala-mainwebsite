import {
    ADD_TO_WISHLIST,
    DELETE_FROM_WISHLIST,
    LOAD_WISHLIST,
   
  } from '../constants/types';
  import { WISHLIST_URL,LOAD_WISHLIST_URL } from '../Api/constants';
  
  
  import axiosauth from '../Api/axios-auth';
  
  
  export const addToWishlist = (item, addToast) => {
    return dispatch => {
      if (addToast) {
        addToast("Added To Wishlist", {
          appearance: "success",
          autoDismiss: true
        });
      }
      dispatch({ type: ADD_TO_WISHLIST, payload: item });
    };
  };
  export const deleteFromWishlist = (item, addToast) => {
    return dispatch => {
      if (addToast) {
        addToast("Removed From Wishlist", {
          appearance: "error",
          autoDismiss: true
        });
      }
      dispatch({ type: DELETE_FROM_WISHLIST, payload: item });
    };
  };
  export function fetchWishlistsApi(data) {
    return {
      type: LOAD_WISHLIST,
      wishlists: data,
    };
  }
  // const fetchWishlistsApi = wishlists => ({
  //   type: LOAD_WISHLIST,
  //   payload: wishlists
  // });
  // fetch wishlist    
  export const fetchwishlists= (addToast) => (async dispatch => { 
    try {
        let obj = {
            
         }; 
        axiosauth
          .post(LOAD_WISHLIST_URL, obj)
          .then((response) => {
            const res = JSON.parse(response.data);
            if (res.success === true) {
                dispatch(fetchWishlistsApi(res.message));
                     
             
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


 export const deletewishlist= (productId,addToast) => (async dispatch => {
 

  try {
    let obj = {
        "productId": productId   
     }; 
    axiosauth
      .post(WISHLIST_URL, obj)
      .then((response) => {
        const res = JSON.parse(response.data);
        if (res.success === true) {
             if (res.message === "Product unfavorite") {
                addToast("Products Removed From Wishlist", { appearance: "error", autoDismiss: true });
                 dispatch(fetchwishlists(addToast));
               } else if(res.message === "Product favorite") {
                dispatch(fetchwishlists(addToast));
                addToast("Product Added To Wishlist", { appearance: "success", autoDismiss: true });
               }
                 
         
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
  

  
  