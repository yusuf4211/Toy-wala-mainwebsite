import React from 'react'
import Layout from '../layout/LayoutTwo';
// import '../style/product.scss';
import WishListCard from '../wrapper/product/WishListCard';
import { useSelector } from "react-redux";

const Wishlist = () => {
  const { WISHLIST} = useSelector(state => state);

    return (
        <Layout>
                 <div class="py-3 border-top border-light-primary bg-white">
        <div class="container">
          <div class="row">
            <nav aria-label="breadcrumb">
              <ol class="breadcrumb pl-sm-0 h5 main-heading custom-breadcrumb">
                <li class="breadcrumb-item"><a href="index.html">Home</a></li>
                <li class="breadcrumb-item active" aria-current="page">Wishlist</li>
              </ol>
            </nav>
          </div>
        </div>
      </div>
            <div>
            <WishListCard wishlist={WISHLIST} />
            </div>
        </Layout>
    )
}

export default Wishlist;
