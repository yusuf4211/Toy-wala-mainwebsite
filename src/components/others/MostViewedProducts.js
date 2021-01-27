import React from 'react';
import '../../style/css/custom.css';
import {Link} from 'react-router-dom';

const MostViewedProducts = () => {
    return (
      <div>
        <section className="viewed-product pt-0">
          <div className="container">
            <div className="row section-heading text-center justify-content-center">
              <h4 className="main-heading">Most Viewed Toys</h4>
            </div>
            <div className="product-items-carousel">
              <div className="col-md-3 col-sm-6"> 

         <Link to="/product-details">
                <div className="card product product-simple">
                  <div className="product-simple-top pb-4">
                    <div className="d-flex justify-content-end"><span className="badge">-40%</span>
                    </div>
                      <img src="assets/images/product/product5.jpg" alt="" className="img-fluid w-100" />
                  </div>
                  <div className="card-body text-center">
                    <p className="mb-2 h6 product-name">
                    Toys Name1
                    </p>
                    <p className="product-price"><i className="fas fa-rupee-sign" /> 900</p>
                  </div>
                </div> 
              </Link>

              </div>
              <div className="col-md-3 col-sm-6"> 
               <Link to="/product-details">
                <div className="card product product-simple">
                  <div className="product-simple-top pb-4">
                    <div className="d-flex justify-content-end"><span className="badge">-40%</span></div>
                  
                      <img src="assets/images/product/product6.jpg" alt="" className="img-fluid w-100" />
                  
                  </div>
                  <div className="card-body text-center">
                    <p className="mb-2 h6 product-name">Toys Name</p>
                    <p className="product-price"><i className="fas fa-rupee-sign" /> 450</p>
                  </div>
                </div> 
                  </Link>
              </div>
              <div className="col-md-3 col-sm-6"> 
               <Link to="/product-details">
                <div className="card product product-simple">
                  <div className="product-simple-top pb-4">
                    <div className="d-flex justify-content-end"><span className="badge">-40%</span></div>
                   
                      <img src="assets/images/product/product7.jpg" alt="" className="img-fluid w-100" />
                   
                  </div>
                  <div className="card-body text-center">
                    <p className="mb-2 h6 product-name">Toys Name</p>
                    <p className="product-price"><i className="fas fa-rupee-sign" /> 200</p>
                  </div>
                </div> 
                  </Link>
              </div>
              <div className="col-md-3 col-sm-6"> 
               <Link to="/product-details">
                <div className="card product product-simple">
                  <div className="product-simple-top pb-4">
                    <div className="d-flex justify-content-end"><span className="badge">-40%</span></div>
                   
                      <img src="assets/images/product/product8.jpg" alt="" className="img-fluid w-100" />
                  
                  </div>
                  <div className="card-body text-center">
                    <p className="mb-2 h6 product-name">Toys Name</p>
                    <p className="product-price"><i className="fas fa-rupee-sign" /> 980</p>
                  </div>
                </div> 
                  </Link>
              </div>
              <div className="col-md-3 col-sm-6"> 
               <Link to="/product-details">
                <div className="card product product-simple">
                  <div className="product-simple-top pb-4">
                    <div className="d-flex justify-content-end"><span className="badge">-40%</span></div>
                   
                      <img src="assets/images/product/product5.jpg" alt="" className="img-fluid w-100" />
                   
                  </div>
                  <div className="card-body text-center">
                    <p className="mb-2 h6 product-name">Toys Name</p>
                    <p className="product-price"><i className="fas fa-rupee-sign" /> 900</p>
                  </div>
                </div> 
                  </Link>
              </div>
              <div className="col-md-3 col-sm-6"> 
               <Link to="/product-details">
                <div className="card product product-simple">
                  <div className="product-simple-top pb-4">
                    <div className="d-flex justify-content-end"><span className="badge">-40%</span></div>
                   
                      <img src="assets/images/product/product6.jpg" alt="" className="img-fluid w-100" />
                   
                  </div>
                  <div className="card-body text-center">
                    <p className="mb-2 h6 product-name">Toys Name</p>
                    <p className="product-price"><i className="fas fa-rupee-sign" /> 450</p>
                  </div>
                </div> 
                  </Link>
              </div>
              <div className="col-md-3 col-sm-6"> 
               <Link to="/product-details">
                <div className="card product product-simple">
                  <div className="product-simple-top pb-4">
                    <div className="d-flex justify-content-end"><span className="badge">-40%</span></div>
                  
                      <img src="assets/images/product/product7.jpg" alt="" className="img-fluid w-100" />
                   
                  </div>
                  <div className="card-body text-center">
                    <p className="mb-2 h6 product-name">Toys Name</p>
                    <p className="product-price"><i className="fas fa-rupee-sign" /> 200</p>
                  </div>
                </div> 
                  </Link>
              </div>
              <div className="col-md-3 col-sm-6"> 
               <Link to="/product-details">
                <div className="card product product-simple">
                  <div className="product-simple-top pb-4">
                    <div className="d-flex justify-content-end"><span className="badge">-40%</span></div>          
                      <img src="assets/images/product/product8.jpg" alt="" className="img-fluid w-100" />
                  </div>
                  <div className="card-body text-center">
                    <p className="mb-2 h6 product-name">Toys Name</p>
                    <p className="product-price"><i className="fas fa-rupee-sign" /> 980</p>
                  </div>
                </div> 
                  </Link>
              </div> 
            </div>
          </div>
        </section>
       
       
      </div>



    )
}

export default MostViewedProducts;
