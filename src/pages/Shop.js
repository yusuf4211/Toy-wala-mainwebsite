import React, { useState, useEffect } from "react";
// import shopList from '../wrapper/shop/ShopList';
import Layout from "../layout/LayoutOne";
import "../style/css/pagination.scss";
import ProductCard from "../components/others/ProductCard";
import { useSelector, useDispatch } from "react-redux";
import { subcategoryslug } from "../actions/homepage";

import {
  loadProductbycategory,
  activepage,
  sortpagination,
  higherprice,
  lowerprice,
  casepagination,
  sortstype,
  ageGroup,
  sortorder,
} from "../actions/product";

import Sidebar from "../components/others/Sidebar";
import Sorting from "../components/others/Sorting";
import { useHistory, Link } from "react-router-dom";

import Pagination from "react-js-pagination";
const Shop = () => {
  const {
    SUBCATSLUG,
    CATSLUG,
    GLOBALTITLE,
    PRODUCTTOTAL,
    PAGINATION,
    authenticated,
  } = useSelector((state) => state);
  const history = useHistory();
  const pageCount = new URLSearchParams(window.location.search).get("page");
  const dispatch = useDispatch();

  const [activePage, setActivePage] = useState(1);
  const handlePageChange = (pageNumber) => {
    dispatch(activepage(pageNumber));
    let currentUrlParams = new URLSearchParams(window.location.search);
    currentUrlParams.set("page", pageNumber);
    history.push(window.location.pathname + "?" + currentUrlParams.toString());
    setActivePage(pageNumber);
    if (PAGINATION === 1) dispatch(loadProductbycategory());
    if (PAGINATION === 3) dispatch(sortpagination());
    window.scrollTo(0, 0);
  };
  useEffect(() => {
    dispatch(activepage(parseInt(pageCount)));

    setActivePage(parseInt(pageCount));
    if (PAGINATION === 1) dispatch(loadProductbycategory());
    if (PAGINATION === 3) dispatch(sortpagination());
  }, [dispatch, pageCount, PAGINATION]);
  useEffect(() => {
    window.scrollTo(0, 0);

    return () => {
      dispatch(subcategoryslug(null));
      dispatch(higherprice(1000000));
      dispatch(lowerprice(0));
      dispatch(casepagination(1));
      dispatch(ageGroup([]));
      dispatch(sortstype(null));
      dispatch(sortorder(1));
    };
  }, [dispatch]);
  return (
    <Layout>
      <section className="pt-4">
        {/* {console.log("rihan",SUBCATSLUG.replaceAll("-"," ").replace(/\d/g,''))} */}

        <div class=" bg-white">
          <div class="container-fluid px-md-5">
            <div class="row">
              <nav aria-label="breadcrumb">
                <ol class="breadcrumb pl-sm-0 main-heading custom-breadcrumb">
                  <li class="breadcrumb-item">
                    <Link to="/">Home</Link>
                  </li>
                  {CATSLUG ? (
                    <li
                      class="breadcrumb-item  text-capitalize"
                      aria-current="page"
                    >
                      <Link
                        to={{
                          pathname: authenticated
                            ? process.env.PUBLIC_URL +
                              "/toyvala-shop/" +
                              CATSLUG +
                              "?page=1"
                            : process.env.PUBLIC_URL +
                              "/shop/" +
                              CATSLUG +
                              "?page=1",
                        }}
                      >
                        {CATSLUG.replaceAll("-", " ").replace(/\d/g, "")}
                      </Link>
                    </li>
                  ) : null}
                  {SUBCATSLUG ? (
                    <li
                      class="breadcrumb-item  text-capitalize"
                      aria-current="page"
                    >
                      <Link
                        to={{
                          pathname: authenticated
                            ? process.env.PUBLIC_URL +
                              "/toyvala-shop/" +
                              CATSLUG +
                              "/" +
                              SUBCATSLUG +
                              "?page=1"
                            : process.env.PUBLIC_URL +
                              "/shop/" +
                              CATSLUG +
                              "/" +
                              SUBCATSLUG +
                              "?page=1",
                        }}
                      >
                        {SUBCATSLUG.replaceAll("-", " ").replace(/\d/g, "")}
                      </Link>
                    </li>
                  ) : null}

                  {GLOBALTITLE !== null &&
                  CATSLUG === null &&
                  SUBCATSLUG === null ? (
                    <li
                      class="breadcrumb-item active text-capitalize"
                      aria-current="page"
                    >
                      STORE  
                    </li>
                  ) : null}
                </ol>
              </nav>
            </div>
          </div>
        </div>

        <div className="container-fluid px-md-5">
          <div className="row">
            <Sidebar />
            <div className="col-xxxl-10 col-xl-10 ">
              <Sorting />
              <div className="row">
                <ProductCard />
              </div>
              {/* row */}

              {/* {console.log(PRODUCTTOTAL, "alsdkjflaskdfjlkasdjflkasdjflasdkfj")}

              {(PRODUCTTOTAL.length >= 12 ) ? ("hi"):("hello")}
               */}
              <div className="row justify-content-center mx-0">
                <div
                  className="pro-pagination-style active text-center mt-100 "
                  style={{ display: "flex" }}
                >
                  {" "}
                  <Pagination
                    activePage={activePage}
                    itemsCountPerPage={12}
                    totalItemsCount={PRODUCTTOTAL}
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
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Shop;
