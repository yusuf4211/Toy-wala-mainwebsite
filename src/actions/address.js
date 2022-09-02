import {
  ADD_ADDRESS,
  REMOVE_ADDRESS,
  LOAD_ADDRESS,
  UPDATE_ADDRESS,
  LOAD_ADDRESS_BY_ID,
  ADDRESS_ID,
  LOAD_PROFILE,
  LOAD_WALLET,
  ACTIVE_ACCOUNT
} from '../constants/types';
import { ADD_ADDRESS_URL,LOAD_ADDRESS_URL,UPDATE_ADDRESS_URL,REMOVE_ADDRESS_URL,LOAD_ADDRESS_BY_ID_URL } from '../Api/constants';


import axiosauth from '../Api/axios-auth';


export function fetchAddressApi(data) {
  return {
    type: LOAD_ADDRESS,
    address: data,
  };
}
export function ActiveAccount(data) {
  return {
    type: ACTIVE_ACCOUNT,
    active: data,
  };
}
export function fetchProfileApi(data) {
  return {
    type: LOAD_PROFILE,
    profile: data,
  };
}
export function fetchWalletApi(data) {
  return {
    type: LOAD_WALLET,
    wallet: data,
  };
}
export function addressID(data) {
  return {
    type: ADDRESS_ID,
    idaddress: data,
  };
}
export function addressadd(data) {
  return {
    type: ADD_ADDRESS,
    addaddress: data,
  };
}
export function addressremove(data) {
  return {
    type: REMOVE_ADDRESS,
    removeaddress: data,
  };
}
export function addressupdate(data) {
  return {
    type: UPDATE_ADDRESS,
    updateaddress: data,
  };
}
export function addressloadbyid(data) {
  return {
    type: LOAD_ADDRESS_BY_ID,
    loadaddressbyid: data,
  };
}
export const loadprofile= (addToast) => (async dispatch => { 
  try {
    axiosauth
    .get('/profile/load-profile')
    .then((Response) => {
      let res = JSON.parse(Response.data);
      console.log("rohanjha", res);
      if (res.success === true) {
        dispatch(fetchProfileApi(res.data.user))
      
      
      } else {
        console.log("No data");
      }
    })
    .catch((error) => {
      console.log(error);
    });
    } catch(e) {
    
    } 
 

}) 
export const loadwallet= (addToast) => (async dispatch => { 
  try {
    axiosauth
    .post('/wallet/load-wallet-txn')
    .then((Response) => {
      let res = JSON.parse(Response.data);
      console.log("rohanjha", res);
      if (res.success === true) {
        dispatch(fetchWalletApi(res.vouchers.result))
      
      
      } else {
        console.log("No data");
        dispatch(fetchWalletApi([]))

      }
    })
    .catch((error) => {
      console.log(error);
    });
    } catch(e) {
    
    } 
 

}) 
export const datefilterwallet= (obj) => (async dispatch => { 
  try {
    axiosauth
    .post('/wallet/load-wallet-txn',obj)
    .then((Response) => {
      let res = JSON.parse(Response.data);
      console.log("rohanjha", res);
      if (res.success === true) {
        dispatch(fetchWalletApi(res.vouchers.result))
      
      
      } else {
        console.log("No data");
        dispatch(fetchWalletApi([]))

      }
    })
    .catch((error) => {
      console.log(error);
    });
    } catch(e) {
    
    } 
 

}) 
export const loadaddress= (addToast) => (async dispatch => { 
  try {
      let obj = {
          
       }; 
      axiosauth
        .post(LOAD_ADDRESS_URL, obj)
        .then((response) => {
          const res = JSON.parse(response.data);
          if (res.success === true) {
              dispatch(fetchAddressApi(res.message.addresses1));
                   
           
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
export const updateprofile= (obj,addToast) => (async dispatch => {


  try {
 
    axiosauth
      .post('/profile/update-profile-data', obj)
      .then((response) => {
        const res = JSON.parse(response.data);
        if (res.success === true) {
              dispatch(loadprofile())
                addToast("Successfully Updated", { appearance: "success", autoDismiss: true });
            
                 
         
        } else {
          dispatch(loadprofile())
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
    })
    export const updateusername= (obj,addToast) => (async dispatch => {


      try {
     
        axiosauth
          .post('/profile/change-username', obj)
          .then((response) => {
            const res = JSON.parse(response.data);
            if (res.success === true) {
                  dispatch(loadprofile())
                    addToast("Successfully Updated", { appearance: "success", autoDismiss: true });
                
                     
             
            } else {
              dispatch(loadprofile())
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
        })
export const removeaddress= (addressId,addToast) => (async dispatch => {


  try {
  let obj={
      addressId:addressId
  }
    axiosauth
      .post(REMOVE_ADDRESS_URL, obj)
      .then((response) => {
        const res = JSON.parse(response.data);
        if (res.success === true) {
              dispatch(loadaddress())
                addToast("Address Successfully Removed", { appearance: "success", autoDismiss: true });
            
                 
         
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
  
    export const loadaddressbyid= (addressId,addToast) => (async dispatch => {


      try {
      let obj={
          addressId:addressId
      }
        axiosauth
          .post(LOAD_ADDRESS_BY_ID_URL, obj)
          .then((response) => {
            const res = JSON.parse(response.data);
            if (res.success === true) {
               
            dispatch(addressloadbyid(res.data))                  
                     
             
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
      
    export const updateaddress= (obj,addToast) => (async dispatch => {


      try {
   
        axiosauth
          .post(UPDATE_ADDRESS_URL, obj)
          .then((response) => {
            const res = JSON.parse(response.data);
            if (res.success === true) {
              dispatch(loadaddress())
                    addToast("Address Successfully Updated", { appearance: "success", autoDismiss: true });
                
                     
             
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
export const addaddress= (obj,addToast) => (async dispatch => {


try {

  axiosauth
    .post(ADD_ADDRESS_URL, obj)
    .then((response) => {
      const res = JSON.parse(response.data);
      if (res.success === true) {
          dispatch(loadaddress())

              addToast("Address Successfully Added", { appearance: "success", autoDismiss: true });
          
               
       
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



