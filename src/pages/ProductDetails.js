import React,{useEffect} from 'react'
import Layout from '../layout/LayoutOne';
// import '../style/product.scss';
import '../style/css/custom.css'
import ImageGallery from '../wrapper/product/ImageGallery';

import ProductInfoView from "../components/product/ProductInfoView";
import ProductSimilar from "../components/others/ProductSimiliar";
// import ReviewRating from "../components/others/ReviewRating";
import AdditionalInformation from '../components/product/AdditionalInformation';
import loadjs from 'loadjs';
import {  useDispatch,useSelector } from "react-redux";
import {productslug,loadProductDetails,loadSimilarProducts} from '../actions/product'

const ProductDetails = () => {

  const dispatch=useDispatch()
  // eslint-disable-next-line
  const { PRODUCTBYSLUG,PRODUCTSIMILAR} = useSelector(state => state);
 

  useEffect(()=>{
      dispatch(productslug((window.location.href.split("/"))[4]))
      dispatch(loadProductDetails())
      dispatch(loadSimilarProducts((window.location.href.split("/"))[4]))         

      
    loadjs('/assets/js/jquery.min.js', function() {
    
    
      loadjs('/assets/plugins/slick/slick.min.js', function() {
        loadjs('/assets/js/header.js', function() {
          loadjs('/assets/js/product.js', function() {
          });
        });
     

})
});
  },[dispatch])
  
    return (
      <>
        <Layout>
            <div>
        <section className="pt-4">
          <div className="container px-sm-0">


            <div className="row">
            {PRODUCTBYSLUG!==null?(  <ImageGallery product={PRODUCTBYSLUG.productCatalogue.imageUrls}/>):null} 
              <ProductInfoView/>
         
            </div>
            <AdditionalInformation/>
            {/* <ReviewRating/> */}
          </div>
       
      
        </section>
        {PRODUCTSIMILAR&&PRODUCTSIMILAR.length>2?( <ProductSimilar product={PRODUCTSIMILAR}/>):null} 
       {/* <ProductSimilar/>s */}
      </div>
        </Layout>
        <div className="modal fade" id="product-item-show-modal" tabIndex={-1} role="dialog" aria-labelledby="product-item-show-modalTitle" aria-hidden="true">
        <div className="modal-dialog modal-lg modal-dialog-centered" role="document">
          <div className="modal-content">
            <div className="modal-header bg-light-primary">
              <h5 className="modal-title" id="product-item-show-modalTitle">Modal title</h5>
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

        </>
    )
}

export default ProductDetails
