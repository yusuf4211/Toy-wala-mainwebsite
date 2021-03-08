import React, { useState,useEffect,useRef } from 'react';
import '../../style/css/plugins.css'
import { Redirect} from 'react-router-dom';

import '../../style/css/custom.css';
import loadjs from 'loadjs';
import '../../style/css/_preloader.scss'

import { useDispatch,useSelector} from 'react-redux';
import {productdetail,similarproduct} from '../../actions/product'
import { useToasts } from 'react-toast-notifications';
import {addcart} from '../../actions/cart'

const MostViewedProducts = () => {
  const { MOSTVIEWED } = useSelector(state => state);
  const [show, setShow] = React.useState(false)
  const { authenticated} = useSelector(state => state);
  const[slug,setslug]=useState(null)
  const [redirect, setRedirect] = useState(false);
  const dispatch=useDispatch()
  const { addToast } = useToasts();
  const myRefname = useRef(null);
  const handleClick = () => {
    // myRefname.current.focus();
    myRefname.current.dispatchEvent(
      new MouseEvent('click', {
        view: window,
        bubbles: true,
        cancelable: true,
        buttons: 1,
      }),
    );
  }
  useEffect(() => {

   

    loadjs('/assets/js/jquery.min.js', function() {
      loadjs('/assets/plugins/slick/slick.min.js', function(){
      loadjs('/assets/js/productcarousel.js', function() {
        
        setShow(true)

 });
 })
 });
});






   if(redirect===true)
   {
    return <Redirect to={process.env.PUBLIC_URL + `/product-details/`+slug}/>

   }
    
   const addToCart = (productId, addToast) => {
    if(authenticated===true)
    dispatch(addcart(productId,1, addToast));
    else
    {
      addToast("Please Login", { appearance: "error", autoDismiss: true });
      handleClick()
    
    
    }

  };

 

    return (
      <section style={{display:MOSTVIEWED.length>0?"":"none"}}  className="viewed-product pt-0">
        {/* <section style={{display:MOSTVIEWED.length>0?"":"none"}} className="viewed-product pt-0"> */}
           {show===false?(  <div className='flone-preloader-wrapper'>
            <div className='flone-preloader'>
              <span></span>
              <span></span>
            </div>
          </div>):(null)}
          <button  style={{display:"none"}}   ref={myRefname} class="btn btns rounded-0 nav-link d-flex align-items-center login-signup-tab-open" data-toggle="modal" href="#login-signup-modal" aria-expanded="false" aria-controls="login-signup-modal-title" data-href="#login">
            </button>
        <div style={{display:show?"":"none"}} className="container">
          <div className="row section-heading text-center justify-content-center">
            <h2 className="main-heading">Most Viewed Toys</h2>
          </div>
          <div className="product-items-carousel">
          {MOSTVIEWED && MOSTVIEWED.length > 0
                              ? MOSTVIEWED.map((value, index) => {
                                return (
                                  <div style={{cursor:"pointer"}} className="col-md-3 col-sm-6"> 
              <div href="/" className="card product product-simple">
                <div className="product-simple-top pb-4">
                  <div className="d-flex justify-content-end"><span onClick={()=>{
                                    dispatch(productdetail(null))
                                    dispatch(similarproduct([]))
                                    setslug(value.slug)
                                
                                  setRedirect(true)}} className="badge badge-info">-{Math.abs(parseInt(((value.mrp - value.price) / value.mrp) * 100))}%</span></div>
                  {value.productCatalogue!==null && (value.productCatalogue.imageUrls[0] || value.selectedVariant.imageUrls[0]) ?(
                     <img onClick={()=>{
                                    dispatch(productdetail(null))
                                    dispatch(similarproduct([]))
                                    setslug(value.slug)
                                
                                  setRedirect(true)}} src={value.selectedVariant && value.selectedVariant.imageUrls.length ? value.selectedVariant.imageUrls[0].url : value.productCatalogue.imageUrls[0].url} alt="" className="img-fluid w-100" />
                                ):(                                     <img onClick={()=>{
                                  dispatch(productdetail(null))
                                  dispatch(similarproduct([]))
                                  setslug(value.slug)

                                setRedirect(true)}} src="/assets/images/no-image.jpg" alt="" style={{width:'100%', hight:'250px'}} />
                                )}
                  {/* <img src="assets/images/product/ferrero-rocher.png" alt="" className="img-fluid w-100" /> */}
                  <div className="text-center px-sm-3 mt-4"><button onClick={()=>addToCart(value._id,addToast)} className="btn btn-outline-primary rounded-pill btn-block">Add to Cart</button></div>
                </div>
              </div><div onClick={()=>{
                                    dispatch(productdetail(null))
                                    dispatch(similarproduct([]))
                                    setslug(value.slug)
                                
                                  setRedirect(true)}} className="card-body text-center"><span href="/" className="card product product-simple">
                </span><span href="/" className="mb-3 product-name">{value.catalogueName}</span>
                <small> {value.selectedVariant.variant[0]?value.selectedVariant.variant[0].parentVariant.variantName:""}
                    {value.selectedVariant.variant[0]?"-":""}
                {value.selectedVariant.variant[0]?value.selectedVariant.variant[0].value:""}</small><br></br>
                <small>{value.selectedVariant.variant[1]?" "+value.selectedVariant.variant[1].parentVariant.variantName:""}
                {value.selectedVariant.variant[1]?"-":""}
                {value.selectedVariant.variant[1]?value.selectedVariant.variant[1].value:""}</small>{value.selectedVariant.variant[1]?(<br></br>):null}
               <small> {value.selectedVariant.variant[2]?" "+value.selectedVariant.variant[2].parentVariant.variantName:""}
                {value.selectedVariant.variant[2]?"-":""}
                {value.selectedVariant.variant[2]?value.selectedVariant.variant[2].value:""}</small>{value.selectedVariant.variant[2]?(<br></br>):null}
                <p className="product-price"><i className="fas fa-rupee-sign" /> {value.price}</p>
              </div>
            </div>
                                )
                              })
                              : (  null   )}
           
         
          </div>
        </div>
      </section>



    )
}

export default MostViewedProducts;
