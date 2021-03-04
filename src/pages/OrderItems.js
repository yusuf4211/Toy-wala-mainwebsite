import React,{useState} from 'react';
// import shopList from '../wrapper/shop/ShopList';
import ReactStars from "react-rating-stars-component";

import '../style/css/custom.css'
import axiosauth from '../Api/axios-auth'

import { useToasts } from "react-toast-notifications";


const OrderItems = ({items,load}) => {

  const { addToast } = useToasts();
  const[i,seti]=useState(null)
  const[i1,seti1]=useState(null)

  const ratingChanged1 = (newRating) => {
    console.log("new Update Rating", newRating);
    setUpdateRating({ ...updateRating, rating1: newRating });
  };
  // eslint-disable-next-line
  const [updateRating, setUpdateRating] = useState({
    review1: "",
    rating1: 5,
  });
  const addReview=(id)=>{
    let obj={
      "productId": id,

"rating":updateRating.rating1,
"review":updateRating.review1
}
    axiosauth
    .post('/products/add-review-rating', obj)
    .then((response) => {
      const res = JSON.parse(response.data);
      if (res.success === true) {
              addToast("Review Added Successfully", { appearance: "success", autoDismiss: true });
              seti1(null)
               load()
       
      } else {
        addToast(res.message, { appearance: "success", autoDismiss: true });

        console.log(res.message);
      }
}).catch((error) => {
    console.log(error);
}).then(() => {
    console.log("-----always executes");
})
 
  }

    return (
        <div className="col-12">
                    {items && items.length > 0
                              ? items.map((value, index) => {
                                return (
                                    <div className=" pt-3" >
                                    <div className="card card-body border-0 bg-white p-0">
                                      <div className="row col-xl-11 px-0">
                                        <div className="col-md-20 col-12 py-sm-3 pb-3 d-md-flex justify-content-center align-items-center">
                                          <div className="img-holder product-image d-flex">
                       
                                          {value.productId!==null&&value.productId.productCatalogue.imageUrls[0]?(                                     <img src={value.productId.productCatalogue.imageUrls[0].url} alt="" className="img-fluid w-100" />
):(                                     <img src="/assets/images/no-image.jpg" alt="" className="img-fluid w-100" />
)}
                                            {/* <img src="assets/images/product/organic-green-tea.png" alt="" className="img-fluid w-100" /> */}
                                            </div>
                                        </div>
                                        {value.productId!==null?(         <div className="col-md-20 col-9 py-md-3 py-1 d-md-flex justify-content-center align-items-center">
                                          <div className="col-12 text-right px-0">
                                            <p className="font-weight-medium mb-0">{value.productId.productCatalogue.name}</p>
                                            <p className="text-gray"><span className="text-gray d-block text-uppercase">  <small> 
                                                {value.productId.selectedVariant.variant[0]?value.productId.selectedVariant.variant[0].parentVariant.variantName:""}
                    {value.productId.selectedVariant.variant[0]?"-":""}
                {value.productId.selectedVariant.variant[0]?value.productId.selectedVariant.variant[0].value:""}</small><br></br>
                <small>{value.productId.selectedVariant.variant[1]?" "+value.productId.selectedVariant.variant[1].parentVariant.variantName:""}
                {value.productId.selectedVariant.variant[1]?"-":""}
                {value.productId.selectedVariant.variant[1]?value.productId.selectedVariant.variant[1].value:""}</small>{value.productId.selectedVariant.variant[1]?(<br></br>):null}
               <small> {value.productId.selectedVariant.variant[2]?" "+value.productId.selectedVariant.variant[2].parentVariant.variantName:""}
                {value.productId.selectedVariant.variant[2]?"-":""}
                {value.productId.selectedVariant.variant[2]?value.selectedVariant.variant[2].value:""}</small>{value.productId.selectedVariant.variant[2]?(<br></br>):null}</span></p>
                                          </div>
                                        </div>):null}
                               
                                        <div className="col-md-20 col-auto order-4 order-md-3 py-sm-3 mb-3 py-1 d-flex justify-content-center align-items-center text-right">
                                          <p style={{marginLeft:"8em"}} className="font-weight-medium text-light-success ">₹<span>{value.price}</span>{"\n"}<span className="text-gray ml-1">x </span>{"\n"}<span className="text-gray ">{value.quantity}</span></p>
                                        </div>
                                        <div className="col-lg-20 col order-5 order-md-4 py-md-3 pl-md-3 pl-sm-0 py-2 d-md-flex justify-content-center align-items-center">
                                          <div style={{marginLeft:"11em"}}  className="mb-4 pb-2">
                                           {value.isCancelled===true&&value.isDelivered===false?"Cancelled":"" }
                                           {value.isCancelled===true&&value.isDelivered===false?"Cancelled":"" }
                                          Status:Ordered
                                          </div>
                                        </div>
                                        {value.productId!==null?(  <div  className="col-lg-20 col-md-auto col-auto order-3 order-md-6 py-md-3 mb-3 p-0 d-md-flex justify-content-center align-items-center">
                                     {value.productId.canReview===true?( <button onClick={()=>seti1(index)} style={{marginLeft:"15em"}}   className="btn btn-sm text-warning text-uppercase mb-3" type="button" data-toggle="collapse" data-target="#view-detail1-review1" aria-expanded="false" aria-controls="view-detail1-review1">WRITE A REVIEW</button>):( <button onClick={()=>seti(index)} style={{marginLeft:"15em"}}   className="btn btn-sm text-warning text-uppercase mb-3" type="button" >View</button>)}    
                                        </div>):null}
                                      
                                      </div>
                                      <div style={{display:i1===index?"":"none"}} className="row">
                                        <div className="col-12">
                                          <div className="col">
                                            <div className="collapse" id="view-detail1-review1">
                          
                                              <form onSubmit={(e)=>e.preventDefault()} action>
                                              <div className="row">
                                      <div className="star-box ml-4">
                                        <span>Your rating:</span>
                                        <div className="ratting-star">
                                          <ReactStars
                                            count={5}
                                            value={updateRating.rating1}
                                            onChange={ratingChanged1}
                                            size={24}
                                            activeColor="#ffd700"
                                          />
                                        </div>
                                      </div>
                                      </div>
                                                <textarea value={updateRating.review1} required={true} onChange={(e)=>    setUpdateRating({ ...updateRating, review1: e.target.value })
} name id rows={2} className="form-control bg-light-gray border-0" placeholder="Type  Here.." defaultValue={""} />
                                                <div className="text-right col-12">
                                                  <button onClick={()=>seti1(null)} data-toggle="collapse" data-target="#view-detail1-review1" aria-expanded="false" aria-controls="view-detail1-review1" className="btn btn-sm my-3 btn-outline-primary">Cancel</button>
                                                  <button data-toggle="collapse" data-target="#view-detail1-review1" aria-expanded="false" aria-controls="view-detail1-review1" 
                                                   onClick={()=>addReview(value.productId.productId)} 
                                                    className="btn btn-sm my-3 btn-primary">Submit</button>
                                                </div>
                                              </form>
                                            </div>
                                          </div>
                                        </div>
                                      </div>
                             
                             {i===index?(     <div className="row">
                                        <div className="col-12">
                                          <div className="col">
                                            <div >
                          
                                            
                                              <div className="row">
                                      <div className="star-box ml-4">
                                        <span>Your rating:</span>
                                        <div className="ratting-star">
                                          <ReactStars
                                            count={5}
                                            value={value.productId.rating}
                                           
                                            size={24}
                                            activeColor="#ffd700"
                                          />
                                        </div>
                                      </div>
                                      </div>
                                      <span style={{"margin-left":"-57em"}}>Your review:</span>

                                            <p style={{"margin-left":"-53em"}}>{value.productId.review}</p>
                                                <div >
                                                  <button style={{"margin-left":"-65em"}} onClick={()=>seti(null)} className="btn btn-sm my-3 btn-outline-primary">Ok</button>
                                                 
                                                </div>
                                           
                                            </div>
                                          </div>
                                        </div>
                                      </div>):null}
                                 
                                   
                                    </div>
                                  </div>
                                )
                              })
                              : (    <div>
                                 
                                </div>    )}
           
     
      </div>
    )
}

export default OrderItems;
