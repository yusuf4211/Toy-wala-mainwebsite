import React, {useEffect, useState,useRef } from 'react'
import Layout from '../layout/LayoutTwo';
// import '../style/product.scss';
import { useDispatch } from "react-redux";
import Modal from 'react-bootstrap/Modal';
import { NavLink } from 'react-router-dom';
import { Link} from 'react-router-dom';


const Cancel = () => {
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
  const[type,settype]=useState(null)
  const [show1, setShow1] = useState(false);
  const handleClose1 = () => {setShow1(false)
    handleClick()};
    
    useEffect(() => {
     if( JSON.parse(localStorage.getItem("orderKaro")).type==="order")
     {
           settype("order")
        //    localStorage.removeItem("orderKaro")
           setShow1(true)

        
     }
     if( JSON.parse(localStorage.getItem("orderKaro")).type==="buynow")
     {
           settype("buynow")
        //    localStorage.removeItem("orderKaro")

           setShow1(true)

         
     }
     if( JSON.parse(localStorage.getItem("orderKaro")).type==="reorder")
     {
           settype("reorder")
        //    localStorage.removeItem("orderKaro")

           setShow1(true)

         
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
    {type==="order"?( <NavLink
                    to="/order"
                  
                    className="nav-link"
                  >    <button   onClick={()=>{
                    localStorage.removeItem("orderKaro")
                    setShow1(false)
                 }} ref={myRefname} style={{display:"none"}}  className="btn-style px-5">Next</button>
                   </NavLink>):null} 
                   {type==="reorder"?( <NavLink
                    to="/reorder"
                  
                    className="nav-link"
                  >    <button   onClick={()=>{
                    localStorage.removeItem("orderKaro")
                    setShow1(false)
                 }} ref={myRefname} style={{display:"none"}}  className="btn-style px-5">Next</button>
                   </NavLink>):null} 
                   {type==="buynow"?( <NavLink
                    to="/buynow"
                  
                    className="nav-link"
                  >    <button   onClick={()=>{
                    localStorage.removeItem("orderKaro")
                    setShow1(false)
                 }} ref={myRefname} style={{display:"none"}}  className="btn-style px-5">Next</button>
                   </NavLink>):null} 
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
             Payment Processing Failed
                </p>
              <h6 className="h6-max-xxs font-weight-medium">Try Again!</h6>
            </div>
          </div>
          <div className="col-sm-8 mx-auto mb-4">
         {type==="order"?(<Link to="/order">
             <button 
              onClick={()=>{
                localStorage.removeItem("orderKaro")


                setShow1(false)
             }}
              className="btn btn-primary btn-block mb-4">Ok</button>
          </Link>):null} 
          {type==="reorder"?(<Link to="/reorder">
             <button 
              onClick={()=>{
                localStorage.removeItem("orderKaro")

                setShow1(false)
             }}
              className="btn btn-primary btn-block mb-4">Ok</button>
          </Link>):null} 
          {type==="buynow"?(<Link to="/buynow">
             <button 
              onClick={()=>{
                localStorage.removeItem("orderKaro")

                setShow1(false)
             }}
              className="btn btn-primary btn-block mb-4">Ok</button>
          </Link>):null} 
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

export default Cancel;
