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
  LASTVIEWEDLIST,
  ACTIVEPAGE,
  PRODUCTCOUNT,
  PAGINATIONCASE,
  LOWERPRICE,
  HIGHERPRICE,
  SORTTYPE,
  ORDER,
  SEARCHBRANDSLUG,
  SEARCHCATEGORYSLUG,
  SEARCHSUBCATEGORYSLUG,
  SEARCHHIGHERPRICE,
  SEARCHLOWERPRICE,
  SEARCHSORTTYPE,
  SEARCHSORTORDER,
  ALLBRANDSLUG,
  ALLCATEGORYSLUG,
  ALLSUBCATEGORYSLUG,
  ALLHIGHERPRICE,
  ALLLOWERPRICE,
  ALLSORTTYPE,
  ALLSORTORDER,
  ACTIVEPAGESEARCH,
  ACTIVEPAGEALL,
  SEARCHPRODUCTCOUNT,
  ALLPRODUCTCOUNT,
  PAGINATIONCASESEARCH,
  PAGINATIONCASEALL,
  AGEGROUP,
  AGEGROUPSEARCH,
  AGEGROUPALL,
  VARIANTAVAILABLE,
  SELECTEDOPTION,
  PRODUCTREVIEWSCOUNT,
} from "../constants/types";
import {
  SUB_CATEGORY_URL,
  BRAND_URL,
  PRODUCT_URL,
  PRODUCT_BY_SLUG,
  SIMILAR_PRODUCTS,
  PRODUCT_REVIEW_URL,
} from "../Api/constants";

import axiosauth from "../Api/axios-auth";

export function productlist(data) {
  return {
    type: PRODUCTLISTDATA,
    product: data,
  };
}

export function reviewcount(data) {
  return {
    type: PRODUCTREVIEWSCOUNT,
    product: data,
  };
}
export function optionselect(data) {
  return {
    type: SELECTEDOPTION,
    product: data,
  };
}
export function variantavailable(data) {
  return {
    type: VARIANTAVAILABLE,
    product: data,
  };
}
export function ageGroup(data) {
  return {
    type: AGEGROUP,
    product: data,
  };
}

export function ageGroupSearch(data) {
  return {
    type: AGEGROUPSEARCH,
    product: data,
  };
}
export function ageGroupAll(data) {
  return {
    type: AGEGROUPALL,
    product: data,
  };
}
export function searchbrand(data) {
  return {
    type: SEARCHBRANDSLUG,
    searchbrand: data,
  };
}
export function searchcategory(data) {
  return {
    type: SEARCHCATEGORYSLUG,
    searchcategory: data,
  };
}
export function searchsubcategory(data) {
  return {
    type: SEARCHSUBCATEGORYSLUG,
    searchsubcategory: data,
  };
}
export function searchhigherprice(data) {
  return {
    type: SEARCHHIGHERPRICE,
    searchhigherprice: data,
  };
}
export function searchlowerprice(data) {
  return {
    type: SEARCHLOWERPRICE,
    searchlowerprice: data,
  };
}
export function searchsortingtype(data) {
  return {
    type: SEARCHSORTTYPE,
    searchsorttype: data,
  };
}
export function searchsortingorder(data) {
  return {
    type: SEARCHSORTORDER,
    searchsortorder: data,
  };
}
export function allbrandslug(data) {
  return {
    type: ALLBRANDSLUG,
    allbrandslug: data,
  };
}
export function allcategoryslug(data) {
  return {
    type: ALLCATEGORYSLUG,
    allcategoryslug: data,
  };
}

export function allsubcategoryslug(data) {
  return {
    type: ALLSUBCATEGORYSLUG,
    allsubcategoryslug: data,
  };
}
export function allhigherprice(data) {
  return {
    type: ALLHIGHERPRICE,
    allhigherprice: data,
  };
}
export function alllowerprice(data) {
  return {
    type: ALLLOWERPRICE,
    alllowerprice: data,
  };
}
export function allsorttype(data) {
  return {
    type: ALLSORTTYPE,
    allsorttype: data,
  };
}
export function allsortorder(data) {
  return {
    type: ALLSORTORDER,
    allsortorder: data,
  };
}
export function lowerprice(data) {
  return {
    type: LOWERPRICE,
    lower: data,
  };
}
export function higherprice(data) {
  return {
    type: HIGHERPRICE,
    higher: data,
  };
}
export function sortstype(data) {
  return {
    type: SORTTYPE,
    sort: data,
  };
}
export function sortorder(data) {
  return {
    type: ORDER,
    order: data,
  };
}
export function casepagination(data) {
  return {
    type: PAGINATIONCASE,
    case: data,
  };
}
export function casepaginationsearch(data) {
  return {
    type: PAGINATIONCASESEARCH,
    case: data,
  };
}
export function casepaginationall(data) {
  return {
    type: PAGINATIONCASEALL,
    case: data,
  };
}
export function activepage(data) {
  return {
    type: ACTIVEPAGE,
    active: data,
  };
}
export function activepagesearch(data) {
  return {
    type: ACTIVEPAGESEARCH,
    activepagesearch: data,
  };
}
export function activepageall(data) {
  return {
    type: ACTIVEPAGEALL,
    activepageall: data,
  };
}
export function countproduct(data) {
  return {
    type: PRODUCTCOUNT,
    count: data,
  };
}
export function countproductsearch(data) {
  return {
    type: SEARCHPRODUCTCOUNT,
    count: data,
  };
}
export function countproductall(data) {
  return {
    type: ALLPRODUCTCOUNT,
    count: data,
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
  console.log("dataAtProductJs", data.cod);
  return {
    type: PRODUCTDETAIL,
    product: data,
  };
}
export function loadSimilarProducts(slug) {
  return async (dispatch) => {
    try {
      let obj = {
        slug: slug,
        limit: 8,
      };
      axiosauth
        .post(SIMILAR_PRODUCTS, obj)
        .then((response) => {
          const res = JSON.parse(response.data);
          if (res.success === true) {
            dispatch(similarproduct(res.data.products));
          } else {
            dispatch(similarproduct([]));

            console.log(res.message);
          }
        })
        .catch((error) => {
          console.log(error);
        })
        .then(() => {
          console.log("-----always executes");
        });
    } catch (e) {}
  };
}

export function loadProductDetails(slug) {
  return async (dispatch, getState) => {
    console.log("rihn", getState());

    try {
      let obj = {
        slug: getState().SLUG,
      };
      axiosauth
        .post(PRODUCT_BY_SLUG, obj)
        .then((response) => {
          const res = JSON.parse(response.data);
          if (res.success === true) {
            dispatch(productdetail(res.data.product));
            dispatch(lastviewed(res.data.product));

            function mapVariantFromResponse(res) {
              return res.availableVariants
                .map((v) => {
                  return v.selectedVariant.variant.map((e) => {
                    return {
                      name: e.parentVariant.variantName,
                      label: e.value,
                      slug: v.slug,
                    };
                  });
                })
                .flat();
            }

            function partitionByName(variantArray) {
              var obj = {};
              variantArray.forEach((e) => {
                if (obj[e.name] === undefined) {
                  obj[e.name] = [];
                }
                obj[e.name].push({
                  label: e.label,
                  value: e.slug,
                });
              });

              return obj;
            }

            function deDuplicate(obj) {
              var finalObj = {};

              Object.keys(obj).forEach((k) => {
                finalObj[k] = _getUnduplicated(obj[k]);
                // console.log('ud', k, finalObj[k]);
              });

              return finalObj;
            }

            function _getUnduplicated(arr) {
              if (arr.length > 0) {
                var idx = arr.findIndex((e) => {
                  return e.value === getState().SLUG;
                });
                if (idx === -1) {
                  idx = 0;
                }
                var preseveredEntry = arr.splice(idx, 1);
                // console.log('first',preseveredEntry);
                // eslint-disable-next-line
                var restIdx = arr
                  .filter((e) => e.slug !== getState().SLUG)
                  .forEach((e) => {
                    if (!_checkIfExist(preseveredEntry, e)) {
                      preseveredEntry.push(e);
                    }
                  });
                return preseveredEntry;
              }
              return arr;
            }

            function _checkIfExist(array, obj) {
              if (array.length > 0) {
                return array.findIndex((e) => e.label === obj.label) !== -1;
              }

              return false;
            }

            console.log(
              "jdjdj",
              deDuplicate(partitionByName(mapVariantFromResponse(res.data)))
            );
            let obj = deDuplicate(
              partitionByName(mapVariantFromResponse(res.data))
            );
            let result = Object.keys(obj).map((key, index) => ({
              name: key,
              value: obj[key],
            }));
            dispatch(variantavailable(result));
            dispatch(loadSimilarProducts(res.data.product.slug));
          } else {
            console.log(res.message);
          }
        })
        .catch((error) => {
          console.log(error);
        })
        .then(() => {
          console.log("-----always executes");
        });
    } catch (e) {}
  };
}

export function lastviewed(slug) {
  return async (dispatch, getState) => {
    var newArray = getState().LASTVIEWED.slice();
    console.log("rjha", newArray, slug);
    if (newArray.length > 0) {
      if (newArray.findIndex((x) => x.productId === slug.productId) === -1) {
        newArray.push(slug);
        dispatch(viewedlastlist(newArray.reverse()));
      }
    } else {
      newArray.push(slug);
      dispatch(viewedlastlist(newArray.reverse()));
    }
  };
}
export function loadProductReviews(slug, count) {
  return async (dispatch, getState) => {
    console.log("rihn", getState());
    try {
      let obj = {
        slug: slug,
        limit: 4,
        status: "true",
        count: parseInt(0 + count),
        // "productId":getState().SLUG
      };
      axiosauth
        .post(PRODUCT_REVIEW_URL, obj)
        .then((response) => {
          const res = JSON.parse(response.data);
          if (res.success === true) {
            dispatch(reviewcount(res.data.reviewCount));
            var newArray = getState().REVIEWS.slice();
            for (var i = 0; i < res.data.reviews.length; i++)
              newArray.push(res.data.reviews[i]);

            dispatch(productreviews(newArray));
            // setMessage(catMsg)

            // setSubDropdown(categoryUseList);
          } else {
            console.log(res.message);
          }
        })
        .catch((error) => {
          console.log(error);
        })
        .then(() => {
          console.log("-----always executes");
        });
    } catch (e) {}
  };
}
export function loadSubcategorybycategory(slug) {
  return async (dispatch, getState) => {
    console.log("rihn", getState());
    try {
      let obj = {
        slug: getState().CATSLUG,
      };
      axiosauth
        .post(SUB_CATEGORY_URL, obj)
        .then((response) => {
          const res = JSON.parse(response.data);
          if (res.success === true) {
            dispatch(subcategorylist(res.data.category.childCategories));
            // setMessage(catMsg)

            // setSubDropdown(categoryUseList);
          } else {
            console.log(res.message);
          }
        })
        .catch((error) => {
          console.log(error);
        })
        .then(() => {
          console.log("-----always executes");
        });
    } catch (e) {}
  };
}
export function loadbrand(slug) {
  return async (dispatch, getState) => {
    console.log("rihn", getState());
    try {
      let obj = {
        count: 0,
        limit: 30,
      };
      axiosauth
        .post(BRAND_URL, obj)
        .then((response) => {
          const res = JSON.parse(response.data);
          if (res.success === true) {
            dispatch(brandlist(res.data));
            // setMessage(catMsg)

            // setSubDropdown(categoryUseList);
          } else {
            console.log(res.message);
          }
        })
        .catch((error) => {
          console.log(error);
        })
        .then(() => {
          console.log("-----always executes");
        });
    } catch (e) {}
  };
}
export function searchpricefilter(lower, higher) {
  return async (dispatch, getState) => {
    try {
      let count1;
      if (getState().PAGEACTIVESEARCH === 1) {
        count1 = 0;
      } else {
        count1 = (getState().PAGEACTIVESEARCH - 1) * 12;
      }
      let obj = {
        count: count1,
        limit: 12,
        field: "max",
        filters: {
          catalogueName: getState().GLOBALTITLE,
          "category.category.slug": getState().CATEGORYSEARCHSLUG,
          "category.sub1.slug": getState().SUBCATEGORYSEARCHSLUG,
          ageGroup:
            getState().AGESEARCH.length > 0 ? getState().AGESEARCH : null,

          brand: getState().BRANDSEARCHSLUG,
          range: { price: { min: lower, max: higher } },
        },
      };
      axiosauth
        .post(PRODUCT_URL, obj)
        .then((response) => {
          let res = JSON.parse(response.data);
          if (res.success === true) {
            dispatch(searchhigherprice(higher));
            dispatch(searchlowerprice(lower));
            dispatch(countproductsearch(res.data.total));
            dispatch(casepaginationsearch(1));

            dispatch(productlist(res.data.products));
            getState().GLOBALTITLE("");
          } else {
            dispatch(countproductsearch(0));

            dispatch(productlist([]));
          }
        })
        .catch((error) => {
          console.log(error);
          // dispatch(productlist([]))
        })
        .then(() => {
          console.log("-----always executes");
        });
    } catch (e) {}
  };
}
export function allagefilter(age) {
  return async (dispatch, getState) => {
    try {
      let count1;
      if (getState().PAGEACTIVEALL === 1) {
        count1 = 0;
      } else {
        count1 = (getState().PAGEACTIVEALL - 1) * 12;
      }
      let obj = {
        count: count1,
        limit: 12,
        field: "max",
        filters: {
          "category.category.slug": getState().CATEGORYALLSLUG,
          "category.sub1.slug": getState().SUBCATEGORYALLSLUG,
          brand: getState().BRANDALLSLUG,
          ageGroup: age.length > 0 ? age : null,
          range: {
            price: {
              min: getState().LOWERPRICEALLSLUG,
              max: getState().HIGHERPRICEALLSLUG,
            },
          },
        },
      };
      axiosauth
        .post(PRODUCT_URL, obj)
        .then((response) => {
          let res = JSON.parse(response.data);
          if (res.success === true) {
            dispatch(ageGroupAll(age));

            dispatch(countproductall(res.data.total));
            dispatch(casepaginationall(1));

            dispatch(productlist(res.data.products));
          } else {
            dispatch(countproductall(0));

            dispatch(productlist([]));
          }
        })
        .catch((error) => {
          console.log(error);
          // dispatch(productlist([]))
        })
        .then(() => {
          console.log("-----always executes");
        });
    } catch (e) {}
  };
}
export function allpricefilter(lower, higher) {
  return async (dispatch, getState) => {
    try {
      let count1;
      if (getState().PAGEACTIVEALL === 1) {
        count1 = 0;
      } else {
        count1 = (getState().PAGEACTIVEALL - 1) * 12;
      }
      let obj = {
        count: count1,
        limit: 12,
        field: "max",
        filters: {
          ageGroup: getState().AGEALL.length > 0 ? getState().AGEALL : null,

          "category.category.slug": getState().CATEGORYALLSLUG,
          "category.sub1.slug": getState().SUBCATEGORYALLSLUG,
          brand: getState().BRANDALLSLUG,
          range: { price: { min: lower, max: higher } },
        },
      };
      axiosauth
        .post(PRODUCT_URL, obj)
        .then((response) => {
          let res = JSON.parse(response.data);
          if (res.success === true) {
            dispatch(allhigherprice(higher));
            dispatch(alllowerprice(lower));
            dispatch(countproductall(res.data.total));
            dispatch(casepaginationall(1));

            dispatch(productlist(res.data.products));
          } else {
            dispatch(countproductall(0));

            dispatch(productlist([]));
          }
        })
        .catch((error) => {
          console.log(error);
          // dispatch(productlist([]))
        })
        .then(() => {
          console.log("-----always executes");
        });
    } catch (e) {}
  };
}
export function agefilter(age) {
  return async (dispatch, getState) => {
    try {
      let count1;
      if (getState().PAGEACTIVE === 1) {
        count1 = 0;
      } else {
        count1 = (getState().PAGEACTIVE - 1) * 12;
      }
      let obj = {
        count: count1,
        limit: 12,
        field: "max",
        filters: {
          "category.category.slug": getState().CATSLUG,
          "category.sub1.slug": getState().SUBCATSLUG,
          brand: getState().BRASLUG,
          ageGroup: age.length > 0 ? age : null,
          range: { price: { min: getState().LOWER, max: getState().HIGHER } },
        },
      };
      axiosauth
        .post(PRODUCT_URL, obj)
        .then((response) => {
          let res = JSON.parse(response.data);
          if (res.success === true) {
            dispatch(ageGroup(age));
            dispatch(countproduct(res.data.total));

            dispatch(productlist(res.data.products));
          } else {
            dispatch(countproduct(0));

            dispatch(productlist([]));
          }
        })
        .catch((error) => {
          console.log(error);
          // dispatch(productlist([]))
        })
        .then(() => {
          console.log("-----always executes");
        });
    } catch (e) {}
  };
}
export function agefiltersearch(age) {
  return async (dispatch, getState) => {
    try {
      let count1;
      if (getState().PAGEACTIVESEARCH === 1) {
        count1 = 0;
      } else {
        count1 = (getState().PAGEACTIVESEARCH - 1) * 12;
      }
      let obj = {
        count: count1,
        limit: 12,
        field: "max",
        filters: {
          catalogueName: getState().GLOBALTITLE,
          "category.category.slug": getState().CATEGORYSEARCHSLUG,
          "category.sub1.slug": getState().SUBCATEGORYSEARCHSLUG,
          brand: getState().BRANDSEARCHSLUG,
          ageGroup: age.length > 0 ? age : null,
          range: {
            price: {
              min: getState().LOWERPRICESLUG,
              max: getState().HIGHERPRICESEARCH,
            },
          },
        },
      };
      axiosauth
        .post(PRODUCT_URL, obj)
        .then((response) => {
          let res = JSON.parse(response.data);
          if (res.success === true) {
            dispatch(ageGroupSearch(age));
            dispatch(countproduct(res.data.total));

            dispatch(productlist(res.data.products));
          } else {
            dispatch(countproduct(0));

            dispatch(productlist([]));
          }
        })
        .catch((error) => {
          console.log(error);
          // dispatch(productlist([]))
        })
        .then(() => {
          console.log("-----always executes");
        });
    } catch (e) {}
  };
}
export function pricefilter(lower, higher) {
  return async (dispatch, getState) => {
    try {
      let count1;
      if (getState().PAGEACTIVE === 1) {
        count1 = 0;
      } else {
        count1 = (getState().PAGEACTIVE - 1) * 12;
      }
      let obj = {
        count: count1,
        limit: 12,
        field: "max",
        filters: {
          "category.category.slug": getState().CATSLUG,
          "category.sub1.slug": getState().SUBCATSLUG,
          brand: getState().BRASLUG,
          ageGroup: getState().AGE.length > 0 ? getState().AGE : null,

          range: { price: { min: lower, max: higher } },
        },
      };
      axiosauth
        .post(PRODUCT_URL, obj)
        .then((response) => {
          let res = JSON.parse(response.data);
          if (res.success === true) {
            dispatch(higherprice(higher));
            dispatch(lowerprice(lower));
            dispatch(countproduct(res.data.total));

            dispatch(productlist(res.data.products));
          } else {
            dispatch(countproduct(0));

            dispatch(productlist([]));
          }
        })
        .catch((error) => {
          console.log(error);
          // dispatch(productlist([]))
        })
        .then(() => {
          console.log("-----always executes");
        });
    } catch (e) {}
  };
}
export function mostsold() {
  return async (dispatch, getState) => {
    try {
      let obj = {
        count: 0,
        limit: 8,
        field: "max",

        sortBy: {
          type: "dealCount",
          order: -1,
        },
      };
      axiosauth
        .post(PRODUCT_URL, obj)
        .then((response) => {
          let res = JSON.parse(response.data);
          if (res.success === true) {
            dispatch(soldmostlist(res.data.products));
          } else {
            dispatch(soldmostlist([]));
          }
        })
        .catch((error) => {
          console.log(error);
          // dispatch(productlist([]))
        })
        .then(() => {
          console.log("-----always executes");
        });
    } catch (e) {}
  };
}
export function mostviewed() {
  return async (dispatch, getState) => {
    try {
      let obj = {
        count: 0,
        limit: 8,
        field: "max",

        sortBy: {
          type: "views",
          order: -1,
        },
      };
      axiosauth
        .post(PRODUCT_URL, obj)
        .then((response) => {
          let res = JSON.parse(response.data);
          if (res.success === true) {
            dispatch(viewedmostlist(res.data.products));
          } else {
            dispatch(viewedmostlist([]));
          }
        })
        .catch((error) => {
          console.log(error);
          // dispatch(productlist([]))
        })
        .then(() => {
          console.log("-----always executes");
        });
    } catch (e) {}
  };
}
export function blockbusteroffers() {
  return async (dispatch, getState) => {
    try {
      let obj = {
        count: 0,
        limit: 8,
        field: "max",

        sortBy: {
          type: "discount",
          order: -1,
        },
      };
      axiosauth
        .post(PRODUCT_URL, obj)
        .then((response) => {
          let res = JSON.parse(response.data);
          if (res.success === true) {
            dispatch(blockbusterlist(res.data.products));
          } else {
            dispatch(blockbusterlist([]));
          }
        })
        .catch((error) => {
          console.log(error);
          // dispatch(productlist([]))
        })
        .then(() => {
          console.log("-----always executes");
        });
    } catch (e) {}
  };
}
export function sortproduct(lower, higher, sorttype, order) {
  return async (dispatch, getState) => {
    try {
      let count1;
      if (getState().PAGEACTIVE === 1) {
        count1 = 0;
      } else {
        count1 = (getState().PAGEACTIVE - 1) * 12;
      }
      let obj = {
        count: count1,
        limit: 12,
        field: "max",
        filters: {
          "category.category.slug": getState().CATSLUG,
          "category.sub1.slug": getState().SUBCATSLUG,
          brand: getState().BRASLUG,
          range: { price: { min: getState().LOWER, max: getState().HIGHER } },
          ageGroup: getState().AGE.length > 0 ? getState().AGE : null,
        },
        sortBy: {
          type: sorttype,
          order: order,
        },
      };
      axiosauth
        .post(PRODUCT_URL, obj)
        .then((response) => {
          let res = JSON.parse(response.data);
          if (res.success === true) {
            dispatch(sortstype(sorttype));
            dispatch(sortorder(order));
            dispatch(countproduct(res.data.total));

            dispatch(productlist(res.data.products));
            dispatch(casepagination(3));
          } else {
            dispatch(countproduct(0));

            dispatch(productlist([]));
          }
        })
        .catch((error) => {
          console.log(error);
          // dispatch(productlist([]))
        })
        .then(() => {
          console.log("-----always executes");
        });
    } catch (e) {}
  };
}
export function sortpagination(lower, higher, sorttype, order) {
  return async (dispatch, getState) => {
    try {
      let count1;
      if (getState().PAGEACTIVE === 1) {
        count1 = 0;
      } else {
        count1 = (getState().PAGEACTIVE - 1) * 12;
      }
      let obj = {
        count: count1,
        limit: 12,
        field: "max",
        filters: {
          "category.category.slug": getState().CATSLUG,
          "category.sub1.slug": getState().SUBCATSLUG,
          brand: getState().BRASLUG,
          ageGroup: getState().AGE.length > 0 ? getState().AGE : null,

          range: { price: { min: getState().LOWER, max: getState().HIGHER } },
        },
        sortBy: {
          type: getState().SORTINGTYPE,
          order: getState().SORTINGORDER,
        },
      };
      axiosauth
        .post(PRODUCT_URL, obj)
        .then((response) => {
          let res = JSON.parse(response.data);
          if (res.success === true) {
            dispatch(countproduct(res.data.total));

            dispatch(productlist(res.data.products));
            dispatch(casepagination(3));
          } else {
            dispatch(countproduct(0));

            dispatch(productlist([]));
          }
        })
        .catch((error) => {
          console.log(error);
          // dispatch(productlist([]))
        })
        .then(() => {
          console.log("-----always executes");
        });
    } catch (e) {}
  };
}
export function sortsearchproductpagination(lower, higher, sorttype, order) {
  return async (dispatch, getState) => {
    try {
      let count1;
      if (getState().PAGEACTIVESEARCH === 1) {
        count1 = 0;
      } else {
        count1 = (getState().PAGEACTIVESEARCH - 1) * 12;
      }
      let obj = {
        count: count1,
        limit: 12,
        field: "max",
        filters: {
          catalogueName: getState().GLOBALTITLE,
          "category.category.slug": getState().CATEGORYSEARCHSLUG,
          "category.sub1.slug": getState().SUBCATEGORYSEARCHSLUG,

          ageGroup:
            getState().AGESEARCH.length > 0 ? getState().AGESEARCH : null,

          brand: getState().BRANDSEARCHSLUG,
          range: {
            price: {
              min: getState().LOWERPRICESLUG,
              max: getState().HIGHERPRICESEARCH,
            },
          },
          //   "location":{
          //     "longitude":getState().LONG,
          //     "latitude":getState().LAT,
          //     "distance":1000
          // }
        },
        sortBy: {
          type: getState().SORTTYPESEARCH,
          order: getState().SORTORDERSEARCH,
        },
      };
      axiosauth
        .post(PRODUCT_URL, obj)
        .then((response) => {
          let res = JSON.parse(response.data);
          if (res.success === true) {
            dispatch(productlist(res.data.products));
            dispatch(countproductsearch(res.data.total));
          } else {
            dispatch(productlist([]));
            dispatch(countproductsearch(0));
          }
        })
        .catch((error) => {
          console.log(error);
          // dispatch(productlist([]))
        })
        .then(() => {
          console.log("-----always executes");
        });
    } catch (e) {}
  };
}
export function sortsearchproduct(lower, higher, sorttype, order) {
  return async (dispatch, getState) => {
    try {
      let count1;
      if (getState().PAGEACTIVESEARCH === 1) {
        count1 = 0;
      } else {
        count1 = (getState().PAGEACTIVESEARCH - 1) * 12;
      }
      let obj = {
        count: count1,
        limit: 12,
        field: "max",
        filters: {
          catalogueName: getState().GLOBALTITLE,
          "category.category.slug": getState().CATEGORYSEARCHSLUG,
          "category.sub1.slug": getState().SUBCATEGORYSEARCHSLUG,
          brand: getState().BRANDSEARCHSLUG,
          ageGroup:
            getState().AGESEARCH.length > 0 ? getState().AGESEARCH : null,

          range: {
            price: {
              min: getState().LOWERPRICESLUG,
              max: getState().HIGHERPRICESEARCH,
            },
          },
          //   "location":{
          //     "longitude":getState().LONG,
          //     "latitude":getState().LAT,
          //     "distance":1000
          // }
        },
        sortBy: {
          type: sorttype,
          order: order,
        },
      };
      axiosauth
        .post(PRODUCT_URL, obj)
        .then((response) => {
          let res = JSON.parse(response.data);
          if (res.success === true) {
            dispatch(searchsortingtype(sorttype));
            dispatch(searchsortingorder(order));
            dispatch(casepaginationsearch(3));

            dispatch(productlist(res.data.products));
            dispatch(countproductsearch(res.data.total));
          } else {
            dispatch(productlist([]));
            dispatch(countproductsearch(0));
          }
        })
        .catch((error) => {
          console.log(error);
          // dispatch(productlist([]))
        })
        .then(() => {
          console.log("-----always executes");
        });
    } catch (e) {}
  };
}
export function sortallproductpagination(lower, higher, sorttype, order) {
  return async (dispatch, getState) => {
    try {
      let count1;
      if (getState().PAGEACTIVEALL === 1) {
        count1 = 0;
      } else {
        count1 = (getState().PAGEACTIVEALL - 1) * 12;
      }
      let obj = {
        count: count1,
        limit: 12,
        field: "max",
        filters: {
          ageGroup: getState().AGEALL.length > 0 ? getState().AGEALL : null,

          "category.category.slug": getState().CATEGORYALLSLUG,
          "category.sub1.slug": getState().SUBCATEGORYALLSLUG,
          brand: getState().BRANDALLSLUG,
          range: {
            price: {
              min: getState().LOWERPRICEALLSLUG,
              max: getState().HIGHERPRICEALLSLUG,
            },
          },
          //   "location":{
          //     "longitude":getState().LONG,
          //     "latitude":getState().LAT,
          //     "distance":1000
          // }
        },
        sortBy: {
          type: getState().SORTTYPEALL,
          order: getState().SORTORDERALL,
        },
      };
      axiosauth
        .post(PRODUCT_URL, obj)
        .then((response) => {
          let res = JSON.parse(response.data);
          if (res.success === true) {
            dispatch(casepaginationall(3));

            dispatch(productlist(res.data.products));
            dispatch(countproductall(res.data.total));
          } else {
            dispatch(productlist([]));
            dispatch(countproductall(0));
          }
        })
        .catch((error) => {
          console.log(error);
          // dispatch(productlist([]))
        })
        .then(() => {
          console.log("-----always executes");
        });
    } catch (e) {}
  };
}
export function sortallproduct(lower, higher, sorttype, order) {
  return async (dispatch, getState) => {
    try {
      let count1;
      if (getState().PAGEACTIVEALL === 1) {
        count1 = 0;
      } else {
        count1 = (getState().PAGEACTIVEALL - 1) * 12;
      }
      let obj = {
        count: count1,
        limit: 12,
        field: "max",
        filters: {
          "category.category.slug": getState().CATEGORYALLSLUG,
          "category.sub1.slug": getState().SUBCATEGORYALLSLUG,
          brand: getState().BRANDALLSLUG,
          ageGroup: getState().AGEALL.length > 0 ? getState().AGEALL : null,

          range: {
            price: {
              min: getState().LOWERPRICEALLSLUG,
              max: getState().HIGHERPRICEALLSLUG,
            },
          },
          //   "location":{
          //     "longitude":getState().LONG,
          //     "latitude":getState().LAT,
          //     "distance":1000
          // }
        },
        sortBy: {
          type: sorttype,
          order: order,
        },
      };
      axiosauth
        .post(PRODUCT_URL, obj)
        .then((response) => {
          let res = JSON.parse(response.data);
          if (res.success === true) {
            dispatch(allsorttype(sorttype));
            dispatch(allsortorder(order));
            dispatch(casepaginationall(3));

            dispatch(productlist(res.data.products));
            dispatch(countproductall(res.data.total));
          } else {
            dispatch(productlist([]));
            dispatch(countproductall(0));
          }
        })
        .catch((error) => {
          console.log(error);
          // dispatch(productlist([]))
        })
        .then(() => {
          console.log("-----always executes");
        });
    } catch (e) {}
  };
}
export function loadProductbycategory(cslug, sslug) {
  return async (dispatch, getState) => {
    try {
      let count1;
      if (getState().PAGEACTIVE === 1) {
        count1 = 0;
      } else {
        count1 = (getState().PAGEACTIVE - 1) * 12;
      }
      let obj = {
        count: count1,
        limit: 12,
        field: "max",
        filters: {
          "category.category.slug": getState().CATSLUG,
          "category.sub1.slug": getState().SUBCATSLUG,
          brand: getState().BRASLUG,
          ageGroup: getState().AGE.length > 0 ? getState().AGE : null,

          range: { price: { min: getState().LOWER, max: getState().HIGHER } },
        },
      };
      axiosauth
        .post(PRODUCT_URL, obj)
        .then((response) => {
          let res = JSON.parse(response.data);
          if (res.success === true) {
            dispatch(casepagination(1));
            dispatch(countproduct(res.data.total));
            dispatch(productlist(res.data.products));
          } else {
            dispatch(countproduct(0));
            dispatch(productlist([]));
          }
        })
        .catch((error) => {
          console.log(error);
          // dispatch(productlist([]))
        })
        .then(() => {
          console.log("-----always executes");
        });
    } catch (e) {}
  };
}
export function searchproduct(lower, higher) {
  return async (dispatch, getState) => {
    try {
      let count1;
      if (getState().PAGEACTIVESEARCH === 1) {
        count1 = 0;
      } else {
        count1 = (getState().PAGEACTIVESEARCH - 1) * 12;
      }
      let obj = {
        count: count1,
        limit: 12,
        field: "max",
        filters: {
          catalogueName: getState().GLOBALTITLE,
          "category.category.slug": getState().CATEGORYSEARCHSLUG,
          "category.sub1.slug": getState().SUBCATEGORYSEARCHSLUG,
          brand: getState().BRANDSEARCHSLUG,
          ageGroup:
            getState().AGESEARCH.length > 0 ? getState().AGESEARCH : null,

          range: {
            price: {
              min: getState().LOWERPRICESLUG,
              max: getState().HIGHERPRICESEARCH,
            },
          },
          //   "location":{
          //     "longitude":getState().LONG,
          //     "latitude":getState().LAT,
          //     "distance":1000
          // }
        },
      };
      axiosauth
        .post(PRODUCT_URL, obj)
        .then((response) => {
          let res = JSON.parse(response.data);
          if (res.success === true) {
            dispatch(productlist(res.data.products));
            dispatch(countproductsearch(res.data.total));
            dispatch(casepaginationsearch(1));
          } else {
            dispatch(countproductsearch(0));
            dispatch(productlist([]));
          }
        })
        .catch((error) => {
          console.log(error);
          // dispatch(productlist([]))
        })
        .then(() => {
          console.log("-----always executes");
        });
    } catch (e) {}
  };
}
export function allproduct(lower, higher) {
  return async (dispatch, getState) => {
    try {
      let count1;
      if (getState().PAGEACTIVEALL === 1) {
        count1 = 0;
      } else {
        count1 = (getState().PAGEACTIVEALL - 1) * 12;
      }
      let obj = {
        count: count1,
        limit: 12,
        field: "max",
        filters: {
          ageGroup: getState().AGEALL.length > 0 ? getState().AGEALL : null,

          "category.category.slug": getState().CATEGORYALLSLUG,
          "category.sub1.slug": getState().SUBCATEGORYALLSLUG,
          brand: getState().BRANDALLSLUG,
          range: {
            price: {
              min: getState().LOWERPRICEALLSLUG,
              max: getState().HIGHERPRICEALLSLUG,
            },
          },
          //   "location":{
          //     "longitude":getState().LONG,
          //     "latitude":getState().LAT,
          //     "distance":1000
          // }
        },
      };
      axiosauth
        .post(PRODUCT_URL, obj)
        .then((response) => {
          let res = JSON.parse(response.data);
          if (res.success === true) {
            dispatch(productlist(res.data.products));
            dispatch(countproductall(res.data.total));
            dispatch(casepaginationall(1));
          } else {
            dispatch(countproductall(0));
            dispatch(productlist([]));
          }
        })
        .catch((error) => {
          console.log(error);
          // dispatch(productlist([]))
        })
        .then(() => {
          console.log("-----always executes");
        });
    } catch (e) {}
  };
}
export function searchbylocation(lower, higher) {
  return async (dispatch, getState) => {
    try {
      let obj = {
        count: 0,
        limit: 10,
        field: "max",
        filters: {
          location: {
            longitude: higher,
            latitude: lower,
            distance: 1000,
          },
        },
      };
      axiosauth
        .post(PRODUCT_URL, obj)
        .then((response) => {
          let res = JSON.parse(response.data);
          if (res.success === true) {
            dispatch(productlist(res.data.products));
          } else {
            dispatch(productlist([]));
          }
        })
        .catch((error) => {
          console.log(error);
          // dispatch(productlist([]))
        })
        .then(() => {
          console.log("-----always executes");
        });
    } catch (e) {}
  };
}
