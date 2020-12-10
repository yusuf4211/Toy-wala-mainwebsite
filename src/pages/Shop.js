import React from 'react';
// import shopList from '../wrapper/shop/ShopList';
import Layout from '../layout/LayoutOne';
// import '../style/shop.scss';

import ProductCard from '../components/others/ProductCard';

import Sidebar from '../components/others/Sidebar'
import Sorting from '../components/others/Sorting'
const Shop = () => {
    return (
        <Layout>
             <section className="pt-4">
        <div className="container">
          <div className="row">
           <Sidebar/>
            <div className="col-xxxl-10 col-xl-10 pr-sm-0">
            <Sorting/>
              <div className="row">
               <ProductCard/>
              </div>{/* row */}
              <div className="row justify-content-center mx-0">
                <nav>
                  <ul className="pagination">
                    <li className="page-item p-4">
                      <a className="page-link" href="#!" tabIndex={-1}>
                        <span className="ti-angle-left" />
                      </a>
                    </li>
                    <li className="page-item p-4">
                      <a className="page-link" href="#!">
                        <span className="ti-angle-right" />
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
