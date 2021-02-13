import React, { useEffect, useState } from 'react';
import '../../style/css/plugins.css'
import '../../style/css/custom.css';
import {logoutUser} from "../../actions/login"
import { useDispatch,useSelector } from 'react-redux';
import Cart from '../../pages/Cart'
import loadjs from 'loadjs';
import { fetchcart } from '../../actions/cart';
import {searchproduct,title} from '../../actions/product'
import{brandslug} from '../../actions/homepage'
import { Redirect,Link} from 'react-router-dom';

const Header = () => {
  const[fullname,setfullname]=useState("");
  const [search, setSearch] = useState('');
  const [redirect, setRedirect] = useState(false);

  const { CARTITEMS} = useSelector(state => state);
  const dispatch = useDispatch();
    useEffect(()=>{
      var userData=JSON.parse(localStorage.getItem("userData"))
      if(userData!==null)
      setfullname(userData.firstName+userData.lastName)
    },[])

    useEffect(()=>{
      
      loadjs('/assets/js/jquery.min.js', function() {
        loadjs('/assets/js/header.js', function() {
      })
      });
    },[])


    const search1 = () => {
      if (search.length < 3) {
        alert('Title Length should be greater than or equal to 3')
        // addToast('Title Length should be greater than or equal to 3', {
        //   appearance: 'warning',
        //   autoDismiss: true,
        // });
      } else {
        dispatch(title(search))
        dispatch(brandslug(null))
  
        dispatch(searchproduct(0,1000000));
        setRedirect(true);
  
        // setRedirect(true);
      }
    };

    if (redirect === true) {
      return <Redirect to={process.env.PUBLIC_URL + `/toystore`}/>
    }
   
    return (

      <header id="top-header" className="site-header"> 
        <nav className="navbar container navbar-expand-xl px-md-0 py-0 navbar-dark">
          {/* <a  href="index.html"> */}
          <Link to="/" className="navbar-brand">
            <img src="/assets/images/logo_toyvala.png" alt="logo" className="logo toyvala-logo img-fluid"/>
            {/* <h4 className="mb-0 logo">LOGO</h4> */}
            </Link>
          {/* </a> */}
          <div className="nav-btns nav-item ml-auto col px-0 px-ms-3 d-flex align-items-center justify-content-end">
            <div className="input-group col-lg-2 col-md-3 col px-0 d-none d-sm-flex">
              <div className="input-group-prepend bg-none">
                <label className="input-group-text bg-none border-0 text-white" htmlFor="inputGroupSelect01"><i className="fas fa-map-marker-alt" /></label>
              </div>
              <select className="custom-select border-0 font-weight-medium" id="inputGroupSelect01">
                <option selected>Gurgaon</option>
                <option value={1}>One</option>
                <option value={2}>Two</option>
                <option value={3}>Three</option>
              </select>
            </div>
            <div className="col d-none d-md-block">
              <div className="input-group">
                <input type="search"
                 onKeyPress={event => {
                    if (event.key === 'Enter') {
                      if(search.length<3)
                      {
                        alert('Title Length should be greater than or equal to 3')

                      }
                      else
                      {
                        dispatch(title(search))
                        dispatch(brandslug(null))
                  
                        dispatch(searchproduct(0,1000000));
                        setRedirect(true);
      
                      }
                        
                        }
                      }} 
                      onChange={(e) => setSearch(e.target.value)}
                className="form-control border-0" placeholder="Search Products..." />
                <div className="input-group-append">
                  <span style={{cursor:"pointer"}}  onClick={() => search1()} className="input-group-text border-0 bg-white">
                    <i className="ti-search" />
                  </span>
                </div>
              </div>
            </div>
            <div className="btn  btn-group btn-drop px-0 py-0 ml-sm-3" data-toggle="collapse" href="#searchdrop" aria-expanded="false" aria-controls="searchdrop">
            
              <button type="button" className="btn btn-danger dropdown-toggle mb-0" data-toggle="dropdown" aria-haspopup="true" aria-expanded="false">
                <span className="mr-1"><i className="fas fa-user" /></span>
                <span className="name">{fullname}</span>
              </button>
              <div className="dropdown-menu my-0">
                <Link to="/my-account" className="dropdown-item"><span onClick={()=>{localStorage.setItem('ActiveAccount', 'myAccount')}}>My Account</span></Link>
               <Link to="/my-account" className="dropdown-item"><span onClick={()=>{localStorage.setItem('ActiveAccount', 'myAddress')}}>My Addresses</span></Link>
                <Link to="/my-account" className="dropdown-item" ><span onClick={()=>{localStorage.setItem('ActiveAccount', 'myOrder')}}>Order History</span></Link>
                
                <a onClick={()=>{dispatch(logoutUser())
                window.location.reload()} }className="dropdown-item" href="/">Logout</a>
              </div>
            </div>
            <Link to="/wishlist" className="btn btns rounded-0 nav-link d-none d-sm-block">
              <span className="mr-1"><i className="fas fa-heart" /></span>
              {/* <Link to="/wishlist"> */}
                 <span className="name">Wishlist</span>
              {/* </Link> */}
             
            </Link>

            <a onClick={()=>dispatch(fetchcart())} className="btn btns px-0 nav-link d-flex" data-toggle="collapse" href="#sidebar-cart" aria-expanded="false" aria-controls="searchdrop">
              <div className="btn-cart rounded">
                <span className="sprite-icon icon-shopping-cart-alt w-20p" />
              </div>
              <span className='count-style'>
                {CARTITEMS.length > 0
                  ? CARTITEMS.length
                  : 0}
              </span>
            </a>
            <Cart/>
            {/* <Link to="/order" className="btn btns px-0 nav-link d-flex">
              <div className="btn-cart rounded">
                <span className="sprite-icon icon-shopping-cart-alt w-20p" />
              </div>
            </Link> */}
          </div> 
        </nav>
      </header>
    )
}

export default Header;
