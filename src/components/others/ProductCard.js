import React, { useEffect } from 'react';
import { useSelector} from 'react-redux';
import {Link} from 'react-router-dom';

const ProductCard = () => {
    const { PRODUCTLIST} = useSelector(state => state);
    console.log("rohna",PRODUCTLIST)
 
    useEffect(()=>{
      
        // fetchAPI();
     },[PRODUCTLIST])
        return (
          <>
          <div className="col-xxl-3 col-lg-4 col-md-6 col-sm-6 py-3">
            <div className="product product-item">
              <Link to="/product-details" className="product-img">
                <img src="assets/images/product/product9.jpg" alt="" className="img-fluid" />
               </Link>
              <div className="d-flex justify-content-between py-2 mb-3">
                <p className="product-name">Toys Name<br /></p>
                <div><span className="badge badge-info">-10%</span></div>
              </div>
              <div className="d-flex justify-content-between align-items-end pb-2">
                <div className="product-price">
                  <span><i className="fas fa-rupee-sign" /> 250</span>
                  <span className="mx-2 cross pl-2"><span>₹</span>280</span>
                </div>
                <div className="col px-0">
                  <Link to="/" className="btn btn-outline-primary btn-sm d-block px-0 rounded-pill add-to-cart-btn">Add to Cart</Link>
                </div>
              </div>
            </div>
          </div>

          
          <div className="col-xxl-3 col-lg-4 col-md-6 col-sm-6 py-3">
            <div className="card product product-item">
             <Link to="/product-details" className="product-img">
                <img src="assets/images/product/product10.jpg" alt="" className="img-fluid" />
               </Link>
              <div className="d-flex justify-content-between py-2 mb-3">
                <p className="product-name">Toys Name<br /></p>
                <div><span className="badge badge-info">-10%</span></div>
              </div>
              <div className="d-flex justify-content-between align-items-end pb-2">
                <div className="product-price">
                  <span><i className="fas fa-rupee-sign" /> 250</span>
                  <span className="mx-2 cross pl-2"><span>₹</span>280</span>
                </div>
                <div className="col px-0">
                   <Link  to="/" className="btn btn-outline-primary btn-sm d-block px-0 rounded-pill add-to-cart-btn">Add to Cart</Link>
                </div>
              </div>
            </div>
          </div>
          <div className="col-xxl-3 col-lg-4 col-md-6 col-sm-6 py-3">
            <div className="card product product-item">
            <Link to="/product-details" className="product-img">
                <img src="assets/images/product/product11.jpg" alt="" className="img-fluid" />
               </Link>
              <div className="d-flex justify-content-between py-2 mb-3">
                <p className="product-name">Toys Name<br /></p>
                <div><span className="badge badge-info">-10%</span></div>
              </div>
              <div className="d-flex justify-content-between align-items-end pb-2">
                <div className="product-price">
                  <span><i className="fas fa-rupee-sign" /> 250</span>
                  <span className="mx-2 cross pl-2"><span>₹</span>280</span>
                </div>
                <div className="col px-0">
                   <Link  to="/" className="btn btn-outline-primary btn-sm d-block px-0 rounded-pill add-to-cart-btn">Add to Cart</Link>
                </div>
              </div>
            </div>
          </div>
          <div className="col-xxl-3 col-lg-4 col-md-6 col-sm-6 py-3">
            <div className="card product product-item">
              <Link to="/product-details" className="product-img">
                <img src="assets/images/product/product12.jpg" alt="" className="img-fluid" />
               </Link>
              <div className="d-flex justify-content-between py-2 mb-3">
                <p className="product-name">Toys Name<br /></p>
                <div><span className="badge badge-info">-10%</span></div>
              </div>
              <div className="d-flex justify-content-between align-items-end pb-2">
                <div className="product-price">
                  <span><i className="fas fa-rupee-sign" /> 250</span>
                  <span className="mx-2 cross pl-2"><span>₹</span>280</span>
                </div>
                <div className="col px-0">
                  <Link to="/" className="btn btn-outline-primary btn-sm d-block px-0 rounded-pill add-to-cart-btn">Add to Cart</Link>
                </div>
              </div>
            </div>
          </div>
          <div className="col-xxl-3 col-lg-4 col-md-6 col-sm-6 py-3">
            <div className="card product product-item">
              <Link to="/product-details" className="product-img">
                <img src="assets/images/product/product1.jpg" alt="" className="img-fluid" />
              <div className="d-flex justify-content-between py-2 mb-3">
                <p className="product-name">Toys Name1<br /></p>
                <div><span className="badge badge-info">-10%</span></div>
              </div>
              </Link>
              <div className="d-flex justify-content-between align-items-end pb-2">
                <div className="product-price">
                  <span><i className="fas fa-rupee-sign" /> 250</span>
                  <span className="mx-2 cross pl-2"><span>₹</span>280</span>
                </div>
                <div className="col px-0">
                  <Link to="/" className="btn btn-outline-primary btn-sm d-block px-0 rounded-pill add-to-cart-btn">Add to Cart</Link>
                </div>
              </div>
            </div>
            
          </div>
          <div className="col-xxl-3 col-lg-4 col-md-6 col-sm-6 py-3">
            <div className="card product product-item">
              <Link to="/product-details" className="product-img">
                <img src="assets/images/product/product2.jpg" alt="" className="img-fluid" />
               </Link>
              <div className="d-flex justify-content-between py-2 mb-3">
               <p className="product-name">Toys Name<br /></p>
                <div><span className="badge badge-info">-10%</span></div>
              </div>
              <div className="d-flex justify-content-between align-items-end pb-2">
                <div className="product-price">
                  <span><i className="fas fa-rupee-sign" /> 250</span>
                  <span className="mx-2 cross pl-2"><span>₹</span>280</span>
                </div>
                <div className="col px-0">
                   <Link to="/" className="btn btn-outline-primary btn-sm d-block px-0 rounded-pill add-to-cart-btn">Add to Cart</Link>
                </div>
              </div>
            </div>
          </div>
          <div className="col-xxl-3 col-lg-4 col-md-6 col-sm-6 py-3">
            <div className="card product product-item">
              <Link to="/product-details" className="product-img">
                <img src="assets/images/product/product3.jpg" alt="" className="img-fluid" />
               </Link>
              <div className="d-flex justify-content-between py-2 mb-3">
                <p className="product-name">Toys Name<br /></p>
                <div><span className="badge badge-info">-10%</span></div>
              </div>
              <div className="d-flex justify-content-between align-items-end pb-2">
                <div className="product-price">
                  <span><i className="fas fa-rupee-sign" /> 250</span>
                  <span className="mx-2 cross pl-2"><span>₹</span>280</span>
                </div>
                <div className="col px-0">
                   <Link to="/" className="btn btn-outline-primary btn-sm d-block px-0 rounded-pill add-to-cart-btn">Add to Cart</Link>
                </div>
              </div>
            </div>
          </div>
          <div className="col-xxl-3 col-lg-4 col-md-6 col-sm-6 py-3">
            <div className="card product product-item">
             <Link to="/product-details" className="product-img">
                <img src="assets/images/product/product4.jpg" alt="" className="img-fluid" />
             </Link>
              <div className="d-flex justify-content-between py-2 mb-3">
                <p className="product-name">Toys Name<br /></p>
                <div><span className="badge badge-info">-10%</span></div>
              </div>
              <div className="d-flex justify-content-between align-items-end pb-2">
                <div className="product-price">
                  <span><i className="fas fa-rupee-sign" /> 250</span>
                  <span className="mx-2 cross pl-2"><span>₹</span>280</span>
                </div>
                <div className="col px-0">
                  <Link to="/" className="btn btn-outline-primary btn-sm d-block px-0 rounded-pill add-to-cart-btn">Add to Cart</Link>
                </div>
              </div>
            </div>
          </div>
          <div className="col-xxl-3 col-lg-4 col-md-6 col-sm-6 py-3">
            <div className="card product product-item">
              <Link to="/product-details" className="product-img">
                <img src="assets/images/product/product5.jpg" alt="" className="img-fluid" />
               </Link>
              <div className="d-flex justify-content-between py-2 mb-3">
                <p className="product-name">Toys Name<br /></p>
                <div><span className="badge badge-info">-10%</span></div>
              </div>
              <div className="d-flex justify-content-between align-items-end pb-2">
                <div className="product-price">
                  <span><i className="fas fa-rupee-sign" /> 250</span>
                  <span className="mx-2 cross pl-2"><span>₹</span>280</span>
                </div>
                <div className="col px-0">
                   <Link to="/" className="btn btn-outline-primary btn-sm d-block px-0 rounded-pill add-to-cart-btn">Add to Cart</Link>
                </div>
              </div>
            </div>
           
          </div>
        </>
    )
}

export default ProductCard;
