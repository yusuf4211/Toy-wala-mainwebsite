import {
  NAVBARDATA,HOMESECTIONDATA,
  CATEGORYSLUG,
  SUBCATEGORYSLUG,
  BRANDSLUG,
  EMAIL,
  SUBCATDATA,
  HOMESECTIONADATA,
  HOMESECTIONBDATA
} from '../constants/types';

import { HOME_PAGE_DATA } from '../Api/constants';
import { CATEGORY_URL } from '../Api/constants';
import axiosauth from '../Api/axios-auth';

//   import { isLoading, isError, errorMessage } from './utils';


// import * as Api from '../api';


export function navData(data) {
  return {
    type: NAVBARDATA,
    navbardata: data,
  };
}
export function SUBDATA(data) {
  return {
    type: SUBCATDATA,
    subcat: data,
  };
}
export function mail(data) {
  return {
    type: EMAIL,
    email: data,
  };
}
export function categoryslug(data) {
  return {
    type: CATEGORYSLUG,
    catslug: data,
  };
}
export function brandslug(data) {
  return {
    type: BRANDSLUG,
    braslug: data,
  };
}
export function subcategoryslug(data) {
  return {
    type: SUBCATEGORYSLUG,
    subcatslug: data,
  };
}
export function homesectiondata(data) {
  return {
    type: HOMESECTIONDATA,
    homedata: data,
  };
}

export function homesectionadata(data) {
  return {
    type: HOMESECTIONADATA,
    homedata: data,
  };
}


export function homesectionbdata(data) {
  return {
    type: HOMESECTIONBDATA,
    homedata: data,
  };
}

export function loadHomePageAData() {
  return async(dispatch) => {

    try {
   let obj={
    "filters":{
          "typeId":"O4FFLiVb"
      }
  } 
      axiosauth.post(HOME_PAGE_DATA,obj).then(response => {
          console.log(response.data);
          let res = JSON.parse(response.data)
          if (res.success === true) {  
              dispatch(homesectionadata(res.data.banners))           
          }
          else {
          }
      }).catch((error) => {
          console.log(error);
      }).then(() => {
          console.log("-----always executes");
      })
      // dispatch(homesectiondata(response));

      // dispatch()
   
    } catch(e) {
     
    }
  };
}
export function loadHomePageBData() {
  return async(dispatch) => {

    try {
   let obj={
    "filters":{
          "typeId":"O4FFLiVb"
      }
  } 
      axiosauth.post(HOME_PAGE_DATA,obj).then(response => {
          console.log(response.data);
          let res = JSON.parse(response.data)
          if (res.success === true) {  
              dispatch(homesectionbdata(res.data.banners))           
          }
          else {
          }
      }).catch((error) => {
          console.log(error);
      }).then(() => {
          console.log("-----always executes");
      })
      // dispatch(homesectiondata(response));

      // dispatch()
   
    } catch(e) {
     
    }
  };
}
export function loadHomePageData() {
  return async(dispatch) => {

    try {
   let obj={
    "filters":{
          "typeId":"O4FFLiVb"
      }
  } 
      axiosauth.post(HOME_PAGE_DATA,obj).then(response => {
          console.log(response.data);
          let res = JSON.parse(response.data)
          if (res.success === true) {  
              dispatch(homesectiondata(res.data.banners))           
          }
          else {
          }
      }).catch((error) => {
          console.log(error);
      }).then(() => {
          console.log("-----always executes");
      })
      // dispatch(homesectiondata(response));

      // dispatch()
   
    } catch(e) {
     
    }
  };
}
export function loadSubData() {
  return async(dispatch) => {

    try {
    
      let obj = {
        "count":0,
        "limit":100,
        filters: {
          type: "sub",
        },
        "sortBy":{
             type:"createdOn",
             order:-1
        }
      };
      axiosauth
        .post(CATEGORY_URL, obj)
        .then((response) => {
          const res = JSON.parse(response.data);
          if (res.success === true) {
            dispatch(SUBDATA(res.data.categories))   
            // setMessage(catMsg)

           
            // setSubDropdown(categoryUseList);
          } else {
            console.log(res.message);
          }
     
      }).catch((error) => {
          console.log(error);
      }).then(() => {
          console.log("-----always executes");
      })
      // var category = await GETDATA(CATEGORY_URL)


      // dispatch(navData(category));
      // dispatch()
   
    } catch(e) {
     
    }
  };
}
export function loadNavBarData() {
  return async(dispatch) => {

    try {
    
      let obj = {
        "count":0,
        "limit":30,
        filters: {
          type: "category",
        },
        "sortBy":{
             type:"createdOn",
             order:-1
        }
      };
      axiosauth
        .post(CATEGORY_URL, obj)
        .then((response) => {
          const res = JSON.parse(response.data);
          if (res.success === true) {
            dispatch(navData(res.data.categories.reverse()))   
            // setMessage(catMsg)

           
            // setSubDropdown(categoryUseList);
          } else {
            console.log(res.message);
          }
     
      }).catch((error) => {
          console.log(error);
      }).then(() => {
          console.log("-----always executes");
      })
      // var category = await GETDATA(CATEGORY_URL)


      // dispatch(navData(category));
      // dispatch()
   
    } catch(e) {
     
    }
  };
}



