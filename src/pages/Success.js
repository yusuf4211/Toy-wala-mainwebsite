import React, {useEffect, useState,useRef } from 'react'
import Layout from '../layout/LayoutTwo';
// import '../style/product.scss';
import { useDispatch } from "react-redux";
import Modal from 'react-bootstrap/Modal';
import { NavLink } from 'react-router-dom';
import { Link} from 'react-router-dom';
import { ActiveAccount } from "../actions/address"
import axios from '../Api/axios-auth'
import {fetchcart} from '../actions/cart'

const Success = () => {
  const dispatch= useDispatch();
//   const { WISHLIST} = useSelector(state => state);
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
  const[orderId,setOrderId]=useState("")

  const[show,setShow]=useState(false)
  const [show1, setShow1] = useState(false);
  const handleClose1 = () => {setShow1(false)
    handleClick()};
    
    useEffect(() => {
     if( JSON.parse(localStorage.getItem("orderKaro")).type==="order")
     {
      axios.post('/order/create-orders', JSON.parse(localStorage.getItem("orderKaro"))).then(response => {
        let res = JSON.parse(response.data)

        if (res.success === true) {
          // alert("OTP Sent Successfully")
        //    setModalShow(true)
        setOrderId(res.data.orderId)
        setShow(true)
           dispatch(fetchcart())
           setShow1(true)

           // addToast("OTP Sent", { appearance: "success", autoDismiss: true });
           

        }
        else {
          // seterror(res.message)
        //   addToast(res.message, { appearance: "error", autoDismiss: true });
        }

    }).catch((error) => {
        console.log(error);
    }).then(() => {
        console.log("-----always executes");
    })
     }
     if( JSON.parse(localStorage.getItem("orderKaro")).type==="buynow")
     {
      axios.post('/order/buy-now', JSON.parse(localStorage.getItem("orderKaro"))).then(response => {
        let res = JSON.parse(response.data)

        if (res.success === true) {
          // alert("OTP Sent Successfully")
        //    setModalShow(true)
        setOrderId(res.data.orderId)

        setShow(true)

           dispatch(fetchcart())
           setShow1(true)

           // addToast("OTP Sent", { appearance: "success", autoDismiss: true });
           

        }
        else {
          // seterror(res.message)
        //   addToast(res.message, { appearance: "error", autoDismiss: true });
        }

    }).catch((error) => {
        console.log(error);
    }).then(() => {
        console.log("-----always executes");
    })
     }
     if( JSON.parse(localStorage.getItem("orderKaro")).type==="reorder")
     {
      axios.post('/order/re-order', JSON.parse(localStorage.getItem("orderKaro"))).then(response => {
        let res = JSON.parse(response.data)

        if (res.success === true) {
          // alert("OTP Sent Successfully")
        //    setModalShow(true)
        setOrderId(res.data.orderId)

        setShow(true)

           dispatch(fetchcart())
           setShow1(true)

           // addToast("OTP Sent", { appearance: "success", autoDismiss: true });
           

        }
        else {
          // seterror(res.message)
        //   addToast(res.message, { appearance: "error", autoDismiss: true });
        }

    }).catch((error) => {
        console.log(error);
    }).then(() => {
        console.log("-----always executes");
    })
     }
        }, [dispatch]);

    return (
        <Layout>
                 <div class="py-3 border-top border-light-primary bg-white">
        <div class="container">
          <div class="row">
            <nav aria-label="breadcrumb">
              <ol class="breadcrumb pl-sm-0 h5 main-heading custom-breadcrumb">
                <li class="breadcrumb-item"><a href="index.html">Home</a></li>
                <li class="breadcrumb-item active" aria-current="page">Checkout</li>
              </ol>
            </nav>
          </div>
        </div>
      </div>
      {show===false?(<div className='flone-preloader-wrapper'>
      <span className="mr-20" style={{  "position":"absolute",
    "height": window.innerHeight ,
    "width": window.innerWidth,

    "left":"50%",
    // "top":"50%",
    "marginTop":"50px" ,
    "marginLeft":- (window.innerHeight/3) }}>Please Do Not Reload or Navigate From this page</span>
      <span style={{  "position":"absolute",
    "height": window.innerHeight ,
    "width": window.innerWidth,

    "left":"50%",
    // "top":"50%",
    "marginTop":"30px" ,
    "marginLeft":- window.innerHeight/3 }}>Please Wait While We Process  Your Order</span>

            <div className='flone-preloader'>
              <span></span>
              <span></span>
            </div>
          </div>):null}
      <NavLink
                    to="/my-account"
                  
                    className="nav-link"
                  >    <button   onClick={()=>{
                    localStorage.removeItem("orderKaro")

                    dispatch(ActiveAccount('myOrder'))
                    setShow1(false)
                 }} ref={myRefname} style={{display:"none"}}  className="btn-style px-5">Next</button>
                   </NavLink>
            <div>
            <Modal
        show={show1}
        centered
        onHide={()=>handleClose1()}
      >
        <Modal.Body className="p-0">
        
        <div className="modal-content custom-modal-content">
          <div className="modal-body custom-modal-body pt-0">
            <div className="text-center mt-4">
            <p className="text-success h6-max-xxs font-weight-bold">
              Your Order has been Placed.
                </p>
                <p className="text-success h6-max-xxs font-weight-bold">
              OrderId: {orderId}
                </p>
                <p className="text-success h6-max-xxs font-weight-bold">
              Please Check Your Email For Invoice
                </p>
            </div>
          </div>
          <div className="col-sm-8 mx-auto mb-4">
          <Link to="/my-account">
             <button 
              onClick={()=>{
                localStorage.removeItem("orderKaro")

                dispatch(ActiveAccount('myOrder'))
                setShow1(false)
             }}
              className="btn btn-primary btn-block mb-4">Ok</button>
          </Link>
          </div>
        </div>
        </Modal.Body>
       
      </Modal>
      <section className="pt-4 px-lg-5 px-md-4 px-3">
        <div className="container-fluid pb-4 px-md-0 pl-sm-3">
        </div>
       <div className="container-fluid">
          <div className="row justify-content-center">
            <div className="col-auto my-3">
              <div className="card text-center bg-white border-0">
                <div className="empty-wishlist-img">
                  <img src="assets/images/icons/empty-wishlist.png" alt="" className="img-cat" />                </div>
                <div className="card-body pt-1">
                  {/* <p className="text-gray">Empty Wishlist!</p> */}
                  <Link to="/shopall?page=1" className="btn customButton mt-2">Start Shopping</Link>
                </div>
              </div>
            </div>
          </div>
        </div>
</section>
            </div>
        </Layout>
    )
}

export default Success;
