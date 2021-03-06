import React, { useEffect, useState } from 'react';
import '../../style/css/plugins.css'
import '../../style/css/custom.css';
import { Redirect} from 'react-router-dom';
import { useDispatch,useSelector} from 'react-redux';
// import {productslug,loadProductDetails,productdetail} from '../../actions/product'

import {productdetail,similarproduct} from '../../actions/product'
import {addcart} from '../../actions/cart'
import { useToasts } from 'react-toast-notifications';

const ProductCard = () => {
  const { PRODUCTLIST,authenticated} = useSelector(state => state);
  const[slug,setslug]=useState(null)
  const [redirect, setRedirect] = useState(false);
  const dispatch=useDispatch()
  const { addToast } = useToasts();

    useEffect(()=>{
      
        // fetchAPI();
     },[PRODUCTLIST]);

  if(redirect===true)
   {
    return <Redirect to={process.env.PUBLIC_URL + `/product-details/`+slug}/>

   }

       
   const addToCart = (productId, addToast) => {
    if(authenticated===true)
    dispatch(addcart(productId,1, addToast));
    else
    addToast("Please Login", { appearance: "error", autoDismiss: true });

  };

        return (
          <>

{PRODUCTLIST && PRODUCTLIST.length > 0
                              ? PRODUCTLIST.map((value, index) => {
                                return (

                              
                                <div className="col-xxl-3 col-lg-4 col-md-6 col-sm-6 py-3">
                                  <div className="product product-item" style={{cursor:'pointer'}}>
                                    {/* <Link to="/product-details" className="product-img"> */}


                                    {value.productCatalogue!==null && (value.productCatalogue.imageUrls[0] || value.selectedVariant.imageUrls[0])?
                                    (<img 
                                    
                                    onClick={()=>{
                                      dispatch(productdetail(null))
                                      dispatch(similarproduct([]))
                                      setslug(value.slug)
                                      // dispatch(productslug(value.slug))
                                      // dispatch(loadProductDetails())
                                    setRedirect(true)}}
                                    
                                    src={value.selectedVariant && value.selectedVariant.imageUrls.length ? value.selectedVariant.imageUrls[0].url : value.productCatalogue.imageUrls[0].url} alt="" style={{height:'250px',  width:'100%'}} />)
                                    :
                                    (<img src="/assets/images/no-image.jpg" alt="" className="img-fluid" />)
                                    
                                    // src={value.productCatalogue.imageUrls[0].url} alt="" style={{height:'250px',  width:'100%'}} />)
                                    // :
                                    // (<img src="/assets/images/no-image.jpg" alt="" className="img-fluid" />)

                                    }

                                      {/* <img src="/assets/images/product/product9.jpg" alt="" className="img-fluid" /> */}
                                    {/* </Link> */}
                                    <div className="d-flex justify-content-between py-2 mb-3">
                                      <p className="product-name">{value.catalogueName}<br /></p>

                                      <div><span className="badge badge-info">-{Math.abs(parseInt(((value.mrp - value.price) / value.mrp) * 100))}%</span></div>

                                    </div>
                                    <span className="product-name">
                                                            <small> 
                                                            {value.selectedVariant.variant[0] ?value.selectedVariant.variant[0].parentVariant.variantName:""}
                                          {value.selectedVariant.variant[0]?"-":""}
                                      {value.selectedVariant.variant[0]?value.selectedVariant.variant[0].value:""}</small><br></br>
                                      <small>{value.selectedVariant.variant[1]?" "+value.selectedVariant.variant[1].parentVariant.variantName:""}
                                      {value.selectedVariant.variant[1]?"-":""}
                                      {value.selectedVariant.variant[1]?value.selectedVariant.variant[1].value:""}</small>{value.selectedVariant.variant[1]?(<br></br>):null}
                                    <small> {value.selectedVariant.variant[2]?" "+value.selectedVariant.variant[2].parentVariant.variantName:""}
                                      {value.selectedVariant.variant[2]?"-":""}
                                      {value.selectedVariant.variant[2]?value.selectedVariant.variant[2].value:""}</small>{value.selectedVariant.variant[2]?(<br></br>):null}
                                                            </span>



                                    <div className="d-flex justify-content-between align-items-end pb-2">
                                      <div onClick={()=>{
                                                          dispatch(productdetail(null))
                                                          dispatch(similarproduct([]))
                                                          setslug(value.slug)
                                                      
                                                        setRedirect(true)}} className="product-price">
                                        <span><i className="fas fa-rupee-sign" /> {value.price}</span>
                                        <span className="mx-2 cross pl-2"><span>₹</span>{value.mrp}</span>
                                      </div>
                                      <div className="col px-0">
                                      <span onClick={()=>addToCart(value._id,addToast)} className="btn btn-outline-primary btn-sm d-block px-0 rounded-pill on-cart-button">Add to Cart</span>
                                      {/* <span onClick={()=>addToCart(value._id,addToast)} className="btn btn-outline-primary btn-sm d-block px-0 rounded-pill add-to-cart-btn">Add to Cart</span> */}
                                      </div>
                                    </div>
                                  </div>
                                </div>
                                );
                              })
                              : (
                                
                                <div>
                                <img src="/assets/images/noproduct.png" alt="" style={{ width: 220, height: 240, padding: '10px',marginLeft:'400px' }} />
                                <div style={{ width: 220, height: 240, padding: '10px',marginLeft:'435px' }}>No Products Found</div>
                               </div>)
                                
                                }
        </>
    )
}

export default ProductCard;
