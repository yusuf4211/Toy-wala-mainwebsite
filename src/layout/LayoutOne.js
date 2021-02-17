import React,{lazy,Suspense } from 'react';
import Header from '../components/header/Header';
import HeaderOne from '../components/header/HeaderOne';
import '../style/css/_preloader.scss'

// import ImportantDetails from '../components/others/ImportantDetails';
import Footer from '../components/footer/Footer';
// import Categories from '../components/others/Categories';
import {  useSelector } from "react-redux";
import LoginRegister from '../pages/LoginRegister'
import ForgotPassword from '../pages/ForgotPassword'
import ResetPasswordModal from '../components/others/ResetPasswordModal';

import NewPassword from '../pages/NewPassword'
import AddMobileNumber from '../components/others/AddMobileNumber';
import ChangeMobileNumber from '../components/others/ChangeMobileNumber';
import Cart from '../pages/Cart'

const Categories = lazy(() => import('../components/others/Categories'));

const Layout = (props) => {
  const {
 CATSLUG,authenticated,GLOBALTITLE
   } = useSelector((state) => state);
    return (
        <>
  {authenticated?(<HeaderOne />):(<Header />)} 
              <main class="page-wrapper home-page">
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
                {/* <section className="py-0  bg-lighter-gray">
        <div className="container">
          <div className="row py-3">
            <nav aria-label="breadcrumb">
              <ol className="breadcrumb h5 custom-breadcrumb">
                <li className="breadcrumb-item"><a href="index.html">Home</a></li>
                <li style={{textTransform:"capitalize"}} className="breadcrumb-item active" aria-current="page">{GLOBALTITLE!==null?"STORE":CATSLUG}</li>
              </ol>
            </nav>
          </div>
          </div>
      </section> */}
            {props.children}
            <Cart/>
            {/* <ImportantDetails/> */}
            <LoginRegister/>
            <ForgotPassword/>
            <ResetPasswordModal/>
            <NewPassword/>
            <AddMobileNumber/>
            <ChangeMobileNumber/>
            </main>
            <Footer />
         
        </>
    )
}

export default Layout;
