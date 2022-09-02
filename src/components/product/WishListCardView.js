import React from 'react';
import '../../style/product.scss';
import { Link } from 'react-router-dom';

const WishListCardView = () => {
    return (
        <>

            <div className="col-md-3 my-5">
                <div className="wish-image">
                    <Link>
                        <img alt="" src="/assets/icons/Wishlist/Deleteicon.svg" className="delteIcon_Image"/>
                    </Link>
                    <Link to="/product-details">
                        <img src="/assets/images/wish1.png" alt="" />
                    </Link>

                </div>
                <div className="wish-wrap">
                    <div className="wish-card-size-chart">
                        size chart
                    </div>
                    <div className="wish-card">
                        Move to Bag
                    </div>
                </div>
                <div className="wish-title-price">
                    <p>Grey Ombre Kingsize Bedsheet <span>INR 1699</span></p>
                </div>
            </div>
        </>
    )
}

export default WishListCardView;
