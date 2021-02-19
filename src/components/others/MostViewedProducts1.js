import React from 'react';
import '../../style/css/custom.css';
import {Link} from 'react-router-dom';

const MostViewedProducts1 = () => {
    return (
      <section className="sold-product">
      
      <div className="container">
        <div className="row section-heading text-center justify-content-center">
          <h4 className="main-heading">Most Views Toys</h4>
        </div>
        <div className="product-items-carousel">
          <div className="col-md-3 col-sm-6"> 
          <Link to="/product-details">
            <div className="card product product-simple">
              <div className="product-simple-top pb-4">
                <div className="d-flex justify-content-end"><span className="badge">-40%</span></div>
               
                  <img src="assets/images/product/product9.jpg" alt="" className="img-fluid w-100" />
             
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
            
                  <img src="assets/images/product/product10.jpg" alt="" className="img-fluid w-100" />
              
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
              
                  <img src="assets/images/product/product11.jpg" alt="" className="img-fluid w-100" />
              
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
              
                  <img src="assets/images/product/product12.jpg" alt="" className="img-fluid w-100" />
              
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
               
                  <img src="assets/images/product/product9.jpg" alt="" className="img-fluid w-100" />
              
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
               
                  <img src="assets/images/product/product10.jpg" alt="" className="img-fluid w-100" />
               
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
               
                  <img src="assets/images/product/product11.jpg" alt="" className="img-fluid w-100" />
             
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
              
                  <img src="assets/images/product/product12.jpg" alt="" className="img-fluid w-100" />
            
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



    )
}

export default MostViewedProducts1;
