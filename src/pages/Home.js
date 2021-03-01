import React, {lazy,Suspense, useEffect,useRef,useState } from 'react'
import Layout from '../layout/Layout';
import { useDispatch, useSelector } from 'react-redux';
import { Modal } from "react-bootstrap";
import { sessionexpire } from '../actions/login';
import{categoryslug} from '../actions/homepage'

const Categories = lazy(() => import('../components/others/Categories'));


const Home = () => {
  const { sessionExpiry } = useSelector(state => state);
  const [modalIsOpen, setModalIsOpen] = useState(false)
  const dispatch = useDispatch();
  const myRefname1 = useRef(null);

  const myRefname = useRef(null);
  const handleClick = () => {
    // myRefname.current.focus();
    console.log("called")
    myRefname.current.dispatchEvent(
      new MouseEvent('click', {
        view: window,
        bubbles: true,
        cancelable: true,
        buttons: 1,
      }),
    );
  }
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
    dispatch(categoryslug(null))

    console.log("email------->",getQueryVariable("email"))
    if(getQueryVariable("email")!==false)
    {    console.log("emaila------->",getQueryVariable("email"))
    setTimeout(function(){   myRefname1.current.dispatchEvent(
      new MouseEvent('click', {
        view: window,
        bubbles: true,
        cancelable: true,
        buttons: 1,
      }),
    ); }, 300);
  
      //  handleClick()
    }
  },[dispatch])


  useEffect(() => {
    if (sessionExpiry === true) {
        setModalIsOpen(true)
    }
    else {
        setModalIsOpen(false)
    }

}, [sessionExpiry])

    return (
        <Layout>
    
    <Modal
        show={modalIsOpen}
        centered
      >
        <Modal.Body className="p-0">
        
        <div className="modal-content custom-modal-content">
          <div className="modal-body custom-modal-body pt-0">
            <div className="text-center mt-4">
              <p className="brand-color h6-max-xxs font-weight-bold">
              Your session has expired
                </p>
                   <h6 className="h6-max-xxs font-weight-medium">Sorry for the inconvenience.</h6>
              <h6 className="h6-max-xxs font-weight-medium">Please Login again.</h6>
            </div>
          </div>
          <div className="col-sm-8 mx-auto mb-4">
             <button 
              onClick={()=>{
                dispatch(sessionexpire(false))
                setModalIsOpen(false)
                  }}
              className="btn btn-primary btn-block mb-4">Ok</button>
          </div>
        </div>
        </Modal.Body>
       
      </Modal>

           <Suspense
         fallback={
          <div className='flone-preloader-wrapper'>
            <div className='flone-preloader'>
              <span></span>
              <span></span>
            </div>
          </div>
        }>
          <Categories/>
          </Suspense>
          <button style={{display:"none"}} ref={myRefname1} onClick={()=>handleClick()} >click me</button>

          <button style={{display:"none"}} ref={myRefname} type="submit" className="btn btn-primary btn-block mb-4" data-target="#new-password-modal" data-toggle="modal" data-dismiss="modal" aria-expanded="false" aria-controls="new-modal-title">Ok</button>
        </Layout>
    )
}

export default Home;
