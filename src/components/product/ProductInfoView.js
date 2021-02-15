import React, {useEffect}   from 'react';

import { useToasts } from 'react-toast-notifications';

import '../../style/css/custom.css';
import { useSelector,useDispatch } from "react-redux";
import {deletewishlist} from '../../actions/wishlist'
import {addcart} from '../../actions/cart';
import {Link} from 'react-router-dom';

const ProductInfoView = () => {
  const { PRODUCTBYSLUG,authenticated,WISHLIST} = useSelector(state => state);
  console.log("PRODUCTBYSLUG --->",PRODUCTBYSLUG)
  const { addToast } = useToasts();
  const dispatch=useDispatch()
  const addToWishlist = (productId, addToast) => {
    if(authenticated===true)
    dispatch(deletewishlist([productId], addToast));
    else
    addToast("Please Login", { appearance: "error", autoDismiss: true });

  };
  const addToCart = (productId, addToast) => {
    if(authenticated===true)
    dispatch(addcart(productId,1, addToast));
    else
    addToast("Please Login", { appearance: "error", autoDismiss: true });

  };

  useEffect(() => {
   if(PRODUCTBYSLUG !== null){
     
   }
  }, [PRODUCTBYSLUG]);

    return (
      <div className="col-lg-7 p-lg-5 p-4">
      <div className="product-view-details">
        <h5 className="product-name" id="product-name">
            {PRODUCTBYSLUG!==null?(PRODUCTBYSLUG.catalogueName):""}
        </h5>
        <p className="text-gray">By {PRODUCTBYSLUG!==null?(" "+PRODUCTBYSLUG.postedBy.owner):""}</p><br/>
        <p className="text-gray">Product MRP: <span className="cross"><span> ₹</span>{PRODUCTBYSLUG!==null?(PRODUCTBYSLUG.mrp):""}</span></p>
        <p>Offer price:
          <span><span>₹</span>{PRODUCTBYSLUG!==null?PRODUCTBYSLUG.price:""}</span> 
          <small>(you save ₹{PRODUCTBYSLUG!==null?(PRODUCTBYSLUG.mrp-PRODUCTBYSLUG.price):""}) </small>
        </p>

            <div>
                <p class="mb-2">variants</p>
                <small> {PRODUCTBYSLUG!==null&&PRODUCTBYSLUG.selectedVariant.variant[0]?PRODUCTBYSLUG.selectedVariant.variant[0].parentVariant.variantName:""}
                    {PRODUCTBYSLUG.selectedVariant.variant[0]?"-":""}
                {PRODUCTBYSLUG.selectedVariant.variant[0]?PRODUCTBYSLUG.selectedVariant.variant[0].value:""}</small><br></br>
                <small>{PRODUCTBYSLUG.selectedVariant.variant[1]?" "+PRODUCTBYSLUG.selectedVariant.variant[1].parentVariant.variantName:""}
                {PRODUCTBYSLUG.selectedVariant.variant[1]?"-":""}
                {PRODUCTBYSLUG.selectedVariant.variant[1]?PRODUCTBYSLUG.selectedVariant.variant[1].value:""}</small>{PRODUCTBYSLUG.selectedVariant.variant[1]?(<br></br>):null}
               <small> {PRODUCTBYSLUG.selectedVariant.variant[2]?" "+PRODUCTBYSLUG.selectedVariant.variant[2].parentVariant.variantName:""}
                {PRODUCTBYSLUG.selectedVariant.variant[2]?"-":""}
                {PRODUCTBYSLUG.selectedVariant.variant[2]?PRODUCTBYSLUG.selectedVariant.variant[2].value:""}</small>{PRODUCTBYSLUG.selectedVariant.variant[2]?(<br></br>):null}
            </div>
       
       
       
       {/* <div>
                 <p class="mb-2">Available Sizes</p>
                <div class="btn-group-toggle custom-radio-btn" data-toggle="buttons">
                  <label class="btn">
                    <input type="radio" name="options" id="option1" autocomplete="off" checked/> 5 Kg
                  </label>
                  <label class="btn">
                    <input type="radio" name="options" id="option2" autocomplete="off"/> 10 Kg
                  </label>
                </div>
              </div> */}
        <div className="pt-sm-5 pt-4 row mx-lg-0">
          <div className="col-lg-6 col-md-6 col-max-xs-6 col-max-xxs-12 order-md-1 px-lg-0 mb-sm-4 mb-3">
            <Link to="/" className="btn btn-block px-xl-5 btn-primary text-uppercase">Buy Now</Link>
          </div>
          <div className="col-lg-6 col-md-6 col-max-xs-6 col-max-xxs-12 order-md-3 px-lg-0 mb-sm-4 mb-3">
            <span onClick={()=>addToCart(PRODUCTBYSLUG._id,addToast)} className="btn btn-block px-xl-5 btn-outline-primary text-uppercase"><span className="fas fa-shopping-cart" /> Add to Cart</span>
          </div>
          <div className="col-lg-6 col-md-6 col-max-xs-12 order-md-2 px-lg-0 mb-sm-4 mb-3">
            <span onClick={()=>addToWishlist(PRODUCTBYSLUG.productId,addToast)} className="btn btn-block px-xl-5 text-warning text-uppercase">
            { WISHLIST.findIndex(
                (x) => x.productId === PRODUCTBYSLUG.productId
              )===-1?(<i className="ti-heart" />):(<i className="fa fa-heart" />)}
            
            Add to Wishlist</span>
          </div>
        </div>
      </div>
    </div>
    )
}

export default ProductInfoView
