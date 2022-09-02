import React,{useEffect} from 'react'
import { useToasts } from "react-toast-notifications";

import axios from '../Api/axios-auth'


const Activate = () => {
    const { addToast } = useToasts();
    const getQueryVariable = (variable) => {
        var query = window.location.search.substring(1);
        var vars = query.split("&");
        for (var i = 0; i < vars.length; i++) {
          var pair = vars[i].split("=");
          if (pair[0] === variable) { return pair[1]; }
        }
        return (false);
      }
    useEffect(()=>{
        let obj = {
            "userEmail": getQueryVariable('email'),
            "token": getQueryVariable('token'),

          }
          axios.post('/commonroutes/activate-email', obj).then(response => {
            let res = JSON.parse(response.data)
    
            if (res.success === true) {
            
              addToast("Email Verified successfully", { appearance: "success", autoDismiss: true });
               
    
            }
            else {
              addToast(res.message, { appearance: "error", autoDismiss: true });
            }
    
        }).catch((error) => {
            console.log(error);
        }).then(() => {
            console.log("-----always executes");
        })
      },[addToast])


    return (
        <section className="pt-4 px-lg-5 px-md-4 px-3">
        <div className="container-fluid pb-4 px-md-0 pl-sm-3">
       
        </div>
    <div className="container-fluid">
          <div className="row justify-content-center">
            <div className="col-auto my-3">
              <div className="card text-center bg-white border-0">
                <div className="empty-wishlist-img">
                  {/* <img src="assets/images/icons/empty-wishlist.png" alt="" className="img-cat" />   */}
                                </div>
                <div className="card-body pt-1">
                  <p className="text-gray">Your Email Has Been Verified!</p>
                  <a href="/" className="btn btn-primary mt-2">Start Shopping</a>
                </div>
              </div>
            </div>
          </div>
        </div>
      
        <div className="container-fluid my-md-5 my-4">
          <di className="row justify-content-end">
            <div className="col-auto pr-md-0">
              {/* <button className="btn btn-primary px-sm-5">Continue Shopping</button> */}
            </div>
          </di>
        </div>
      </section>
    )
}

export default Activate;
