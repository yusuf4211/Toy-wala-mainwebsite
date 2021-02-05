import React,{useEffect} from 'react';
import loadjs from 'loadjs';
import '../../style/css/custom.css';

const ImageGallery = ({product}) => {

  useEffect(()=>{
      
    loadjs('/assets/js/jquery.min.js', function() {
    
    
        loadjs('/assets/plugins/slick/slick.min.js', function() {
          loadjs('/assets/js/header.js', function() {
            loadjs('/assets/js/product.js', function() {
            });
          });  

 })
 });
  },[])
   
    return (
       
     
      <div className="col-lg-4 pt-3">
        <div className="product-item-show">
          <div className="card product product-simple">
            <div className="product-simple-top shadow-none">
              <div className="product-item-view" id="product-item-view">
                <div>
                  <div className="d-flex justify-content-end">
                    <button type="button" className="btn" data-toggle="modal" data-target="#product-item-show-modal">
                      <span className="sprite-icon icon-full-screen w-30p" />
                    </button>
                  </div>
                  <div className="img-holer">
                    <img src={product[0]? product[0].url:"/assets/images/no-image.jpg"} alt="" className="img-fluid w-100" style={{height:'300px'}} />
                  </div>
                </div>
              </div>
              <div className="product-item-images">


              {product && product.length > 0
                ? product.map((value, index) => {
                 
                  return (
                    <div className="product-item-images-holer">
                      <img src={value.url} alt="" className="img-fluid w-100" style={{height:'100px'}} />
                    </div>
                        )
                      })
                      : (    <div>
                                  <img src="/assets/images/no-image.jpg" alt="" className="img-fluid" />
                                </div>    )}




                {/* <div className="product-item-images-holer">
                  <img src="/assets/images/product/product4.jpg" alt="" className="img-fluid w-100" />
                </div>
                <div className="product-item-images-holer">
                  <img src="/assets/images/product/product4.jpg" alt="" className="img-fluid w-100" />
                </div>
                <div className="product-item-images-holer">
                  <img src="/assets/images/product/product5.jpg" alt="" className="img-fluid w-100" />
                </div>
                <div className="product-item-images-holer">
                  <img src="/assets/images/product/product5.jpg" alt="" className="img-fluid w-100" />
                </div> */}
              </div>
            </div>
          </div>
        </div>
      </div>
    )
}

export default ImageGallery
