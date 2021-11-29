import React from 'react';
import '../../style/css/custom.css';
import {  useDispatch,useSelector } from "react-redux";
import {loadProductReviews
} from '../../actions/product'

const ReviewRating = ({review,product}) => {
  const {REVIEWS,REVIEWCOUNT} = useSelector(state => state);
  const dispatch=useDispatch()

        return (
        <>
        <div style={{display:REVIEWCOUNT===0?"none":""}} className="row section pb-0 pb-0 px-3 px-sm-0">
        <div className="product-detail-card col-12 px-0">
          <h6 className>Ratings &amp; Reviews</h6>
        </div>
        <div className="col-12 px-0">
          <div className="row">
            <div className="col-xl-3 col-lg-4 col-md-6 pr-md-0 pt-2">
              <div className="card rating-card">
                <div className="card-header pb-0">
                  <div className="card-header-content pb-3">
                    <h5 className="text-success"><i className="fas fa-star mr-1" /><span>{product.ratingsAverage.toFixed(1)}</span></h5>
                    <span className="font-weight-medium">{product.reviewCount} ratings &amp; Reviews</span>
                  </div>
                </div>
                <div className="card-body">
                  <div className="d-flex progress-bars align-items-center">
                    <div className="col-auto px-0" style={{width: "42px"}}>
                      <span className="d-flex align-items-center justify-content-between">
                        <span className="font-weight-medium text-dark">5</span>
                        <i className="fas fa-star mx-2 text-success" />
                      </span>
                    </div>
                    <div className="col px-0">
                      <div className="progress"> 
                        <div className="progress-bar bg-success" role="progressbar" style={{width: ((product.reviewStat.five/product.ratingSum)*100).toFixed(2)+"%"}} aria-valuenow={100} aria-valuemin={0} aria-valuemax={100} />
                      </div>
                    </div>
                    <div className="col-auto px-0" style={{width: "30px"}}>
                      <p className="small text-gray pl-2 m-0">{product.reviewStat.five}</p>
                    </div>
                  </div>
                  <div className="d-flex progress-bars align-items-center">
                    <div className="col-auto px-0" style={{width: "42px"}}>
                      <span className="d-flex align-items-center justify-content-between">
                        <span className="font-weight-medium text-dark">4</span>
                        <i className="fas fa-star mx-2 text-success" />
                      </span>
                    </div>
                    <div className="col px-0">
                      <div className="progress"> 
                        <div className="progress-bar bg-success" role="progressbar" style={{width: ((product.reviewStat.four/product.ratingSum)*100).toFixed(2)+"%"}}  
                        aria-valuenow={100} aria-valuemin={0} aria-valuemax={100} />
                      </div>
                    </div>
                    <div className="col-auto px-0" style={{width: "30px"}}>
                      <p className="small text-gray pl-2 m-0">{product.reviewStat.four}</p>
                    </div>
                  </div>
                  <div className="d-flex progress-bars align-items-center">
                    <div className="col-auto px-0" style={{width: "42px"}}>
                      <span className="d-flex align-items-center justify-content-between">
                        <span className="font-weight-medium text-dark">3</span>
                        <i className="fas fa-star mx-2 text-success" />
                      </span>
                    </div>
                    <div className="col px-0">
                      <div className="progress"> 
                        <div className="progress-bar bg-success" role="progressbar" 
                       style={{width: ((product.reviewStat.three/product.ratingSum)*100).toFixed(2)+"%"}} 
                         aria-valuenow={100} aria-valuemin={0} aria-valuemax={100} />
                      </div>
                    </div>
                    <div className="col-auto px-0" style={{width: "30px"}}>
                      <p className="small text-gray pl-2 m-0">{product.reviewStat.three}</p>
                    </div>
                  </div>
                  <div className="d-flex progress-bars align-items-center">
                    <div className="col-auto px-0" style={{width: "42px"}}>
                      <span className="d-flex align-items-center justify-content-between">
                        <span className="font-weight-medium text-dark">2</span>
                        <i className="fas fa-star mx-2 text-success" />
                      </span>
                    </div>
                    <div className="col px-0">
                      <div className="progress"> 
                        <div className="progress-bar bg-success" role="progressbar" 
style={{width: ((product.reviewStat.two/product.ratingSum)*100).toFixed(2)+"%"}}                         aria-valuenow={100} aria-valuemin={0} aria-valuemax={100} />
                      </div>
                    </div>
                    <div className="col-auto px-0" style={{width: "30px"}}>
                      <p className="small text-gray pl-2 m-0">{product.reviewStat.two}</p>
                    </div>
                  </div>
                  <div className="d-flex progress-bars align-items-center">
                    <div className="col-auto px-0" style={{width: "42px"}}>
                      <span className="d-flex align-items-center justify-content-between">
                        <span className="font-weight-medium text-dark">1</span>
                        <i className="fas fa-star mx-2 text-success" />
                      </span>
                    </div>
                    <div className="col px-0">
                      <div className="progress"> 
                        <div className="progress-bar bg-success" role="progressbar" 
                        
                        style={{width: ((product.reviewStat.one/product.ratingSum)*100).toFixed(2)+"%"}}                          aria-valuenow={100} aria-valuemin={0} aria-valuemax={100} />
                      </div>
                    </div>
                    <div className="col-auto px-0" style={{width: "30px"}}>
                      <p className="small text-gray pl-2 m-0">{product.reviewStat.one}</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="col-xl-9 col-lg-8 col-md-6 pl-md-0 pt-2">
              <div className="card review-card">
                <ul className="list-group list-group-flush border-0 w-100">
                {REVIEWS && REVIEWS.length > 0
                              ? REVIEWS.map((value, index) => {
                                return (
                                  <li className="list-group-item p-4">
                                  <div className="row">
                                    <div className="col">
                                      <div className="mb-2">
                                        <span className="badge px-2 py-1">
                                          <i className="fas fa-star mr-1" />
                                          <span className="font-weight-medium">{value.rating}</span>
                                        </span>
                                        {/* <span className="font-weight-medium ml-2">{value.review}</span> */}
                                      </div>
                                      <div className="mb-2">{value.review}</div>
                                      <div className="text-gray">{value.username}</div>
                                    </div>
                                    <div className="col-sm-auto pt-2 d-flex align-items-end">
                                      <div>
                                        {/* <button className="btn"><span className="sprite-icon w-25p icon-thumb-up" /></button> */}
                                        {/* <button className="btn"><span className="sprite-icon w-25p icon-flag" /></button> */}
                                      </div>
                                    </div>
                                  </div>
                                </li>
                                )
                              })
                              : (    null    )}
           
              
               
                  
                </ul>
              </div>
              <div style={{display:REVIEWS.length<REVIEWCOUNT?"":"none"}} className="text-center my-3">
                <button onClick={()=>{
                  dispatch(loadProductReviews(product.slug,REVIEWS.length))
                }} className="btn btn-outline-primary px-sm-5 px-4">View More</button>
              </div>
            </div>
          </div>
        </div>
      </div>

        </>
    )
}

export default ReviewRating;
