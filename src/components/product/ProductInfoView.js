import React, { useState,useRef}   from 'react';
import '../../style/css/plugins.css'

import { useToasts } from 'react-toast-notifications';
import {Link} from 'react-router-dom';

import '../../style/css/custom.css';
import '../../style/css/product.scss';

import { useSelector,useDispatch } from "react-redux";
import {deletewishlist} from '../../actions/wishlist'
import {addcart,fetchbuynowslug,fetchbuynowquantity,buynowcart} from '../../actions/cart';
import {Redirect} from 'react-router-dom';
import {productdetail,similarproduct} from '../../actions/product'

const ProductInfoView = () => {
  const { PRODUCTBYSLUG,authenticated,WISHLIST,AVAILABLEVARIANTS} = useSelector(state => state);
  const [quantityCount, setQuantityCount] = useState(1);
  const [redirect, setRedirect] = useState(false);
  const myRefname = useRef(null);
  const handleClick = () => {
    // myRefname.current.focus();
    myRefname.current.dispatchEvent(
      new MouseEvent('click', {
        view: window,
        bubbles: true,
        cancelable: true,
        buttons: 1,
      }),
    );
  }
  const { addToast } = useToasts();
  const dispatch=useDispatch()
  const addToWishlist = (productId, addToast) => {
    if(authenticated===true)
    dispatch(deletewishlist([productId], addToast));
    else
    {
      addToast("Please Login", { appearance: "error", autoDismiss: true });
      handleClick()
    
    
    }

  };
  const addToCart = (productId, addToast) => {
    if(authenticated===true)
    dispatch(addcart(productId,1, addToast));
    else
    {
      addToast("Please Login", { appearance: "error", autoDismiss: true });
      handleClick()
    
    
    }

  };

  if (redirect === true) {
    return <Redirect to={process.env.PUBLIC_URL + `/buynow`}/>
  }


    return (
      <div className="col-lg-7 p-lg-5 p-4">
      <div className="product-view-details">
        <h5 style={{marginTop:window.innerWidth<=1000?"":"-48px"}} className="product-name text-capitalize" id="product-name">
            {PRODUCTBYSLUG!==null?(PRODUCTBYSLUG.catalogueName):""}
        </h5>
        <p className="text-gray">By Toyvala</p><br/>
        <p className="text-gray">Product MRP: <span className="cross"><span> ₹</span>{PRODUCTBYSLUG!==null?(PRODUCTBYSLUG.mrp):""}</span></p>
        <p>Offer price:
          <span><span>₹</span>{PRODUCTBYSLUG!==null?PRODUCTBYSLUG.price:""}</span> 
          <small>(you save ₹{PRODUCTBYSLUG!==null?(PRODUCTBYSLUG.mrp-PRODUCTBYSLUG.price):""}) </small>
        </p>

            <div class="mt-4">
                <p class="mb-2">Variants</p>
                {/* <small> {PRODUCTBYSLUG!==null&&PRODUCTBYSLUG.selectedVariant.variant[0]?PRODUCTBYSLUG.selectedVariant.variant[0].parentVariant.variantName:""}
                    {PRODUCTBYSLUG.selectedVariant.variant[0]?"-":""}
                {PRODUCTBYSLUG.selectedVariant.variant[0]?PRODUCTBYSLUG.selectedVariant.variant[0].value:""}</small><br></br>
                <small>{PRODUCTBYSLUG.selectedVariant.variant[1]?" "+PRODUCTBYSLUG.selectedVariant.variant[1].parentVariant.variantName:""}
                {PRODUCTBYSLUG.selectedVariant.variant[1]?"-":""}
                {PRODUCTBYSLUG.selectedVariant.variant[1]?PRODUCTBYSLUG.selectedVariant.variant[1].value:""}</small>{PRODUCTBYSLUG.selectedVariant.variant[1]?(<br></br>):null}
               <small> {PRODUCTBYSLUG.selectedVariant.variant[2]?" "+PRODUCTBYSLUG.selectedVariant.variant[2].parentVariant.variantName:""}
                {PRODUCTBYSLUG.selectedVariant.variant[2]?"-":""}
                {PRODUCTBYSLUG.selectedVariant.variant[2]?PRODUCTBYSLUG.selectedVariant.variant[2].value:""}</small>{PRODUCTBYSLUG.selectedVariant.variant[2]?(<br></br>):null} */}
            </div>
       
            {AVAILABLEVARIANTS && AVAILABLEVARIANTS.length > 0
          ? AVAILABLEVARIANTS.map((value, index) => {
            console.log("array Array 1----->",value);
            if (index === 10000) {
              return (
                <p>Select Value</p>
              );
            }
            else {
              return (
               <>
                 <Link to={{ pathname: process.env.PUBLIC_URL + "/product-details/" + value.slug }}>                                 

                <span  onClick={()=>{
                                    dispatch(productdetail(null))
                                    dispatch(similarproduct([]))
                                   }} style={{
                   height: "60px",
                   width: "40px",
                   paddingLeft:"10px",
                   marginTop:"10px",
                   paddingRight:"10px",
                   paddingTop:"6px",
                   paddingBottom:"6px",
                   fontSize:"12px",
                  //  fontFamily: "auto",
                   whiteSpace: "nowrap",
                  //  textTransform: "capitalize",
                   cursor: "pointer",
                   textAlign: "center",
                   marginBottom: "30px",
                   marginRight: "5px",
                   border: PRODUCTBYSLUG.slug===value.slug ? ("2px solid #e56c25") : "1px solid rgb(0, 0, 0,0.7)"
                }}>
                  {value.selectedVariant.variant[0]?(value.selectedVariant.variant[0].parentVariant.variantName):null}
                  {value.selectedVariant.variant[0]?("-"):null}
                  {value.selectedVariant.variant[0]?(value.selectedVariant.variant[0].value):null}
                
                  {value.selectedVariant.variant[1]?(","):null}
                  {value.selectedVariant.variant[1]?(value.selectedVariant.variant[1].parentVariant.variantName):null}
                  {value.selectedVariant.variant[1]?("-"):null}
                  {value.selectedVariant.variant[1]?(value.selectedVariant.variant[1].value):null}
                  {value.selectedVariant.variant[2]?",":null}

                  {value.selectedVariant.variant[2]?(value.selectedVariant.variant[2].parentVariant.variantName):null}
                  {value.selectedVariant.variant[2]?("-"):null}
                  {value.selectedVariant.variant[2]?(value.selectedVariant.variant[2].value):null}
                  </span>
                </Link>
                </>
              );
            }
          })
          : null}


       
   

              <div className='pro-details-quality'>
          <div className='cart-plus-minus'>
            <button
              onClick={() =>
                setQuantityCount(quantityCount > 1 ? quantityCount - 1 : 1)
              }
              className='dec qtybutton'
            >
              -
            </button>
            <input
              className='cart-plus-minus-box'
              type='text'
              value={quantityCount}
              readOnly
            />
            <button
              onClick={() => setQuantityCount(quantityCount + 1)}
              className='inc qtybutton'
            >
              +
            </button>
          </div>
          </div>


        <div className="pt-sm-5 pt-4 row mx-lg-0">
          <div className="col-lg-4 col-md-6 col-max-xs-6 col-max-xxs-12 order-md-1 px-lg-0 mb-sm-4 mb-3">
            <button 
            onClick={()=>{
                if(authenticated===false)
                {
                  addToast("Please Login", { appearance: "error", autoDismiss: true });
                  handleClick()
                }
                else{
                 dispatch(fetchbuynowslug(PRODUCTBYSLUG._id))
                 dispatch(fetchbuynowquantity(quantityCount))
                 dispatch(buynowcart())
                 setRedirect(true)
                }
              }}
            
             className="btn btn-primary text-uppercase button-padding">
             Buy Now
            </button>
          </div>
          <div className="col-lg-5 col-md-6 col-max-xs-6 col-max-xxs-12 order-md-3 px-lg-0 mb-sm-4 mb-3">
            <span onClick={()=>addToCart(PRODUCTBYSLUG._id,addToast)} className="btn button-padding btn-outline-primary text-uppercase">
            {/* <span onClick={()=>addToCart(PRODUCTBYSLUG._id,addToast)} className="btn btn-block px-xl-5 py-md-3 btn-outline-primary text-uppercase"> */}
              <span className="fas fa-shopping-cart mr-2" style={{marginTop:'12px'}} /> Add to Cart</span>
          </div>
          <div className="col-lg-6 col-md-6 col-max-xs-12 order-md-2 px-lg-0 mb-sm-4 mb-3">
            <span onClick={()=>addToWishlist(PRODUCTBYSLUG.productId,addToast)} className="btn btn-block px-xl-5 py-md-3 text-warning text-uppercase">
            { WISHLIST.findIndex(
                (x) => x.productId === PRODUCTBYSLUG.productId
              )===-1?(<i className="ti-heart mr-2" />):(<i className="fa fa-heart mr-2" />)}
            
            Add to Wishlist</span>
          </div>
       
        </div>
      </div>
      <button  style={{display:"none"}}   ref={myRefname} class="btn btns rounded-0 nav-link d-flex align-items-center login-signup-tab-open" data-toggle="modal" href="#login-signup-modal" aria-expanded="false" aria-controls="login-signup-modal-title" data-href="#login">
            </button>
    </div>
    )
}

export default ProductInfoView
