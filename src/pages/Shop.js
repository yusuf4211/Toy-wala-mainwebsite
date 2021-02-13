import React from 'react';
// import shopList from '../wrapper/shop/ShopList';
import Layout from '../layout/LayoutOne';
// import '../style/shop.scss';
// import {Link} from 'react-router-dom';
import ProductCard from '../components/others/ProductCard';

import Sidebar from '../components/others/Sidebar'
import Sorting from '../components/others/Sorting'
// import {  useSelector } from "react-redux";
const Shop = () => {

  // const {
  //   CATSLUG,GLOBALTITLE
  //     } = useSelector((state) => state);


    return (
        <Layout>
       
             <section className="pt-0">
        <div className="container-fluid px-md-5 mx-sm-3">

        {/* <div class="row">
            <nav aria-label="breadcrumb">
              <ol class="breadcrumb h5 custom-breadcrumb">
                <li class="breadcrumb-item"><Link to="/">Home</Link></li>
                <li class="breadcrumb-item active" aria-current="page">{GLOBALTITLE!==null?"STORE":CATSLUG}</li>
              </ol>
            </nav>
          </div> */}


          <div className="row">
           <Sidebar/>
            <div className="col-xxxl-10 col-xl-10 pr-sm-0">
            <Sorting/>
              <div className="row">
               <ProductCard/>
              </div>{/* row */}
              <div class="row justify-content-center mx-0">
                  <nav>
                    <ul class="pagination">
                      <li class="page-item p-4">
                        <a class="page-link" href="#!" tabindex="-1">
                          <span class="ti-angle-left"></span>
                        </a>
                      </li>
                      <li class="page-item p-4">
                        <a class="page-link" href="#!">
                          <span class="ti-angle-right"></span>
                        </a>
                      </li>
                    </ul>
                  </nav>
                </div>
            </div>{/* col */}
          </div>{/* row */}
        </div>
      </section>
        </Layout>
    )
}

export default Shop;
