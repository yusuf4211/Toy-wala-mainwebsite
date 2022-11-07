import React from 'react'
// import WishListCardView from '../../components/product/WishListCardView';
// import '../../style/product.scss';
import {deletewishlist} from '../../actions/wishlist'
import { useToasts } from 'react-toast-notifications';
import { useDispatch } from "react-redux";
import {addcart} from '../../actions/cart';
import {Link} from 'react-router-dom';
import {productdetail,similarproduct} from '../../actions/product'
import{allcategoryslug,allsubcategoryslug,allbrandslug,allhigherprice,alllowerprice,casepaginationall,allsorttype,allsortorder} from '../../actions/product'
import { Redirect} from 'react-router-dom';

const WishListCard = ({wishlist}) => {
  const { addToast } = useToasts();
  const dispatch=useDispatch()

  const addToWishlist = (productId, addToast) => {
    dispatch(deletewishlist([productId], addToast));
  };
  const addToCart = (productId, addToast) => {
    dispatch(addcart(productId,1, addToast));
  };
  const [redirect, setRedirect] = React.useState(false);

  if (redirect === true) {
    return <Redirect to={process.env.PUBLIC_URL + `/shopall?page=1`}/>
  }
    return (
        <section className="pt-4 px-lg-5 px-md-4 px-3">
        <div className="container-fluid pb-4 px-md-0 pl-sm-3">
          <h5>My Wishlist</h5>
        </div>
      {wishlist.length===0?(  <div className="container-fluid">
          <div className="row justify-content-center">
            <div className="col-auto my-3">
              <div className="card text-center bg-white border-0">
                <div className="empty-wishlist-img">
                  <img src="assets/images/icons/empty-wishlist.png" alt="" className="img-cat" />                </div>
                <div className="card-body pt-1">
                  <p className="text-gray">Empty Wishlist!</p>
                  <span onClick={()=>{
                      dispatch(allcategoryslug(null))
                      dispatch(allsubcategoryslug(null))
                      dispatch(allbrandslug(null))
                      dispatch(allhigherprice(1000000))
                      dispatch(alllowerprice(0))
                      dispatch(casepaginationall(1))

                      dispatch(allsorttype(null))
                      dispatch(allsortorder(1))
                      setRedirect(true)
                    }} className="btn customButton mt-2">Start Shopping</span>
                </div>
              </div>
            </div>
          </div>
        </div>):null}
      
           <div className="container-fluid wishlist">
           {wishlist && wishlist.length > 0? (
                                  <div className="row wishlist-card-titles d-none d-md-flex">
                                  <div className="col-md-20 py-3 d-md-flex justify-content-center align-items-center">
                                    <div className="font-weight-medium">Product Image</div>
                                  </div>
                                  <div className="col-md-20 py-3 d-md-flex justify-content-center align-items-center">
                                    <div className="font-weight-medium">Product Name</div>
                                  </div>
                                  <div className="col-md-20 py-3 d-md-flex justify-content-center align-items-center">
                                    <div className="font-weight-medium">Unit Price</div>
                                  </div>
                                  <div className="col-lg-20 col-md col-auto py-3 d-md-flex justify-content-center align-items-center">
                                    <div className="font-weight-medium">Add to Cart</div>
                                  </div>
                                  <div className="col-lg-20 col-auto py-3 d-md-flex justify-content-center align-items-center">
                                    <div className="font-weight-medium">Delete</div>
                                  </div>
                                </div>
                                )
                              
                              : (    <div>
                                  
                                </div>    )} 
          <div className="row">
          {wishlist && wishlist.length > 0
                              ? wishlist.map((value, index) => {
                                return (
                                  <div className="wishlist-card col-md-12 col-sm-6 py-3">
              <div className="row wishlist-card-body py-md-3 py-3">
                <div className="col-md-20 col-12 py-sm-3 pb-3 d-md-flex justify-content-center align-items-center">
                  <div className="img-holder product-image d-flex">
                    {/* <img src="assets/images/product/aashirwad-atta.png" alt="" className="img-fluid w-100" /> */}
                    {value.productCatalogue!==null && (value.productCatalogue.imageUrls[0] || value.selectedVariant.imageUrls[0]) ?(   
                        <Link to={{ pathname: process.env.PUBLIC_URL + "/product-details/" + value.slug }}>                                 
                       <img style={{cursor:"pointer"}} onClick={()=>{
                                    dispatch(productdetail(null))
                                    dispatch(similarproduct([]))
                                   }} src={value.selectedVariant && value.selectedVariant.imageUrls.length>0 ? value.selectedVariant.imageUrls[0].url : value.productCatalogue.imageUrls[0].url} alt="" className="img-fluid w-100" />
                       </Link>
):( 
  <Link  to={{ pathname: process.env.PUBLIC_URL + "/product-details/" + value.slug }}>                                 

  <img style={{cursor:"pointer"}}  onClick={()=>{
                                    dispatch(productdetail(null))
                                    dispatch(similarproduct([]))
                                   }} src="/assets/images/no-image.jpg" alt="" className="img-fluid w-100" />
  </Link>
)}
                    </div>
                </div>
     
                <div style={{cursor:"pointer"}} onClick={()=>{
                                    dispatch(productdetail(null))
                                    dispatch(similarproduct([]))
                                   }} className="col-md-20 col-9 py-md-3 py-1 d-md-flex justify-content-center align-items-center">
                                                     <Link  to={{ pathname: process.env.PUBLIC_URL + "/product-details/" + value.slug }}>                                 

                  <div className="col-12 text-md-center px-0 text-capitalize">
                    <p className="font-weight-medium mb-0">{value.productCatalogue!==null?(value.productCatalogue.name):null}</p>
                    <p className="text-gray">  <small> {value.selectedVariant.variant[0]?value.selectedVariant.variant[0].parentVariant.variantName:""}
                    {value.selectedVariant.variant[0]?"-":""}
                {value.selectedVariant.variant[0]?value.selectedVariant.variant[0].value:""}</small><br></br>
                <small>{value.selectedVariant.variant[1]?" "+value.selectedVariant.variant[1].parentVariant.variantName:""}
                {value.selectedVariant.variant[1]?"-":""}
                {value.selectedVariant.variant[1]?value.selectedVariant.variant[1].value:""}</small>{value.selectedVariant.variant[1]?(<br></br>):null}
               <small> {value.selectedVariant.variant[2]?" "+value.selectedVariant.variant[2].parentVariant.variantName:""}
                {value.selectedVariant.variant[2]?"-":""}
                {value.selectedVariant.variant[2]?value.selectedVariant.variant[2].value:""}</small>{value.selectedVariant.variant[2]?(<br></br>):null}</p>
                  </div>
                  </Link>

                </div>

                <div className="col-md-20 col-auto order-4 order-md-3 py-sm-3 py-1 d-flex justify-content-center align-items-center">
                  <p className="font-weight-medium text-light-success">₹<span>{value.price}</span></p>
                </div>
                {value.stock===0?( <div className="col-lg-20 col order-5 order-md-4 py-md-3 pl-md-3 pl-sm-0 py-1 d-md-flex justify-content-center align-items-center">
                <p style={{color:"red"}}>Out Of Stock </p>
                </div>):( <div className="col-lg-20 col order-5 order-md-4 py-md-3 pl-md-3 pl-sm-0 py-1 d-md-flex justify-content-center align-items-center">
                  <button  onClick={()=>addToCart(value._id,addToast)} className="btn btn-outline-primary btn-block px-md-3 px-2">Add to cart</button>
                </div>)}
               
                <div className="col-lg-20 col-md-auto col-auto order-3 order-md-6 py-md-3 p-0 d-md-flex justify-content-center align-items-center">
                  <button onClick={()=>addToWishlist(value.productId,addToast)} className="btn text-warning"><i className="fas fa-trash-alt" /></button>
                </div>
              </div>
            </div>
           
                                )
                              })
                              : (    <div>
                                 
                                </div>    )}
           
         
          </div>
        </div>
        <div className="container-fluid my-md-5 my-4">
          <di className="row justify-content-end">
            <div className="col-auto pr-md-0">
              {/* <button className="btn btn-primary px-sm-5">Continue Shopping</button> */}
            </div>
          </di>
        </div>
      </section>
    )
}

export default WishListCard;
