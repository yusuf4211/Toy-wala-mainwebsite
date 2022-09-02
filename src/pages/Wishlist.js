import React, {useEffect} from 'react'
import Layout from '../layout/LayoutTwo';
// import '../style/product.scss';
import WishListCard from '../wrapper/product/WishListCard';
import { useSelector, useDispatch } from "react-redux";
import {fetchwishlists} from '../actions/wishlist'

const Wishlist = () => {
  const dispatch= useDispatch();
  const { WISHLIST} = useSelector(state => state);


  useEffect(() => {
   dispatch(fetchwishlists())
  }, [dispatch])

    return (
        <Layout>
                 <div class="py-3 border-top border-light-primary bg-white">
        <div class="container-fluid px-md-5">
          <div class="row px-md-3">
            <nav aria-label="breadcrumb">
              <ol class="breadcrumb pl-sm-0 h5 main-heading custom-breadcrumb">
                <li class="breadcrumb-item"><a href="/">Home</a></li>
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
