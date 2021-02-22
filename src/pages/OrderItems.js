import React,{useState} from 'react';
// import shopList from '../wrapper/shop/ShopList';
import ReactStars from "react-rating-stars-component";

import '../style/css/custom.css'



const OrderItems = ({items}) => {

  
 
  const ratingChanged1 = (newRating) => {
    console.log("new Update Rating", newRating);
    setUpdateRating({ ...updateRating, rating1: newRating });
  };
  // eslint-disable-next-line
  const [updateRating, setUpdateRating] = useState({
    review1: "",
    rating1: 0,
  });
 
    return (
        <div className="col-12">
                    {items && items.length > 0
                              ? items.map((value, index) => {
                                return (
                                    <div className=" pt-3" >
                                    <div className="card card-body border-0 bg-white p-0">
                                      <div className="row col-xl-11 px-0">
                                        <div className="col-md-20 col-12 py-sm-3 pb-3 d-md-flex justify-content-center align-items-center">
                                          <div className="img-holder product-image d-flex">
                          {console.log("djjd",value.productId.productCatalogue)}
                                          {value.productId.productCatalogue!==undefined&&value.productId.productCatalogue.imageUrls[0]?(                                     <img src={value.productId.productCatalogue.imageUrls[0].url} alt="" className="img-fluid w-100" />
):(                                     <img src="/assets/images/no-image.jpg" alt="" className="img-fluid w-100" />
)}
                                            {/* <img src="assets/images/product/organic-green-tea.png" alt="" className="img-fluid w-100" /> */}
                                            </div>
                                        </div>
                                        <div className="col-md-20 col-9 py-md-3 py-1 d-md-flex justify-content-center align-items-center">
                                          <div className="col-12 text-right px-0">
                                            <p className="font-weight-medium text-center mb-0">{value.productId.productCatalogue.name}</p>
                                            <p className="text-gray"><span className="text-gray d-block text-uppercase">  <small> 
                                                {value.productId.selectedVariant.variant[0]?value.productId.selectedVariant.variant[0].parentVariant.variantName:""}
                                                  {value.productId.selectedVariant.variant[0]?"-":""}
                                              {value.productId.selectedVariant.variant[0]?value.productId.selectedVariant.variant[0].value:""}</small><br></br>
                                              <small>{value.productId.selectedVariant.variant[1]?" "+value.productId.selectedVariant.variant[1].parentVariant.variantName:""}
                                              {value.productId.selectedVariant.variant[1]?"-":""}
                                              {value.productId.selectedVariant.variant[1]?value.productId.selectedVariant.variant[1].value:""}</small>{value.productId.selectedVariant.variant[1]?(<br></br>):null}
                                            <small> {value.productId.selectedVariant.variant[2]?" "+value.productId.selectedVariant.variant[2].parentVariant.variantName:""}
                                              {value.productId.selectedVariant.variant[2]?"-":""}
                                              {value.productId.selectedVariant.variant[2]?value.selectedVariant.variant[2].value:""}</small>{value.productId.selectedVariant.variant[2]?(<br></br>):null}</span></p>
                                          </div>
                                        </div>
                                        <div className="col-md-20 col-auto order-4 order-md-3 py-sm-3 mb-3 py-1 d-flex justify-content-center align-items-center text-right">
                                          <p  className="font-weight-medium text-light-success ">₹<span>{value.price}</span><span className="text-gray ml-1">x {value.quantity}</span></p>
                                        </div>
                                        <div className="col-lg-20 col order-5 order-md-4 py-md-3 pl-md-3 pl-sm-0 py-2 d-md-flex justify-content-center align-items-center">
                                          <div  className="mb-4 pb-2">
                                           {/* {value.isCancelled===true&&value.isDelivered===false?"Cancelled":"" }
                                           {value.isCancelled===true&&value.isDelivered===false?"Cancelled":"" }
                                          Ordered */}

                                          <div className="ratting-star">
                                          <ReactStars
                                            count={5}
                                            value={updateRating.rating1}
                                            onChange={ratingChanged1}
                                            size={24}
                                            activeColor="#ffd700"
                                          />
                                        </div>


                                          </div>
                                        </div>
                                        <div  className="col-lg-20 col-md-auto col-auto order-3 order-md-6 py-md-3 mb-3 p-0 d-md-flex justify-content-center align-items-center">
                                          <button  className="review-button text-warning text-uppercase mb-3" type="button" data-toggle="collapse" data-target="#view-detail1-review1" aria-expanded="false" aria-controls="view-detail1-review1">WRITE A REVIEW</button>
                                        </div>
                                      </div>
                                      <div className="row">
                                        <div className="col-12">
                                          <div className="col">
                                            <div className="collapse" id="view-detail1-review1">
                          
                                              <form action>
                                              <div className="row">
                                      <div className="star-box ml-4">
                                        <span>Your rating:</span>
                                        <div className="ratting-star">
                                          <ReactStars
                                            count={5}
                                            value={updateRating.rating1}
                                            onChange={ratingChanged1}
                                            size={24}
                                            activeColor="#ffd700"
                                          />
                                        </div>
                                      </div>
                                      </div>
                                                <textarea value={updateRating.review1} required={true} onChange={(e)=>    setUpdateRating({ ...updateRating, review1: e.target.value })
} name id rows={2} className="form-control bg-light-gray border-0" placeholder="Type  Here.." defaultValue={""} />
                                                <div className="text-right col-12">
                                                  <button data-dismiss="collapse" className="btn btn-sm my-3 btn-outline-primary">Cancel</button> &nbsp;
                                                  <button data-dismiss="collapse" className="btn btn-sm my-3 btn-primary">Submit</button>
                                                </div>
                                              </form>
                                            </div>
                                          </div>
                                        </div>
                                      </div>
                                    
                                   
                                    </div>
                                  </div>
                                )
                              })
                              : (    <div>
                                 
                                </div>    )}
           
     
      </div>
    )
}

export default OrderItems;
