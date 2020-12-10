import React, { useEffect } from 'react';


import { useSelector} from 'react-redux';

const ProductCard = () => {
    const { PRODUCTLIST} = useSelector(state => state);
    console.log("rohna",PRODUCTLIST)
 
    useEffect(()=>{
      
        // fetchAPI();
     },[PRODUCTLIST])
        return (
        <>
            <div className="col-xxl-3 col-lg-4 col-md-6 col-sm-6 py-3">
                  <div className="card product product-item">
                    <div className="d-flex justify-content-end align-items-center">
                      <span className="sprite-icon icon-delivery-van-warning w-20p mr-2" />
                      <div className="product-small">Standard: 2hrs</div>
                    </div>
                    <div className="product-img">
                      <a href="product.html"><img src="assets/images/product/aashirwad-atta.png" alt="" className="img-fluid" /></a>
                    </div>
                    <div className="rating d-flex align-items-center pb-2 mb-1">
                      <span className="badge px-2 py-1">
                        <span className="font-weight-medium"><i className="fas fa-star mr-1" />4.2</span>
                      </span>
                      <span className="text-gray ml-2">1,112 ratings</span>
                    </div>
                    <div className="d-flex justify-content-between pt-2">
                      <a href="product.html" className="product-name">Aashirwaad aata<br /> <small>1kg</small></a>
                      <div><span className="badge badge-info">-10%</span></div>
                    </div>
                    <div className="d-flex justify-content-between align-items-end pb-2">
                      <div className="product-price">
                        <span><i className="fas fa-rupee-sign" /> 250</span>
                        <span className="mx-2 cross pl-2"><span>₹</span>280</span>
                      </div>
                      <div className="col px-0">
                        <a href="saaaaaaaaa#" className="btn btn-outline-primary btn-sm d-block px-0 rounded-pill add-to-cart-btn">Add to Cart</a>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="col-xxl-3 col-lg-4 col-md-6 col-sm-6 py-3">
                  <div className="card product product-item">
                    <div className="d-flex justify-content-end align-items-center">
                      <span className="sprite-icon icon-delivery-van-warning w-20p mr-2" />
                      <div className="product-small">Standard: 2hrs</div>
                    </div>
                    <div className="product-img">
                      <a href="product.html"><img src="assets/images/product/aashirwad-atta.png" alt="" className="img-fluid" /></a>
                    </div>
                    <div className="rating d-flex align-items-center pb-2 mb-1">
                      <span className="badge px-2 py-1">
                        <span className="font-weight-medium"><i className="fas fa-star mr-1" />4.2</span>
                      </span>
                      <span className="text-gray ml-2">1,112 ratings</span>
                    </div>
                    <div className="d-flex justify-content-between pt-2">
                      <a href="product.html" className="product-name">Aashirwaad aata<br /> <small>1kg</small></a>
                      <div><span className="badge badge-info">-10%</span></div>
                    </div>
                    <div className="d-flex justify-content-between align-items-end pb-2">
                      <div className="product-price">
                        <span><i className="fas fa-rupee-sign" /> 250</span>
                        <span className="mx-2 cross pl-2"><span>₹</span>280</span>
                      </div>
                      <div className="col px-0">
                        <a href="asssssssss#" className="btn btn-outline-primary btn-sm d-block px-0 rounded-pill add-to-cart-btn">Add to Cart</a>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="col-xxl-3 col-lg-4 col-md-6 col-sm-6 py-3">
                  <div className="card product product-item">
                    <div className="d-flex justify-content-end align-items-center">
                      <span className="sprite-icon icon-delivery-van-warning w-20p mr-2" />
                      <div className="product-small">Standard: 2hrs</div>
                    </div>
                    <div className="product-img">
                      <a href="product.html"><img src="assets/images/product/aashirwad-atta.png" alt="" className="img-fluid" /></a>
                    </div>
                    <div className="rating d-flex align-items-center pb-2 mb-1">
                      <span className="badge px-2 py-1">
                        <span className="font-weight-medium"><i className="fas fa-star mr-1" />4.2</span>
                      </span>
                      <span className="text-gray ml-2">1,112 ratings</span>
                    </div>
                    <div className="d-flex justify-content-between pt-2">
                      <a href="product.html" className="product-name">Aashirwaad aata<br /> <small>1kg</small></a>
                      <div><span className="badge badge-info">-10%</span></div>
                    </div>
                    <div className="d-flex justify-content-between align-items-end pb-2">
                      <div className="product-price">
                        <span><i className="fas fa-rupee-sign" /> 250</span>
                        <span className="mx-2 cross pl-2"><span>₹</span>280</span>
                      </div>
                      <div className="col px-0">
                        <a href="assssssss#" className="btn btn-outline-primary btn-sm d-block px-0 rounded-pill add-to-cart-btn">Add to Cart</a>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="col-xxl-3 col-lg-4 col-md-6 col-sm-6 py-3">
                  <div className="card product product-item">
                    <div className="d-flex justify-content-end align-items-center">
                      <span className="sprite-icon icon-delivery-van-warning w-20p mr-2" />
                      <div className="product-small">Standard: 2hrs</div>
                    </div>
                    <div className="product-img">
                      <a href="product.html"><img src="assets/images/product/aashirwad-atta.png" alt="" className="img-fluid" /></a>
                    </div>
                    <div className="rating d-flex align-items-center pb-2 mb-1">
                      <span className="badge px-2 py-1">
                        <span className="font-weight-medium"><i className="fas fa-star mr-1" />4.2</span>
                      </span>
                      <span className="text-gray ml-2">1,112 ratings</span>
                    </div>
                    <div className="d-flex justify-content-between pt-2">
                      <a href="product.html" className="product-name">Aashirwaad aata<br /> <small>1kg</small></a>
                      <div><span className="badge badge-info">-10%</span></div>
                    </div>
                    <div className="d-flex justify-content-between align-items-end pb-2">
                      <div className="product-price">
                        <span><i className="fas fa-rupee-sign" /> 250</span>
                        <span className="mx-2 cross pl-2"><span>₹</span>280</span>
                      </div>
                      <div className="col px-0">
                        <a href="asssssss#" className="btn btn-outline-primary btn-sm d-block px-0 rounded-pill add-to-cart-btn">Add to Cart</a>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="col-xxl-3 col-lg-4 col-md-6 col-sm-6 py-3">
                  <div className="card product product-item">
                    <div className="d-flex justify-content-end align-items-center">
                      <span className="sprite-icon icon-delivery-van-warning w-20p mr-2" />
                      <div className="product-small">Standard: 2hrs</div>
                    </div>
                    <div className="product-img">
                      <a href="product.html"><img src="assets/images/product/aashirwad-atta.png" alt="" className="img-fluid" /></a>
                    </div>
                    <div className="rating d-flex align-items-center pb-2 mb-1">
                      <span className="badge px-2 py-1">
                        <span className="font-weight-medium"><i className="fas fa-star mr-1" />4.2</span>
                      </span>
                      <span className="text-gray ml-2">1,112 ratings</span>
                    </div>
                    <div className="d-flex justify-content-between pt-2">
                      <a href="product.html" className="product-name">Aashirwaad aata<br /> <small>1kg</small></a>
                      <div><span className="badge badge-info">-10%</span></div>
                    </div>
                    <div className="d-flex justify-content-between align-items-end pb-2">
                      <div className="product-price">
                        <span><i className="fas fa-rupee-sign" /> 250</span>
                        <span className="mx-2 cross pl-2"><span>₹</span>280</span>
                      </div>
                      <div className="col px-0">
                        <a href="sdddddddd#" className="btn btn-outline-primary btn-sm d-block px-0 rounded-pill add-to-cart-btn">Add to Cart</a>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="col-xxl-3 col-lg-4 col-md-6 col-sm-6 py-3">
                  <div className="card product product-item">
                    <div className="d-flex justify-content-end align-items-center">
                      <span className="sprite-icon icon-delivery-van-warning w-20p mr-2" />
                      <div className="product-small">Standard: 2hrs</div>
                    </div>
                    <div className="product-img">
                      <a href="product.html"><img src="assets/images/product/aashirwad-atta.png" alt="" className="img-fluid" /></a>
                    </div>
                    <div className="rating d-flex align-items-center pb-2 mb-1">
                      <span className="badge px-2 py-1">
                        <span className="font-weight-medium"><i className="fas fa-star mr-1" />4.2</span>
                      </span>
                      <span className="text-gray ml-2">1,112 ratings</span>
                    </div>
                    <div className="d-flex justify-content-between pt-2">
                      <a href="product.html" className="product-name">Aashirwaad aata<br /> <small>1kg</small></a>
                      <div><span className="badge badge-info">-10%</span></div>
                    </div>
                    <div className="d-flex justify-content-between align-items-end pb-2">
                      <div className="product-price">
                        <span><i className="fas fa-rupee-sign" /> 250</span>
                        <span className="mx-2 cross pl-2"><span>₹</span>280</span>
                      </div>
                      <div className="col px-0">
                        <a href="saaaaaaaa#" className="btn btn-outline-primary btn-sm d-block px-0 rounded-pill add-to-cart-btn">Add to Cart</a>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="col-xxl-3 col-lg-4 col-md-6 col-sm-6 py-3">
                  <div className="card product product-item">
                    <div className="d-flex justify-content-end align-items-center">
                      <span className="sprite-icon icon-delivery-van-warning w-20p mr-2" />
                      <div className="product-small">Standard: 2hrs</div>
                    </div>
                    <div className="product-img">
                      <a href="product.html"><img src="assets/images/product/aashirwad-atta.png" alt="" className="img-fluid" /></a>
                    </div>
                    <div className="rating d-flex align-items-center pb-2 mb-1">
                      <span className="badge px-2 py-1">
                        <span className="font-weight-medium"><i className="fas fa-star mr-1" />4.2</span>
                      </span>
                      <span className="text-gray ml-2">1,112 ratings</span>
                    </div>
                    <div className="d-flex justify-content-between pt-2">
                      <a href="product.html" className="product-name">Aashirwaad aata<br /> <small>1kg</small></a>
                      <div><span className="badge badge-info">-10%</span></div>
                    </div>
                    <div className="d-flex justify-content-between align-items-end pb-2">
                      <div className="product-price">
                        <span><i className="fas fa-rupee-sign" /> 250</span>
                        <span className="mx-2 cross pl-2"><span>₹</span>280</span>
                      </div>
                      <div className="col px-0">
                        <a href="asssssssss#" className="btn btn-outline-primary btn-sm d-block px-0 rounded-pill add-to-cart-btn">Add to Cart</a>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="col-xxl-3 col-lg-4 col-md-6 col-sm-6 py-3">
                  <div className="card product product-item">
                    <div className="d-flex justify-content-end align-items-center">
                      <span className="sprite-icon icon-delivery-van-warning w-20p mr-2" />
                      <div className="product-small">Standard: 2hrs</div>
                    </div>
                    <div className="product-img">
                      <a href="product.html"><img src="assets/images/product/aashirwad-atta.png" alt="" className="img-fluid" /></a>
                    </div>
                    <div className="rating d-flex align-items-center pb-2 mb-1">
                      <span className="badge px-2 py-1">
                        <span className="font-weight-medium"><i className="fas fa-star mr-1" />4.2</span>
                      </span>
                      <span className="text-gray ml-2">1,112 ratings</span>
                    </div>
                    <div className="d-flex justify-content-between pt-2">
                      <a href="product.html" className="product-name">Aashirwaad aata<br /> <small>1kg</small></a>
                      <div><span className="badge badge-info">-10%</span></div>
                    </div>
                    <div className="d-flex justify-content-between align-items-end pb-2">
                      <div className="product-price">
                        <span><i className="fas fa-rupee-sign" /> 250</span>
                        <span className="mx-2 cross pl-2"><span>₹</span>280</span>
                      </div>
                      <div className="col px-0">
                        <a href="asssssssss#" className="btn btn-outline-primary btn-sm d-block px-0 rounded-pill add-to-cart-btn">Add to Cart</a>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="col-xxl-3 col-lg-4 col-md-6 col-sm-6 py-3">
                  <div className="card product product-item">
                    <div className="d-flex justify-content-end align-items-center">
                      <span className="sprite-icon icon-delivery-van-warning w-20p mr-2" />
                      <div className="product-small">Standard: 2hrs</div>
                    </div>
                    <div className="product-img">
                      <a href="product.html"><img src="assets/images/product/aashirwad-atta.png" alt="" className="img-fluid" /></a>
                    </div>
                    <div className="rating d-flex align-items-center pb-2 mb-1">
                      <span className="badge px-2 py-1">
                        <span className="font-weight-medium"><i className="fas fa-star mr-1" />4.2</span>
                      </span>
                      <span className="text-gray ml-2">1,112 ratings</span>
                    </div>
                    <div className="d-flex justify-content-between pt-2">
                      <a href="product.html" className="product-name">Aashirwaad aata<br /> <small>1kg</small></a>
                      <div><span className="badge badge-info">-10%</span></div>
                    </div>
                    <div className="d-flex justify-content-between align-items-end pb-2">
                      <div className="product-price">
                        <span><i className="fas fa-rupee-sign" /> 250</span>
                        <span className="mx-2 cross pl-2"><span>₹</span>280</span>
                      </div>
                      <div className="col px-0">
                        <a href="saaaaaaaaa#" className="btn btn-outline-primary btn-sm d-block px-0 rounded-pill add-to-cart-btn">Add to Cart</a>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="col-xxl-3 col-lg-4 col-md-6 col-sm-6 py-3">
                  <div className="card product product-item">
                    <div className="d-flex justify-content-end align-items-center">
                      <span className="sprite-icon icon-delivery-van-warning w-20p mr-2" />
                      <div className="product-small">Standard: 2hrs</div>
                    </div>
                    <div className="product-img">
                      <a href="product.html"><img src="assets/images/product/aashirwad-atta.png" alt="" className="img-fluid" /></a>
                    </div>
                    <div className="rating d-flex align-items-center pb-2 mb-1">
                      <span className="badge px-2 py-1">
                        <span className="font-weight-medium"><i className="fas fa-star mr-1" />4.2</span>
                      </span>
                      <span className="text-gray ml-2">1,112 ratings</span>
                    </div>
                    <div className="d-flex justify-content-between pt-2">
                      <a href="product.html" className="product-name">Aashirwaad aata<br /> <small>1kg</small></a>
                      <div><span className="badge badge-info">-10%</span></div>
                    </div>
                    <div className="d-flex justify-content-between align-items-end pb-2">
                      <div className="product-price">
                        <span><i className="fas fa-rupee-sign" /> 250</span>
                        <span className="mx-2 cross pl-2"><span>₹</span>280</span>
                      </div>
                      <div className="col px-0">
                        <a href="assssssss#" className="btn btn-outline-primary btn-sm d-block px-0 rounded-pill add-to-cart-btn">Add to Cart</a>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="col-xxl-3 col-lg-4 col-md-6 col-sm-6 py-3">
                  <div className="card product product-item">
                    <div className="d-flex justify-content-end align-items-center">
                      <span className="sprite-icon icon-delivery-van-warning w-20p mr-2" />
                      <div className="product-small">Standard: 2hrs</div>
                    </div>
                    <div className="product-img">
                      <a href="product.html"><img src="assets/images/product/aashirwad-atta.png" alt="" className="img-fluid" /></a>
                    </div>
                    <div className="rating d-flex align-items-center pb-2 mb-1">
                      <span className="badge px-2 py-1">
                        <span className="font-weight-medium"><i className="fas fa-star mr-1" />4.2</span>
                      </span>
                      <span className="text-gray ml-2">1,112 ratings</span>
                    </div>
                    <div className="d-flex justify-content-between pt-2">
                      <a href="product.html" className="product-name">Aashirwaad aata<br /> <small>1kg</small></a>
                      <div><span className="badge badge-info">-10%</span></div>
                    </div>
                    <div className="d-flex justify-content-between align-items-end pb-2">
                      <div className="product-price">
                        <span><i className="fas fa-rupee-sign" /> 250</span>
                        <span className="mx-2 cross pl-2"><span>₹</span>280</span>
                      </div>
                      <div className="col px-0">
                        <a href="assssss#" className="btn btn-outline-primary btn-sm d-block px-0 rounded-pill add-to-cart-btn">Add to Cart</a>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="col-xxl-3 col-lg-4 col-md-6 col-sm-6 py-3">
                  <div className="card product product-item">
                    <div className="d-flex justify-content-end align-items-center">
                      <span className="sprite-icon icon-delivery-van-warning w-20p mr-2" />
                      <div className="product-small">Standard: 2hrs</div>
                    </div>
                    <div className="product-img">
                      <a href="product.html"><img src="assets/images/product/aashirwad-atta.png" alt="" className="img-fluid" /></a>
                    </div>
                    <div className="rating d-flex align-items-center pb-2 mb-1">
                      <span className="badge px-2 py-1">
                        <span className="font-weight-medium"><i className="fas fa-star mr-1" />4.2</span>
                      </span>
                      <span className="text-gray ml-2">1,112 ratings</span>
                    </div>
                    <div className="d-flex justify-content-between pt-2">
                      <a href="product.html" className="product-name">Aashirwaad aata<br /> <small>1kg</small></a>
                      <div><span className="badge badge-info">-10%</span></div>
                    </div>
                    <div className="d-flex justify-content-between align-items-end pb-2">
                      <div className="product-price">
                        <span><i className="fas fa-rupee-sign" /> 250</span>
                        <span className="mx-2 cross pl-2"><span>₹</span>280</span>
                      </div>
                      <div className="col px-0">
                        <a href="asssssss#" className="btn btn-outline-primary btn-sm d-block px-0 rounded-pill add-to-cart-btn">Add to Cart</a>
                      </div>
                    </div>
                  </div>
                </div>

        </>
    )
}

export default ProductCard;
