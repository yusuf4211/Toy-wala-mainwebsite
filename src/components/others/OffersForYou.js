import React from 'react';
import '../../style/css/custom.css';
import {Link} from 'react-router-dom';

const OfferForYou = () => {
    return (
      <section className="offers">
        <div className="container">
          <div className="row section-heading text-center justify-content-center">
            <h4 className="main-heading">Blockbuster Offers</h4>
          </div>
          <div className="row">
            <div className="col-md-3 col-sm-6 col-max-xs-6 col-max-xxs-12"> 
             <Link to="/product-details">
              <div className="card product product-simple">
                <div className="product-simple-top pb-4">
                  <div className="d-flex justify-content-end"><span className="badge">-40%</span></div>
                  
                    <img src="assets/images/product/product1.jpg" alt="images" className="img-fluid w-100" />
               
                </div>
                <div className="card-body text-center">
                  <p className="mb-2 h6 product-name">Toys Name</p>
                  <p className="product-price"><i className="fas fa-rupee-sign" /> 900</p>
                </div>
              </div> 
              </Link> 
            </div>
            <div className="col-md-3 col-sm-6 col-max-xs-6 col-max-xxs-12">
             <Link to="/product-details"> 
              <div className="card product product-simple">
                <div className="product-simple-top pb-4">
                  <div className="d-flex justify-content-end"><span className="badge">-40%</span></div>
               
                    <img src="assets/images/product/product2.jpg" alt="images" className="img-fluid w-100" />
            
                </div>
                <div className="card-body text-center">
                   <p className="mb-2 h6 product-name">Toys Name</p>
                  <p className="product-price"><i className="fas fa-rupee-sign" /> 450</p>
                </div>
              </div> 
              </Link> 
            </div>
            <div className="col-md-3 col-sm-6 col-max-xs-6 col-max-xxs-12"> 
             <Link to="/product-details">
              <div className="card product product-simple">
                <div className="product-simple-top pb-4">
                  <div className="d-flex justify-content-end"><span className="badge">-40%</span></div>
               
                    <img src="assets/images/product/product3.jpg" alt="images" className="img-fluid w-100" />
             
                </div>
                <div className="card-body text-center">
                   <p className="mb-2 h6 product-name">Toys Name</p>
                  <p className="product-price"><i className="fas fa-rupee-sign" /> 200</p>
                </div>
              </div> 
              </Link> 
            </div>
            <div className="col-md-3 col-sm-6 col-max-xs-6 col-max-xxs-12"> 
             <Link to="/product-details">
              <div className="card product product-simple">
                <div className="product-simple-top pb-4">
                  <div className="d-flex justify-content-end"><span className="badge">-40%</span></div>
               
                    <img src="assets/images/product/product4.jpg" alt="images" className="img-fluid w-100" />
              
                </div>
                <div className="card-body text-center">
                   <p className="mb-2 h6 product-name">Toys Name</p>
                  <p className="product-price"><i className="fas fa-rupee-sign" /> 980</p>
                </div>
              </div>
              </Link>  
            </div>
            <div className="col-md-3 col-sm-6 col-max-xs-6 col-max-xxs-12"> 
             <Link to="/product-details">
              <div className="card product product-simple">
                <div className="product-simple-top pb-4">
                  <div className="d-flex justify-content-end"><span className="badge">-40%</span></div>
                 
                    <img src="assets/images/product/product5.jpg" alt="images" className="img-fluid w-100" />
                
                </div>
                <div className="card-body text-center">
                   <p className="mb-2 h6 product-name">Toys Name</p>
                  <p className="product-price"><i className="fas fa-rupee-sign" /> 450</p>
                </div>
              </div>
              </Link>  
            </div>
            <div className="col-md-3 col-sm-6 col-max-xs-6 col-max-xxs-12"> 
             <Link to="/product-details">
              <div className="card product product-simple">
                <div className="product-simple-top pb-4">
                  <div className="d-flex justify-content-end"><span className="badge">-40%</span></div>
                
                    <img src="assets/images/product/product6.jpg" alt="images" className="img-fluid w-100" />
              
                </div>
                <div className="card-body text-center">
                   <p className="mb-2 h6 product-name">Toys Name</p>
                  <p className="product-price"><i className="fas fa-rupee-sign" /> 250</p>
                </div>
              </div> 
              </Link> 
            </div>
            <div className="col-md-3 col-sm-6 col-max-xs-6 col-max-xxs-12"> 
             <Link to="/product-details">
              <div className="card product product-simple">
                <div className="product-simple-top pb-4">
                  <div className="d-flex justify-content-end"><span className="badge">-40%</span></div>
             
                    <img src="assets/images/product/product7.jpg" alt="images" className="img-fluid w-100" />
              
                </div>
                <div className="card-body text-center">
                   <p className="mb-2 h6 product-name">Toys Name</p>
                  <p className="product-price"><i className="fas fa-rupee-sign" /> 95</p>
                </div>
              </div> 
              </Link> 
            </div>
            <div className="col-md-3 col-sm-6 col-max-xs-6 col-max-xxs-12"> 
             <Link to="/product-details">
              <div className="card product product-simple">
                <div className="product-simple-top pb-4">
                  <div className="d-flex justify-content-end"><span className="badge">-40%</span></div>
             
                    <img src="assets/images/product/product8.jpg" alt="images" className="img-fluid w-100" />
             
                </div>
                <div className="card-body text-center">
                   <p className="mb-2 h6 product-name">Toys Name</p>
                  <p className="product-price"><i className="fas fa-rupee-sign" /> 980</p>
                </div>
              </div> 
              </Link> 
            </div> 
          </div>
          <div className="row">
            <div className="col-12 text-center py-2">
            <Link to="/shop">
              <button className="btn btn-primary px-5">Explore All Offers</button>
            </Link>
            </div>
          </div>
        </div>
      </section>


    )
}

export default OfferForYou;
