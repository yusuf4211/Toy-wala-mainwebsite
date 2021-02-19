import React,{useEffect} from 'react';
import '../../style/css/plugins.css'

import '../../style/css/custom.css';
import loadjs from 'loadjs';
// import '../../style/css/_preloader.scss'
import {Link} from 'react-router-dom';


const ProductSimilar = ({product}) => {
  console.log("similarproducts----->",product)
  const [show, setShow] = React.useState(false)
  
  useEffect(() => {
  
    loadjs('/assets/js/jquery.min.js', function() {
      loadjs('/assets/plugins/slick/slick.min.js', function(){
      loadjs('/assets/js/productcarousel.js', function() {
        setShow(true)
  
    
  });
  })
  });
  });

        return (
        <>
            <section className="sold-product pt-0">
        <div className="container">
          <div className="row section-heading text-center justify-content-center">
            <h2 className="main-heading">Similar Products</h2>
          </div>

          {show===false?(  <div className='flone-preloader-wrapper'>
            <div className='flone-preloader'>
              <span></span>
              <span></span>
            </div>
          </div>):(null)}


          <div style={{display:show?"":"none"}} className="product-items-carousel">

          {product && product.length > 0
                              ? product.map((value, index) => {
                                return (


            <div className="col-md-3 col-sm-6"> 
              {/* <a href="/" className="card product product-simple">
              </a> */}
              <Link to="/product-details">
              <div className="product-simple-top pb-4">
              <a href="/" className="card product product-simple">
                  <div className="d-flex justify-content-end"><span className="badge">-{(Math.abs(parseInt(((value.mrp - value.price) / value.mrp) * 100)))}%</span></div>
                </a>
                <a href="/">
                {value.productCatalogue!==null&&value.productCatalogue.imageUrls[0]?
                  <img src={value.productCatalogue.imageUrls[0].url} alt="images" className="img-fluid w-100" style={{height:'200px'}} />
                  :
                  <img src="/assets/images/no-image.jpg" alt="" className="img-fluid w-100" style={{height:'200px'}} />
                  }

                </a>
              </div>
              <div className="card-body text-center">
                <h6 className="mb-2 product-name">{value.productCatalogue!==null?value.productCatalogue.name:""}</h6>
                <p className="product-price"><i className="fas fa-rupee-sign" /> {value.price}</p>
              </div>
        </Link>
            </div>

            )
            }): (<></>)}


            {/* <div className="col-md-3 col-sm-6"> 
            <Link to="/product-details">
              <a href="/" className="card product product-simple">
              </a><div className="product-simple-top pb-4"><a href="/" className="card product product-simple">
                  <div className="d-flex justify-content-end"><span className="badge">-40%</span></div>
                </a><a href="/">
                  <img src="assets/images/product/product6.jpg" alt="images" className="img-fluid w-100" />
                </a>
              </div>
              <div className="card-body text-center">
                <h6 className="mb-2 product-name">Toys Name</h6>
                <p className="product-price"><i className="fas fa-rupee-sign" /> 450</p>
              </div>
              </Link>
            </div>
            <div className="col-md-3 col-sm-6"> 
            <Link to="/product-details">
              <a href="/" className="card product product-simple">
              </a><div className="product-simple-top pb-4"><a href="/" className="card product product-simple">
                  <div className="d-flex justify-content-end"><span className="badge">-40%</span></div>
                </a><a href="/">
                  <img src="assets/images/product/product7.jpg" alt="" className="img-fluid w-100" />
                </a>
              </div>
              <div className="card-body text-center">
                <h6 className="mb-2 product-name">Toys Name</h6>
                <p className="product-price"><i className="fas fa-rupee-sign" /> 200</p>
              </div>
              </Link>
            </div>
            <div className="col-md-3 col-sm-6"> 
            <Link to="/product-details">
              <a href="/" className="card product product-simple">
              </a><div className="product-simple-top pb-4"><a href="/" className="card product product-simple">
                  <div className="d-flex justify-content-end"><span className="badge">-40%</span></div>
                </a><a href="/">
                  <img src="assets/images/product/product8.jpg" alt="" className="img-fluid w-100" />
                </a>
              </div>
              <div className="card-body text-center">
                <h6 className="mb-2 product-name">Toys Name</h6>
                <p className="product-price"><i className="fas fa-rupee-sign" /> 980</p>
              </div>
              </Link>
            </div>
            <div className="col-md-3 col-sm-6"> 
            <Link to="/product-details">
              <a href="/" className="card product product-simple">
              </a><div className="product-simple-top pb-4"><a href="/" className="card product product-simple">
                  <div className="d-flex justify-content-end"><span className="badge">-40%</span></div>
                </a><a href="/">
                  <img src="assets/images/product/product5.jpg" alt="" className="img-fluid w-100" />
                </a>
              </div>
              <div className="card-body text-center">
                <h6  className="mb-2 product-name">Toys Name</h6>
                <p className="product-price"><i className="fas fa-rupee-sign" /> 900</p>
              </div>
              </Link>
            </div>
            <div className="col-md-3 col-sm-6"> 
            <Link to="/product-details">
              <a href="/" className="card product product-simple">
              </a><div className="product-simple-top pb-4"><a href="/" className="card product product-simple">
                  <div className="d-flex justify-content-end"><span className="badge">-40%</span></div>
                </a><a href="/">
                  <img src="assets/images/product/product6.jpg" alt="" className="img-fluid w-100" />
                </a>
              </div>
              <div className="card-body text-center">
                <h6  className="mb-2 product-name">Toys Name</h6>
                <p className="product-price"><i className="fas fa-rupee-sign" /> 450</p>
              </div>
              </Link>
            </div>
            <div className="col-md-3 col-sm-6"> 
            <Link to="/product-details">
              <a href="/" className="card product product-simple">
              </a><div className="product-simple-top pb-4"><a href="/" className="card product product-simple">
                  <div className="d-flex justify-content-end"><span className="badge">-40%</span></div>
                </a><a href="/">
                  <img src="assets/images/product/product7.jpg" alt="" className="img-fluid w-100" />
                </a>
              </div>
              <div className="card-body text-center">
                <h6 className="mb-2 product-name">Toys Name</h6>
                <p className="product-price"><i className="fas fa-rupee-sign" /> 200</p>
              </div>
              </Link>
            </div>
            <div className="col-md-3 col-sm-6"> 
            <Link to="/product-details">
              <a href="/" className="card product product-simple">
              </a><div className="product-simple-top pb-4"><a href="/" className="card product product-simple">
                  <div className="d-flex justify-content-end"><span className="badge">-40%</span></div>
                </a><a href="/">
                  <img src="assets/images/product/product8.jpg" alt="" className="img-fluid w-100" />
                </a>
              </div>
              <div className="card-body text-center">
                <h6 className="mb-2 product-name">Toys Name</h6>
                <p className="product-price"><i className="fas fa-rupee-sign" /> 980</p>
              </div>
              </Link>
            </div> */}
          </div> 
        </div>
      </section>

        </>
    )
}

export default ProductSimilar;
