import {
    NAVBARDATA,HOMESECTIONDATA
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
  export function homesectiondata(data) {
    return {
      type: HOMESECTIONDATA,
      homedata: data,
    };
  }
  
 
  
  
  export function loadHomePageData() {
    return async(dispatch) => {
  
      try {
        // var response = await GETDATA(HOME_PAGE_DATA)
       let data=[
        {
            "id": 1,
            "name": "Banner",
            "type": "BANNER",
            "content": [
                {
                    "id": 1,
                    "name": "women's discount",
                    "redirection_link": null,
                    "image": "http://13.127.157.85:5656/ftp/Banner_Pics/pic1.jpeg"
                },
                
                {
                  "id": 66,
                  "name": "women's discount",
                  "redirection_link": null,
                  "image": "http://13.127.157.85:5656/ftp/Banner_Pics/pic1.jpeg"
              }
            ]
        },
        {
            "id": 2,
            "name": "Explore collection",
            "type": "COLLECTION",
            "content": [
                {
                    "id": 2,
                    "name": "women's discount",
                    "redirection_link": null,
                    "image": "http://13.127.157.85:5656/ftp/Banner_Pics/pic1.jpeg"
                }
            ]
        },
        {
            "id": 3,
            "name": "Women",
            "type": "NEW ARRIVALS",
            "content": [
                {
                    "id": 3,
                    "name": "New arrival",
                    "redirection_link": null,
                    "image": "http://13.127.157.85:5656/ftp/Banner_Pics/pic1.jpeg"
                }
            ]
        },
        {
            "id": 4,
            "name": "Cotton Top - M",
            "type": "EDITOR'S CHOICE",
            "content": [
                {
                    "id": 4,
                    "name": "women's discounts",
                    "redirection_link": null,
                    "image": "http://13.127.157.85:5656/ftp/Banner_Pics/pic1.jpeg"
                }
            ]
        }
    ]
    dispatch(homesectiondata(data))  
        axiosauth.get(HOME_PAGE_DATA).then(response => {
            console.log(response.data);
            let res = JSON.parse(response.data)
            if (res.status === true) {  
                dispatch(homesectiondata(res.data))           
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
  export function loadNavBarData() {
    return async(dispatch) => {
  
      try {
        // var response = await GETDATA(HOME_PAGE_DATA)
        axiosauth.get(CATEGORY_URL).then(response => {
            console.log(response.data);
            let res = JSON.parse(response.data)
            if (res.status === true) {  
                dispatch(navData(res.data))           
            }
            else {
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
  
  
 