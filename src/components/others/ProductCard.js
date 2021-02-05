import React, { useEffect, useState } from 'react';
import {Link,Redirect} from 'react-router-dom';
import { useDispatch,useSelector} from 'react-redux';
import {productslug,loadProductDetails,productdetail} from '../../actions/product'

const ProductCard = () => {
  const { PRODUCTLIST} = useSelector(state => state);
  const[slug,setslug]=useState(null)
  const [redirect, setRedirect] = useState(false);
  const dispatch=useDispatch()
 
    useEffect(()=>{
      
        // fetchAPI();
     },[PRODUCTLIST]);

  if(redirect===true)
   {
    return <Redirect to={process.env.PUBLIC_URL + `/product-details/`+slug}/>

   }

        return (
          <>

{PRODUCTLIST && PRODUCTLIST.length > 0
                              ? PRODUCTLIST.map((value, index) => {
                                return (

                              
          <div className="col-xxl-3 col-lg-4 col-md-6 col-sm-6 py-3">
            <div className="product product-item" style={{cursor:'pointer'}}>
              {/* <Link to="/product-details" className="product-img"> */}


              {value.productCatalogue!==null&&value.productCatalogue.imageUrls[0]?
              (<img 
              
              onClick={()=>{
                dispatch(productdetail(null))

                setslug(value.slug)
                dispatch(productslug(value.slug))
                dispatch(loadProductDetails())
              setRedirect(true)}}
              
              
               src={value.productCatalogue.imageUrls[0].url} alt="" style={{height:'250px',  width:'100%'}} />)
              :
              (<img src="/assets/images/no-image.jpg" alt="" className="img-fluid" />)
              }

                {/* <img src="/assets/images/product/product9.jpg" alt="" className="img-fluid" /> */}
               {/* </Link> */}
              <div className="d-flex justify-content-between py-2 mb-3">
                <p className="product-name">{value.catalogueName}<br /></p>
                <div><span className="badge badge-info">-{Math.abs(parseInt(((value.mrp - value.price) / value.mrp) * 100))}%</span></div>
              </div>
              <div className="d-flex justify-content-between align-items-end pb-2">
                <div className="product-price">
                  <span><i className="fas fa-rupee-sign" /> {value.price}</span>
                  <span className="mx-2 cross pl-2"><span>₹</span>{value.mrp}</span>
                </div>
                <div className="col px-0">
                  <Link to="/" className="btn btn-outline-primary btn-sm d-block px-0 rounded-pill add-to-cart-btn">Add to Cart</Link>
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

          
          {/* <div className="col-xxl-3 col-lg-4 col-md-6 col-sm-6 py-3">
            <div className="card product product-item">
             <Link to="/product-details" className="product-img">
                <img src="assets/images/product/product10.jpg" alt="" className="img-fluid" />
               </Link>
              <div className="d-flex justify-content-between py-2 mb-3">
                <p className="product-name">Toys Name<br /></p>
                <div><span className="badge badge-info">-10%</span></div>
              </div>
              <div className="d-flex justify-content-between align-items-end pb-2">
                <div className="product-price">
                  <span><i className="fas fa-rupee-sign" /> 250</span>
                  <span className="mx-2 cross pl-2"><span>₹</span>280</span>
                </div>
                <div className="col px-0">
                   <Link  to="/" className="btn btn-outline-primary btn-sm d-block px-0 rounded-pill add-to-cart-btn">Add to Cart</Link>
                </div>
              </div>
            </div>
          </div>
          <div className="col-xxl-3 col-lg-4 col-md-6 col-sm-6 py-3">
            <div className="card product product-item">
            <Link to="/product-details" className="product-img">
                <img src="assets/images/product/product11.jpg" alt="" className="img-fluid" />
               </Link>
              <div className="d-flex justify-content-between py-2 mb-3">
                <p className="product-name">Toys Name<br /></p>
                <div><span className="badge badge-info">-10%</span></div>
              </div>
              <div className="d-flex justify-content-between align-items-end pb-2">
                <div className="product-price">
                  <span><i className="fas fa-rupee-sign" /> 250</span>
                  <span className="mx-2 cross pl-2"><span>₹</span>280</span>
                </div>
                <div className="col px-0">
                   <Link  to="/" className="btn btn-outline-primary btn-sm d-block px-0 rounded-pill add-to-cart-btn">Add to Cart</Link>
                </div>
              </div>
            </div>
          </div>
          <div className="col-xxl-3 col-lg-4 col-md-6 col-sm-6 py-3">
            <div className="card product product-item">
              <Link to="/product-details" className="product-img">
                <img src="assets/images/product/product12.jpg" alt="" className="img-fluid" />
               </Link>
              <div className="d-flex justify-content-between py-2 mb-3">
                <p className="product-name">Toys Name<br /></p>
                <div><span className="badge badge-info">-10%</span></div>
              </div>
              <div className="d-flex justify-content-between align-items-end pb-2">
                <div className="product-price">
                  <span><i className="fas fa-rupee-sign" /> 250</span>
                  <span className="mx-2 cross pl-2"><span>₹</span>280</span>
                </div>
                <div className="col px-0">
                  <Link to="/" className="btn btn-outline-primary btn-sm d-block px-0 rounded-pill add-to-cart-btn">Add to Cart</Link>
                </div>
              </div>
            </div>
          </div>
          <div className="col-xxl-3 col-lg-4 col-md-6 col-sm-6 py-3">
            <div className="card product product-item">
              <Link to="/product-details" className="product-img">
                <img src="assets/images/product/product1.jpg" alt="" className="img-fluid" />
              <div className="d-flex justify-content-between py-2 mb-3">
                <p className="product-name">Toys Name1<br /></p>
                <div><span className="badge badge-info">-10%</span></div>
              </div>
              </Link>
              <div className="d-flex justify-content-between align-items-end pb-2">
                <div className="product-price">
                  <span><i className="fas fa-rupee-sign" /> 250</span>
                  <span className="mx-2 cross pl-2"><span>₹</span>280</span>
                </div>
                <div className="col px-0">
                  <Link to="/" className="btn btn-outline-primary btn-sm d-block px-0 rounded-pill add-to-cart-btn">Add to Cart</Link>
                </div>
              </div>
            </div>
            
          </div>
          <div className="col-xxl-3 col-lg-4 col-md-6 col-sm-6 py-3">
            <div className="card product product-item">
              <Link to="/product-details" className="product-img">
                <img src="assets/images/product/product2.jpg" alt="" className="img-fluid" />
               </Link>
              <div className="d-flex justify-content-between py-2 mb-3">
               <p className="product-name">Toys Name<br /></p>
                <div><span className="badge badge-info">-10%</span></div>
              </div>
              <div className="d-flex justify-content-between align-items-end pb-2">
                <div className="product-price">
                  <span><i className="fas fa-rupee-sign" /> 250</span>
                  <span className="mx-2 cross pl-2"><span>₹</span>280</span>
                </div>
                <div className="col px-0">
                   <Link to="/" className="btn btn-outline-primary btn-sm d-block px-0 rounded-pill add-to-cart-btn">Add to Cart</Link>
                </div>
              </div>
            </div>
          </div>
          <div className="col-xxl-3 col-lg-4 col-md-6 col-sm-6 py-3">
            <div className="card product product-item">
              <Link to="/product-details" className="product-img">
                <img src="assets/images/product/product3.jpg" alt="" className="img-fluid" />
               </Link>
              <div className="d-flex justify-content-between py-2 mb-3">
                <p className="product-name">Toys Name<br /></p>
                <div><span className="badge badge-info">-10%</span></div>
              </div>
              <div className="d-flex justify-content-between align-items-end pb-2">
                <div className="product-price">
                  <span><i className="fas fa-rupee-sign" /> 250</span>
                  <span className="mx-2 cross pl-2"><span>₹</span>280</span>
                </div>
                <div className="col px-0">
                   <Link to="/" className="btn btn-outline-primary btn-sm d-block px-0 rounded-pill add-to-cart-btn">Add to Cart</Link>
                </div>
              </div>
            </div>
          </div>
          <div className="col-xxl-3 col-lg-4 col-md-6 col-sm-6 py-3">
            <div className="card product product-item">
             <Link to="/product-details" className="product-img">
                <img src="assets/images/product/product4.jpg" alt="" className="img-fluid" />
             </Link>
              <div className="d-flex justify-content-between py-2 mb-3">
                <p className="product-name">Toys Name<br /></p>
                <div><span className="badge badge-info">-10%</span></div>
              </div>
              <div className="d-flex justify-content-between align-items-end pb-2">
                <div className="product-price">
                  <span><i className="fas fa-rupee-sign" /> 250</span>
                  <span className="mx-2 cross pl-2"><span>₹</span>280</span>
                </div>
                <div className="col px-0">
                  <Link to="/" className="btn btn-outline-primary btn-sm d-block px-0 rounded-pill add-to-cart-btn">Add to Cart</Link>
                </div>
              </div>
            </div>
          </div>
          <div className="col-xxl-3 col-lg-4 col-md-6 col-sm-6 py-3">
            <div className="card product product-item">
              <Link to="/product-details" className="product-img">
                <img src="assets/images/product/product5.jpg" alt="" className="img-fluid" />
               </Link>
              <div className="d-flex justify-content-between py-2 mb-3">
                <p className="product-name">Toys Name<br /></p>
                <div><span className="badge badge-info">-10%</span></div>
              </div>
              <div className="d-flex justify-content-between align-items-end pb-2">
                <div className="product-price">
                  <span><i className="fas fa-rupee-sign" /> 250</span>
                  <span className="mx-2 cross pl-2"><span>₹</span>280</span>
                </div>
                <div className="col px-0">
                   <Link to="/" className="btn btn-outline-primary btn-sm d-block px-0 rounded-pill add-to-cart-btn">Add to Cart</Link>
                </div>
              </div>
            </div>
           
          </div> */}
        </>
    )
}

export default ProductCard;
