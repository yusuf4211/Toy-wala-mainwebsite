import React from 'react';
import Header from '../components/header/Header';
import HeaderOne from '../components/header/HeaderOne';
import '../style/css/_preloader.scss'

import ImportantDetails from '../components/others/ImportantDetails';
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


const LayoutThree = (props) => {
  const {
 authenticated
   } = useSelector((state) => state);
    return (
        <>
  {authenticated?(<HeaderOne />):(<Header />)} 
              <main class="page-wrapper home-page">
            
           
            {props.children}
            <Cart/>
            <ImportantDetails/>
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

export default LayoutThree;
