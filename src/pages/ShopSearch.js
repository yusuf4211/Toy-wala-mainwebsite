import React,{useEffect,useState} from 'react';
// import SList from '../wrapper/shop/ShopList';
import Layout from '../layout/LayoutOne';
// import '../style/shop.scss';
import { useSelector,useDispatch } from 'react-redux';
import '../style/css/pagination.scss';

import ProductCard from '../components/others/ProductCard';
import{searchproduct,activepagesearch,ageGroupSearch, sortsearchproductpagination,searchcategory,searchsubcategory,searchbrand,searchhigherprice,searchlowerprice,casepaginationsearch,searchsortingtype,searchsortingorder} from '../actions/product'

import Sidebar from '../components/others/SidebarSearch'
import Sorting from '../components/others/SidebarSortingAll'
import {latitude,longitude,value,title} from '../actions/product'
import { SUBDATA} from '../actions/homepage'
import {useHistory, Link } from 'react-router-dom';

import Pagination from "react-js-pagination";
const ShopSearch = () => {
  const {CATSLUG,GLOBALTITLE, SEARCHPRODUCTTOTAL,PAGINATIONSEARCH} = useSelector(state => state);

  const dispatch=useDispatch()
  const history = useHistory();
  const pageCount = new URLSearchParams(window.location.search).get('page');

  const [activePage, setActivePage] = useState(1);
  const handlePageChange = (pageNumber) => {
    dispatch(activepagesearch(pageNumber))
    let currentUrlParams = new URLSearchParams(window.location.search);
    currentUrlParams.set('page', pageNumber);
    history.push(window.location.pathname + "?" + currentUrlParams.toString());
    setActivePage(pageNumber);
    if(PAGINATIONSEARCH===1)
    dispatch(searchproduct())
    if(PAGINATIONSEARCH===3)
    dispatch(sortsearchproductpagination())
  }
  useEffect(() => {
    dispatch(activepagesearch(parseInt(pageCount)))

    setActivePage(parseInt(pageCount));
    if(PAGINATIONSEARCH===1)
    dispatch(searchproduct())
    if(PAGINATIONSEARCH===3)
    dispatch(sortsearchproductpagination())
  }, [dispatch,pageCount,PAGINATIONSEARCH]);

  useEffect(() => {
    // dispatch(loadSubData())
    return () => {
      dispatch(title(null))

      dispatch(searchcategory(null))
      dispatch(searchsubcategory(null))
      dispatch(searchbrand(null))
      dispatch(SUBDATA([]))
      dispatch(casepaginationsearch(1))
      dispatch(ageGroupSearch([]))
      dispatch(searchsortingtype(null))
      dispatch(searchsortingorder(1))
      dispatch(searchhigherprice(1000000))
      dispatch(searchlowerprice(0))
      dispatch(latitude(null))
      dispatch(longitude(null))
      dispatch(value(null))
     
    };
  }, [dispatch]);
    return (
        <Layout>
             <section className="pt-4">

             <div class="py-3 bg-white">
              <div class="container">
                <div class="row">
                  <nav aria-label="breadcrumb">
                    <ol class="breadcrumb pl-sm-0 main-heading custom-breadcrumb">
                      
                      <li onClick={()=>dispatch(title(null))} class="breadcrumb-item"><Link to="/">Home</Link></li>
                      {window.location.href.includes("shopall")?( <li style={{textTransform:"capitalize"}} className="breadcrumb-item active" aria-current="page">Search</li>):( <li style={{textTransform:"capitalize"}} className="breadcrumb-item active" aria-current="page">{GLOBALTITLE!==null?"STORE":CATSLUG}</li>)}
                    </ol>
                  </nav>
                </div>
              </div>
            </div>


        <div className="container">
          <div className="row">
           <Sidebar/>
            <div className="col-xxxl-10 col-xl-10 pr-sm-0">
            <Sorting/>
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
                    totalItemsCount={SEARCHPRODUCTTOTAL}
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

export default ShopSearch;
