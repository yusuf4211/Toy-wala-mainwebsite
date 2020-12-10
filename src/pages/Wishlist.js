import React from 'react'
import Layout from '../layout/LayoutTwo';
// import '../style/product.scss';
import WishListCard from '../wrapper/product/WishListCard';

const Wishlist = () => {
    return (
        <Layout>
            <div>
                <WishListCard />
            </div>
        </Layout>
    )
}

export default Wishlist;
