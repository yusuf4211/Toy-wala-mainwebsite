import React,{useEffect} from 'react';
import loadjs from 'loadjs';
import '../../style/css/custom.css';
import '../../style/css/plugins.css'

const ImageGallery = ({product}) => {
  const [show, setShow] = React.useState(false)

  useEffect(()=>{
      
    loadjs('/assets/js/jquery.min.js', function() {
    
    
        loadjs('/assets/plugins/slick/slick.min.js', function() {
          // loadjs('/assets/js/header.js', function() {
            loadjs('/assets/js/product.js', function() {
              // setTimeout(function(){ setShow(true) }, 2000);

              setShow(true)
            });
          // });  

 })
 });
  },[product])
   
    return (
       
     <>
      {show===true?(<div className="col-lg-5 pt-3">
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



                  <div className="modal fade" id="product-item-show-modal" tabIndex={-1} role="dialog" aria-labelledby="product-item-show-modalTitle" aria-hidden="true">
                  <div className="modal-dialog modal-lg modal-dialog-centered" role="document">
                    <div className="modal-content">
                      <div className="modal-header bg-light-primary">
                        {/* <h5 className="modal-title" id="product-item-show-modalTitle">Modal title</h5> */}
                        <button type="button" className="close" data-dismiss="modal" aria-label="Close">
                          <span className="text-warning fa" aria-hidden="true">×</span>
                        </button>
                      </div>
                      <div className="modal-body bg-light-primary">
                        <div className="img-holder">
                          <img src alt="product-img" id="product-item-show-large" className="img-fluid w-100" />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>




      </div>)
      :null}
      </>
    )
}

export default ImageGallery
