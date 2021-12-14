import React,{useEffect,useState} from 'react';
// import SList from '../wrapper/shop/ShopList';
import Layout from '../layout/LayoutOne';
// import '../style/shop.scss';
import { useSelector,useDispatch } from 'react-redux';
import '../style/css/pagination.scss';

import ProductCard from '../components/others/ProductCard';
import{allproduct,activepageall,ageGroupAll, sortallproductpagination,allcategoryslug,allsubcategoryslug,allbrandslug,allhigherprice,alllowerprice,casepaginationall,allsorttype,allsortorder} from '../actions/product'

import SidebarAll from '../components/others/SidebarAll'
import SidebarSorting from '../components/others/SidebarSorting1'
import {title,latitude,longitude,value} from '../actions/product'
// import {loadSubData} from '../actions/homepage'
import {useHistory, Link } from 'react-router-dom';

import Pagination from "react-js-pagination";
import { SUBDATA } from '../actions/homepage';
const ShopAll = () => {
  const {CATSLUG,GLOBALTITLE, ALLPRODUCTTOTAL
,PAGINATIONALL} = useSelector(state => state);

  const dispatch=useDispatch()
  const history = useHistory();
  const pageCount = new URLSearchParams(window.location.search).get('page');

  const [activePage, setActivePage] = useState(1);
  const handlePageChange = (pageNumber) => {
    dispatch(activepageall(pageNumber))
    let currentUrlParams = new URLSearchParams(window.location.search);
    currentUrlParams.set('page', pageNumber);
    history.push(window.location.pathname + "?" + currentUrlParams.toString());
    setActivePage(pageNumber);
    if(PAGINATIONALL===1)
    dispatch(allproduct())
    if(PAGINATIONALL===3)
    dispatch(sortallproductpagination())
    window.scrollTo(0,0)

  }
  useEffect(() => {
    dispatch(activepageall(parseInt(pageCount)))

    setActivePage(parseInt(pageCount));
    if(PAGINATIONALL===1)
    dispatch(allproduct())
    if(PAGINATIONALL===3)
    dispatch(sortallproductpagination())
  }, [dispatch,pageCount,PAGINATIONALL]);

  useEffect(() => {
    window.scrollTo(0,0)
    // dispatch(loadSubData())
    return () => {
      dispatch(allcategoryslug(null))
                      dispatch(allsubcategoryslug(null))
                      dispatch(allbrandslug(null))
                      dispatch(allhigherprice(1000000))
                      dispatch(alllowerprice(0))
                      dispatch(casepaginationall(1))
                      dispatch(ageGroupAll([]))
                      dispatch(SUBDATA([]))
                      dispatch(allsorttype(null))
                      dispatch(allsortorder(1))
      dispatch(title(null))
      dispatch(latitude(null))
      dispatch(longitude(null))
      dispatch(value(null))
     
    };
  }, [dispatch]);
    return (
        <Layout>
             <section className="pt-4">

             <div class="bg-white">
              <div class="container-fluid px-md-5">
                <div class="row">
                  <nav aria-label="breadcrumb">
                    <ol class="breadcrumb pl-sm-0 main-heading custom-breadcrumb">
                      <li class="breadcrumb-item"><Link to="/">Home</Link></li>
                      {window.location.href.includes("shopall")?( <li style={{textTransform:"capitalize"}} className="breadcrumb-item active" aria-current="page">ALL</li>):( <li style={{textTransform:"capitalize"}} className="breadcrumb-item active" aria-current="page">{GLOBALTITLE!==null?"STORE":CATSLUG}</li>)}
                    </ol>
                  </nav>
                </div>
              </div>
            </div>

        <div className="container-fluid px-md-5">
          <div className="row">
           <SidebarAll/>
            <div className="col-xxxl-10 col-xl-10 ">
            <SidebarSorting/>
              <div className="row">
               <ProductCard/>
              </div>{/* row */}
              <div className="row justify-content-center mx-0">
              <div
                  className="pro-pagination-style active text-center mt-100"
                  style={{ display: "flex" }}
                >
                  {" "}
                  <Pagination
                    activePage={activePage}
                    itemsCountPerPage={12}
                    totalItemsCount={  ALLPRODUCTTOTAL
}
                    pageRangeDisplayed={5}
                    disabledClass={true}
                    hideDisabled={true}
                    onChange={handlePageChange}
                    hideFirstLastPages={true}

                    pageContainerClass="mb-0 mt-0"
                    pagePrevText="«"
                    pageNextText="»"
                  //   onChange={}
                  />
                </div>
              
              </div>
            </div>{/* col */}
          </div>{/* row */}
        </div>
      </section>
        </Layout>
    )
}

export default ShopAll;
