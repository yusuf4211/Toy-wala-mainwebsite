import React from 'react';
import Header from '../components/header/Header';
import HeaderOne from '../components/header/HeaderOne';
// import AboutTheCloth from '../components/others/AboutTheCloth';
import AboutTheCloth1 from '../components/others/AboutTheCloth1';
// import Banner3 from '../components/others/Banner3';
import Banner2 from '../components/others/Banner2';
// import StaticContent from '../components/others/StaticContent';
import OffersForYou from '../components/others/OffersForYou';
import MostSoldProducts from '../components/others/MostSoldProducts';
import OfferBanner from '../components/others/OfferBanner';
import MostViewedProducts from '../components/others/MostViewedProducts';
// import ArjoiPremium from '../components/others/ArjoiPremium';
import LastViewedProducts from '../components/others/LastViewedProducts';
// import ImportantDetails from '../components/others/ImportantDetails';
import ResetPasswordModal from '../components/others/ResetPasswordModal';
import AddMobileNumber from '../components/others/AddMobileNumber';
import ChangeMobileNumber from '../components/others/ChangeMobileNumber';
import Footer from '../components/footer/Footer';
import LoginRegister from '../pages/LoginRegister'
import ForgotPassword from '../pages/ForgotPassword'
import NewPassword from '../pages/NewPassword'
import {  useSelector } from "react-redux";
const Layout = (props) => {
    const {
        LASTVIEWED,authenticated
      } = useSelector((state) => state);

    return (
        <>
           {authenticated?(<HeaderOne />):(<Header />)} 
            <main className="page-wrapper home-page">
            {props.children}
            <AboutTheCloth1 />
            {/* <AboutTheCloth /> */}
            {/* <Banner3/> */}
            {/* <StaticContent /> */}
            <OffersForYou />
           
            <MostSoldProducts/>
            <OfferBanner/>
            <MostViewedProducts/>
            <Banner2/>
            {/* <ArjoiPremium/> */}
            {LASTVIEWED&&LASTVIEWED.length>2?(<LastViewedProducts/>):null} 
            {/* <ImportantDetails/> */}
            </main>
            <Footer />
            <LoginRegister />
            <ForgotPassword/>
            <ResetPasswordModal/>
            <NewPassword/>
            <AddMobileNumber/>
            <ChangeMobileNumber/>
    
        </>
    )
}

export default Layout;
