import React,{useEffect,lazy} from 'react'
import Layout from '../layout/LayoutOne';
// import '../style/product.scss';
import '../style/css/custom.css'
// import '../style/css/_preloader.scss'

// eslint-disable-next-line
// import ImageGallery from '../wrapper/product/ImageGallery';
import {  useDispatch,useSelector } from "react-redux";
import {productslug,loadProductDetails,loadSimilarProducts} from '../actions/product'

import ProductInfoView from "../components/product/ProductInfoView";
// import ProductSimilar from "../components/others/ProductSimiliar";
// import ReviewRating from "../components/others/ReviewRating";
import AdditionalInformation from '../components/product/AdditionalInformation';
const ImageGallery = lazy(() => import('../wrapper/product/ImageGallery'));
const ProductSimilar = lazy(() => import('../components/others/ProductSimiliar'));

const ProductDetails = () => {
  const dispatch=useDispatch()
  // eslint-disable-next-line
  const { PRODUCTBYSLUG,PRODUCTSIMILAR} = useSelector(state => state);
  const slug=window.location.href.split("/")[4]
  useEffect(()=>{
      dispatch(productslug((window.location.href.split("/"))[4]))
      dispatch(loadProductDetails())
      dispatch(loadSimilarProducts((window.location.href.split("/"))[4]))         

      

  },[dispatch,slug])
    return (
      <>
      {PRODUCTBYSLUG!==null?( <Layout>
            <div>
          
        <section className="pt-4">
          <div className="container px-sm-0">
            <div className="row">
           
          <ImageGallery product={PRODUCTBYSLUG.productCatalogue.imageUrls}/>
             <ProductInfoView/>
      
            </div>
            <AdditionalInformation/>
            {/* <ReviewRating/> */}
          </div>
       
      
        </section>
        
     {PRODUCTSIMILAR&&PRODUCTSIMILAR.length>2?( <ProductSimilar product={PRODUCTSIMILAR}/>):null} 
      </div>
        </Layout>):(  <div className='flone-preloader-wrapper'>
            <div className='flone-preloader'>
              <span></span>
              <span></span>
            </div>
          </div>)}
       
        

        </>
    )
}

export default ProductDetails
