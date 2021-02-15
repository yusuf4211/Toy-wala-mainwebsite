import {
  PRODUCTLISTDATA,
  SUBCATEGORYLIST,
  BRANDLIST,
  SEARCHGLOBALTITLE,
  PRODUCTSLUG,
  PRODUCTDETAIL,
  SIMILARPRODUCTS,
  LATITUDE,
  LONGITUDE,
  VALUE,
  BLOCKBUSTERLIST,
  MOSTSOLDLIST,
  MOSTVIEWEDLIST,
  PRODUCTREVIEWS,
  LASTVIEWEDLIST
} from '../constants/types';
import { SUB_CATEGORY_URL,BRAND_URL,PRODUCT_URL,PRODUCT_BY_SLUG,SIMILAR_PRODUCTS,PRODUCT_REVIEW_URL } from '../Api/constants';


import axiosauth from '../Api/axios-auth';


export function productlist(data) {
  return {
    type: PRODUCTLISTDATA,
    product: data,
  };
}
export function productreviews(data) {
  return {
    type: PRODUCTREVIEWS,
    review: data,
  };
}
export function blockbusterlist(data) {
  return {
    type: BLOCKBUSTERLIST,
    product: data,
  };
}
export function soldmostlist(data) {
  return {
    type: MOSTSOLDLIST,
    product: data,
  };
}
export function viewedlastlist(data) {
  return {
    type: LASTVIEWEDLIST,
    product: data,
  };
}
export function viewedmostlist(data) {
  return {
    type: MOSTVIEWEDLIST,
    product: data,
  };
}
export function similarproduct(data) {
  return {
    type: SIMILARPRODUCTS,
    product: data,
  };
}
export function latitude(data) {
  return {
    type: LATITUDE,
    lat: data,
  };
}
export function longitude(data) {
  return {
    type: LONGITUDE,
    long: data,
  };
}
export function value(data) {
  return {
    type: VALUE,
    val: data,
  };
}
export function productslug(data) {
  return {
    type: PRODUCTSLUG,
    slug: data,
  };
}
export function title(data) {
  return {
    type: SEARCHGLOBALTITLE,
    global: data,
  };
}
export function brandlist(data) {
  return {
    type: BRANDLIST,
    brand: data,
  };
}
export function subcategorylist(data) {
  return {
    type: SUBCATEGORYLIST,
    subcategory: data,
  };
}
export function productdetail(data) {
  return {
    type: PRODUCTDETAIL,
    product: data,
  };
}
export function loadSimilarProducts(slug) {
  return async(dispatch) => {
    try {
      let obj = {
        "slug":slug,
        "limit":8
       
      }
      axiosauth
        .post(SIMILAR_PRODUCTS, obj)
        .then((response) => {
          const res = JSON.parse(response.data);
          if (res.success === true) {
            dispatch(similarproduct(res.data.products))           
           
          } else {
            dispatch(similarproduct([]))           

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
}
 
export function loadProductDetails(slug) {
  return async(dispatch,getState) => {
    console.log("rihn",getState())
    try {
      let obj = {
        "slug":getState().SLUG,
        // "productId":getState().SLUG
      }
      axiosauth
        .post(PRODUCT_BY_SLUG, obj)
        .then((response) => {
          const res = JSON.parse(response.data);
          if (res.success === true) {
            dispatch(productdetail(res.data.product))  
            dispatch(lastviewed(res.data.product))
            dispatch(loadSimilarProducts(res.data.product.slug))         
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
     
    } catch(e) {
    
    }
  };
}
 
export function lastviewed(slug) {
  return async(dispatch,getState) => {
   
            var newArray = getState().LASTVIEWED.slice();
            console.log("rjha",newArray,slug)
            if(newArray.length>0)
            {
              if( newArray.findIndex(
                (x) => x.productId === slug.productId
              )===-1)
              {
                newArray.push(slug);
                dispatch(viewedlastlist(newArray.reverse()))
              }
            }
            else{
              newArray.push(slug);
              dispatch(viewedlastlist(newArray.reverse()))
            }
           
          
            
         
  };
}
export function loadProductReviews(slug,count) {
  return async(dispatch,getState) => {
    console.log("rihn",getState())
    try {
      let obj = {
        "slug":slug,
        "limit":4,
  "count":parseInt(0+count)
        // "productId":getState().SLUG
      }
      axiosauth
        .post(PRODUCT_REVIEW_URL, obj)
        .then((response) => {
          const res = JSON.parse(response.data);
          if (res.success === true) {
            var newArray = getState().REVIEWS.slice();
            for(var i=0;i<res.data.reviews.length;i++)
            newArray.push(res.data.reviews[i]);
        
            dispatch(productreviews(newArray))  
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
     
    } catch(e) {
    
    }
  };
}
export function loadSubcategorybycategory(slug) {
  return async(dispatch,getState) => {
    console.log("rihn",getState())
    try {
      let obj = {
        "slug":getState().CATSLUG
      }
      axiosauth
        .post(SUB_CATEGORY_URL, obj)
        .then((response) => {
          const res = JSON.parse(response.data);
          if (res.success === true) {
            dispatch(subcategorylist(res.data.category.childCategories))   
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
     
    } catch(e) {
    
    }
  };
}
export function loadbrand(slug) {
  return async(dispatch,getState) => {
    console.log("rihn",getState())
    try {
      let obj = {
        "count":0,
        "limit":30,
      
      };
      axiosauth
        .post(BRAND_URL, obj)
        .then((response) => {
          const res = JSON.parse(response.data);
          if (res.success === true) {
            dispatch(brandlist(res.data) )  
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
     
    } catch(e) {
    
    }
  };
}
export function pricefilter(lower,higher) {
  return async(dispatch,getState) => {
   
    try {
      let obj={"count":0,
      "limit":10,
      "field":"max",
      "filters":{
          "category.category.slug":getState().CATSLUG,
          "category.sub1.slug":getState().SUBCATSLUG,
          "brand":getState().BRASLUG,
          "range":{ "price":{ "min":lower, "max":higher }},
         
      }
      }
      axiosauth
      .post(PRODUCT_URL, obj).then(response => {
        let res = JSON.parse(response.data)
        if (res.success === true) {  
            dispatch(productlist(res.data.products))           
        }
        else {
          dispatch(productlist([]))
        }
    }).catch((error) => {
        console.log(error);
        // dispatch(productlist([]))

    }).then(() => {
        console.log("-----always executes");
    })
     
    } catch(e) {
    
    }
  };
}
export function mostsold() {
  return async(dispatch,getState) => {
   
    try {
      let obj={"count":0,
      "limit":8,
      "field":"max",
      
      "sortBy":{
        "type":"dealCount",
        "order":-1
      }
      }
      axiosauth
      .post(PRODUCT_URL, obj).then(response => {
        let res = JSON.parse(response.data)
        if (res.success === true) {  
            dispatch(soldmostlist(res.data.products))           
        }
        else {
          dispatch(soldmostlist([]))
        }
    }).catch((error) => {
        console.log(error);
        // dispatch(productlist([]))

    }).then(() => {
        console.log("-----always executes");
    })
     
    } catch(e) {
    
    }
  };
}
export function mostviewed() {
  return async(dispatch,getState) => {
   
    try {
      let obj={"count":0,
      "limit":8,
      "field":"max",
      
      "sortBy":{
        "type":"views",
        "order":-1
      }
      }
      axiosauth
      .post(PRODUCT_URL, obj).then(response => {
        let res = JSON.parse(response.data)
        if (res.success === true) {  
            dispatch(viewedmostlist(res.data.products))           
        }
        else {
          dispatch(viewedmostlist([]))
        }
    }).catch((error) => {
        console.log(error);
        // dispatch(productlist([]))

    }).then(() => {
        console.log("-----always executes");
    })
     
    } catch(e) {
    
    }
  };
}
export function blockbusteroffers() {
  return async(dispatch,getState) => {
   
    try {
      let obj={"count":0,
      "limit":8,
      "field":"max",
      
      "sortBy":{
        "type":"offer",
        "order":-1
      }
      }
      axiosauth
      .post(PRODUCT_URL, obj).then(response => {
        let res = JSON.parse(response.data)
        if (res.success === true) {  
            dispatch(blockbusterlist(res.data.products))           
        }
        else {
          dispatch(blockbusterlist([]))
        }
    }).catch((error) => {
        console.log(error);
        // dispatch(productlist([]))

    }).then(() => {
        console.log("-----always executes");
    })
     
    } catch(e) {
    
    }
  };
}
export function sortproduct(lower,higher,sorttype,order) {
  return async(dispatch,getState) => {
   
    try {
      let obj={"count":0,
      "limit":10,
      "field":"max",
      "filters":{
          "category.category.slug":getState().CATSLUG,
          "category.sub1.slug":getState().SUBCATSLUG,
          "brand":getState().BRASLUG,
          "range":{ "price":{ "min":lower, "max":higher }},
         
      },
      "sortBy":{
        "type":sorttype,
        "order":order
      }
      }
      axiosauth
      .post(PRODUCT_URL, obj).then(response => {
        let res = JSON.parse(response.data)
        if (res.success === true) {  
            dispatch(productlist(res.data.products))           
        }
        else {
          dispatch(productlist([]))
        }
    }).catch((error) => {
        console.log(error);
        // dispatch(productlist([]))

    }).then(() => {
        console.log("-----always executes");
    })
     
    } catch(e) {
    
    }
  };
}
export function sortsearchproduct(lower,higher,sorttype,order) {
  return async(dispatch,getState) => {
   
    try {
      let obj={"count":0,
      "limit":10,
      "field":"max",
      "filters":{
        "catalogueName":getState().GLOBALTITLE,

          "brand":getState().BRASLUG,
          "range":{ "price":{ "min":lower, "max":higher }},
          "location":{
            "longitude":getState().LONG,
            "latitude":getState().LAT,
            "distance":1000
        } 
         
      },
      "sortBy":{
        "type":sorttype,
        "order":order
      }
      }
      axiosauth
      .post(PRODUCT_URL, obj).then(response => {
        let res = JSON.parse(response.data)
        if (res.success === true) {  
            dispatch(productlist(res.data.products))           
        }
        else {
          dispatch(productlist([]))
        }
    }).catch((error) => {
        console.log(error);
        // dispatch(productlist([]))

    }).then(() => {
        console.log("-----always executes");
    })
     
    } catch(e) {
    
    }
  };
}
export function loadProductbycategory(cslug,sslug) {
  return async(dispatch,getState) => {
   
    try {
      let obj={"count":0,
      "limit":10,
      "field":"max",
      "filters":{
          "category.category.slug":getState().CATSLUG,
          "category.sub1.slug":getState().SUBCATSLUG,
          "brand":getState().BRASLUG
         
      }
      }
      axiosauth
      .post(PRODUCT_URL, obj).then(response => {
        let res = JSON.parse(response.data)
        if (res.success === true) {  
            dispatch(productlist(res.data.products))           
        }
        else {
          dispatch(productlist([]))
        }
    }).catch((error) => {
        console.log(error);
        // dispatch(productlist([]))

    }).then(() => {
        console.log("-----always executes");
    })
     
    } catch(e) {
    
    }
  };
}
export function searchproduct(lower,higher) {
  return async(dispatch,getState) => {
   
    try {
      let obj={"count":0,
      "limit":10,
      "field":"max",
      "filters":{
          "catalogueName":getState().GLOBALTITLE,
                    "brand":getState().BRASLUG,
                    "range":{ "price":{ "min":lower, "max":higher }},
                  //   "location":{
                  //     "longitude":getState().LONG,
                  //     "latitude":getState().LAT,
                  //     "distance":1000
                  // } 
         
      }
      }
      axiosauth
      .post(PRODUCT_URL, obj).then(response => {
        let res = JSON.parse(response.data)
        if (res.success === true) {  
            dispatch(productlist(res.data.products))           
        }
        else {
          dispatch(productlist([]))
        }
    }).catch((error) => {
        console.log(error);
        // dispatch(productlist([]))

    }).then(() => {
        console.log("-----always executes");
    })
     
    } catch(e) {
    
    }
  };
}

export function searchbylocation(lower,higher) {
  return async(dispatch,getState) => {
   
    try {
      let obj={"count":0,
      "limit":10,
      "field":"max",
      "filters":{
         
        "location":{
          "longitude":higher,
          "latitude":lower,
          "distance":1000
      } 
         
      }
      }
      axiosauth
      .post(PRODUCT_URL, obj).then(response => {
        let res = JSON.parse(response.data)
        if (res.success === true) {  
            dispatch(productlist(res.data.products))           
        }
        else {
          dispatch(productlist([]))
        }
    }).catch((error) => {
        console.log(error);
        // dispatch(productlist([]))

    }).then(() => {
        console.log("-----always executes");
    })
     
    } catch(e) {
    
    }
  };
}




