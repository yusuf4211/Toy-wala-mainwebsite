import {
  PRODUCTLISTDATA,
  SUBCATEGORYLIST,
  BRANDLIST,
  SEARCHGLOBALTITLE,
  PRODUCTSLUG,
  PRODUCTDETAIL, LATITUDE,
  LONGITUDE,
  SIMILARPRODUCTS,
  VALUE,
  BLOCKBUSTERLIST,
  MOSTSOLDLIST,
  MOSTVIEWEDLIST,
  PRODUCTREVIEWS,
  LASTVIEWEDLIST,
  ACTIVEPAGE,
  PRODUCTCOUNT,
  PAGINATIONCASE,
  ORDER,
  HIGHERPRICE,
  LOWERPRICE,
  SORTTYPE,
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
  ACTIVEPAGEALL,
  ACTIVEPAGESEARCH,
  SEARCHPRODUCTCOUNT,
  ALLPRODUCTCOUNT,
  PAGINATIONCASESEARCH,
  PAGINATIONCASEALL,
  AGEGROUP,
  AGEGROUPSEARCH,
  AGEGROUPALL,
  VARIANTAVAILABLE,
  PRODUCTREVIEWSCOUNT
} from '../constants/types';

export function GLOBALTITLE(state = null, action) {
  switch (action.type) {
    case SEARCHGLOBALTITLE:
      return action.global;
    default:
      return state;
  }
}

export function REVIEWCOUNT(state = null, action) {
  switch (action.type) {
    case PRODUCTREVIEWSCOUNT:
      return action.product;
    default:
      return state;
  }
}
export function AVAILABLEVARIANTS(state = [], action) {
  switch (action.type) {
    case VARIANTAVAILABLE:
      return action.product;
    default:
      return state;
  }
}
export function AGE(state = [], action) {
  switch (action.type) {
    case AGEGROUP:
      return action.product;
    default:
      return state;
  }
}
export function AGESEARCH(state = [], action) {
  switch (action.type) {
    case AGEGROUPSEARCH:
      return action.product;
    default:
      return state;
  }
}
export function AGEALL(state = [], action) {
  switch (action.type) {
    case AGEGROUPALL:
      return action.product;
    default:
      return state;
  }
}
export function BRANDSEARCHSLUG(state = null, action) {
  switch (action.type) {
    case SEARCHBRANDSLUG:
      return action.searchbrand;
    default:
      return state;
  }
}

export function CATEGORYSEARCHSLUG(state = null, action) {
  switch (action.type) {
    case SEARCHCATEGORYSLUG:
      return action.searchcategory;
    default:
      return state;
  }
}
export function SUBCATEGORYSEARCHSLUG(state = null, action) {
  switch (action.type) {
    case SEARCHSUBCATEGORYSLUG:
      return action.searchsubcategory;
    default:
      return state;
  }
}
export function LOWERPRICESLUG(state = 0, action) {
  switch (action.type) {
    case SEARCHLOWERPRICE:
      return action.searchlowerprice;
    default:
      return state;
  }
}
export function HIGHERPRICESEARCH(state = 1000000, action) {
  switch (action.type) {
    case SEARCHHIGHERPRICE:
      return action.searchhigherprice;
    default:
      return state;
  }
}
export function SORTTYPESEARCH(state = null, action) {
  switch (action.type) {
    case SEARCHSORTTYPE:
      return action.searchsorttype;
    default:
      return state;
  }
}
export function SORTORDERSEARCH(state = 1, action) {
  switch (action.type) {
    case SEARCHSORTORDER:
      return action.searchsortorder;
    default:
      return state;
  }
}

//allstart
export function BRANDALLSLUG(state = null, action) {
  switch (action.type) {
    case ALLBRANDSLUG:
      return action.allbrandslug;
    default:
      return state;
  }
}

export function CATEGORYALLSLUG(state = null, action) {
  switch (action.type) {
    case ALLCATEGORYSLUG:
      return action.allcategoryslug;
    default:
      return state;
  }
}
export function SUBCATEGORYALLSLUG(state = null, action) {
  switch (action.type) {
    case ALLSUBCATEGORYSLUG:
      return action.allsubcategoryslug;
    default:
      return state;
  }
}
export function LOWERPRICEALLSLUG(state = 0, action) {
  switch (action.type) {
    case ALLLOWERPRICE:
      return action.alllowerprice;
    default:
      return state;
  }
}
export function HIGHERPRICEALLSLUG(state = 1000000, action) {
  switch (action.type) {
    case ALLHIGHERPRICE:
      return action.allhigherprice;
    default:
      return state;
  }
}
export function SORTTYPEALL(state = null, action) {
  switch (action.type) {
    case ALLSORTTYPE:
      return action.allsorttype;
    default:
      return state;
  }
}
export function SORTORDERALL(state = 1, action) {
  switch (action.type) {
    case ALLSORTORDER:
      return action.allsortorder;
    default:
      return state;
  }
}



export function PAGEACTIVESEARCH(state = 1, action) {
  switch (action.type) {
    case ACTIVEPAGESEARCH:
      return action.activepagesearch;
    default:
      return state;
  }
}

export function PAGEACTIVEALL(state = 1, action) {
  switch (action.type) {
    case ACTIVEPAGEALL:
      return action.activepageall;
    default:
      return state;
  }
}

export function PAGEACTIVE(state = 1, action) {
  switch (action.type) {
    case ACTIVEPAGE:
      return action.active;
    default:
      return state;
  }
}
export function SORTINGORDER(state = 1, action) {
  switch (action.type) {
    case ORDER:
      return action.order;
    default:
      return state;
  }
}

export function HIGHER(state = 1000000, action) {
  switch (action.type) {
    case HIGHERPRICE:
      return action.higher;
    default:
      return state;
  }
}
export function LOWER(state = 0, action) {
  switch (action.type) {
    case LOWERPRICE:
      return action.lower;
    default:
      return state;
  }
}
export function SORTINGTYPE(state = null, action) {
  switch (action.type) {
    case SORTTYPE:
      return action.sort;
    default:
      return state;
  }
}
export function PAGINATION(state = 1, action) {
  switch (action.type) {
    case PAGINATIONCASE:
      return action.case;
    default:
      return state;
  }
}
export function PAGINATIONSEARCH(state = 1, action) {
  switch (action.type) {
    case PAGINATIONCASESEARCH:
      return action.case;
    default:
      return state;
  }
}
export function PAGINATIONALL(state = 1, action) {
  switch (action.type) {
    case PAGINATIONCASEALL:
      return action.case;
    default:
      return state;
  }
}
export function SEARCHPRODUCTTOTAL(state = 0, action) {
  switch (action.type) {
    case SEARCHPRODUCTCOUNT:
      return action.count;
    default:
      return state;
  }
}
export function ALLPRODUCTTOTAL(state = 0, action) {
  switch (action.type) {
    case ALLPRODUCTCOUNT:
      return action.count;
    default:
      return state;
  }
}
export function PRODUCTTOTAL(state = 0, action) {
  switch (action.type) {
    case PRODUCTCOUNT:
      return action.count;
    default:
      return state;
  }
}
export function BLOCKBUSTER(state = [], action) {
  switch (action.type) {
    case BLOCKBUSTERLIST:
      return action.product;
    default:
      return state;
  }
}
export function LASTVIEWED(state = [], action) {
  switch (action.type) {
    case LASTVIEWEDLIST:
      return action.product;
    default:
      return state;
  }
}
export function MOSTSOLD(state = [], action) {
  switch (action.type) {
    case MOSTSOLDLIST:
      return action.product;
    default:
      return state;
  }
}
export function MOSTVIEWED(state = [], action) {
  switch (action.type) {
    case MOSTVIEWEDLIST:
      return action.product;
    default:
      return state;
  }
}
export function LAT(state = null, action) {
  switch (action.type) {
    case LATITUDE:
      return action.lat;
    default:
      return state;
  }
}
export function LONG(state = null, action) {
  switch (action.type) {
    case LONGITUDE:
      return action.long;
    default:
      return state;
  }
}
export function VAL(state = null, action) {
  switch (action.type) {
    case VALUE:
      return action.val;
    default:
      return state;
  }
}
export function REVIEWS(state = [], action) {
  switch (action.type) {
    case PRODUCTREVIEWS:
      return action.review;
    default:
      return state;
  }
}
export function PRODUCTSIMILAR(state = [], action) {
  switch (action.type) {
    case SIMILARPRODUCTS:
      return action.product;
    default:
      return state;
  }
}
export function PRODUCTLIST(state = [], action) {
  switch (action.type) {
    case PRODUCTLISTDATA:
      return action.product;
    default:
      return state;
  }
}
export function SLUG(state = [], action) {
  switch (action.type) {
    case PRODUCTSLUG:
      return action.slug;
    default:
      return state;
  }
}
export function BRAND(state = [], action) {
  switch (action.type) {
    case BRANDLIST:
      return action.brand;
    default:
      return state;
  }
}
export function PRODUCTBYSLUG(state = null, action) {
  switch (action.type) {
    case PRODUCTDETAIL:
      return action.product;
    default:
      return state;
  }
}
export function SUBCATEGORY(state = [], action) {
  switch (action.type) {
    case SUBCATEGORYLIST:
      return action.subcategory;
    default:
      return state;
  }
}



