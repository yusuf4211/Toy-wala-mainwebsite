import React,{lazy,Suspense,useEffect } from 'react';
// import logo from './logo.svg';
import './style/common.scss';
import './style/css/custom2.scss';
import 'react-confirm-alert/src/react-confirm-alert.css';
import './style/css/_preloader.scss'
import { ToastProvider } from 'react-toast-notifications';
import loadjs from 'loadjs';

import { BrowserRouter as Router, Switch, Route } from 'react-router-dom';
import { authenticated } from './actions/login';
import{loadNavBarData,loadHomePageData} from './actions/homepage'
import { blockbusteroffers,mostsold,mostviewed} from './actions/product';
// ######  pages   ##### 
// import Home from './pages/Home';
// import Cart from './pages/Cart';
// import Order from './pages/Order';
// import Wishlist from './pages/Wishlist';
// import ProductDetails from './pages/ProductDetails';
// import Shop from './pages/Shop';
// import Faq from './pages/Premium';
// import TermandCondition from './pages/cms/TermandCondition';
// import DeliveryInfo from './pages/cms/DeliveryInfo';
// import Privacy from './pages/cms/Privacy';
// import AboutUs from './pages/cms/AboutUs';
// import FAQuestion from './pages/cms/FAQuestion';
// import ContactUs from './pages/ContactUs';
// import ContactForm from './pages/ContactForm';
// import ResetPassword from './pages/ResetPassword';
// import EmailVerify from './pages/EmailVerify';



import MyAccount from './pages/MyAccount';
import { store } from '../src/components/store';
import requireAuth from './components/hoc/require_auth';
import noRequireAuth from './components/hoc/no_require_auth';


// lazy loader
const Home = lazy(() => import('./pages/Home'));
// const Cart = lazy(() => import('./pages/Cart'));
// const Activate = lazy(() => import('./pages/Activate'));
const Order = lazy(() => import('./pages/Order'));
const BuyNow = lazy(() => import('./pages/BuyNow'));
const Wishlist = lazy(() => import('./pages/Wishlist'));
const ProductDetails = lazy(() => import('./pages/ProductDetails'));
const Shop = lazy(() => import('./pages/Shop'));
const Faq = lazy(() => import('./pages/Premium'));
const TermandCondition = lazy(() => import('./pages/cms/TermandCondition'));
const DeliveryInfo = lazy(() => import('./pages/cms/DeliveryInfo'));
const ReturnAndCancellation = lazy(() => import('./pages/cms/ReturnAndCancellation'));

const Privacy = lazy(() => import('./pages/cms/Privacy'));
const AboutUs = lazy(() => import('./pages/cms/AboutUs'));
const FAQuestion = lazy(() => import('./pages/cms/FAQuestion'));
const ContactUs = lazy(() => import('./pages/ContactUs'));
const ContactForm = lazy(() => import('./pages/ContactForm'));
const ResetPassword = lazy(() => import('./pages/ResetPassword'));
const EmailVerify = lazy(() => import('./pages/EmailVerify'));
const NotFound = lazy(() => import('./pages/NotFound'));
const ShopSearch = lazy(() => import('./pages/ShopSearch'));
const ShopAll = lazy(() => import('./pages/ShopAll'));
const Success = lazy(() => import('./pages/Success'));

const CancelOrder = lazy(() => import('./pages/CancelOrder'));

const ReOrder = lazy(() => import('./pages/ReOrder'));

const LongDescription = lazy(() => import('./pages/LongDescription'));
const ShortDescription = lazy(() => import('./pages/ShortDescription'));




/*
 Check if user token exists
 then dispatch AUTHENTICATED Action
*/
store.dispatch(loadNavBarData())
store.dispatch(blockbusteroffers())
store.dispatch(mostsold())
store.dispatch(mostviewed())
store.dispatch(loadHomePageData())
const user = localStorage.getItem('accesstoken');

if(user)
{
  store.dispatch(authenticated(true));

}
// }
function App() {


 useEffect(() => {

    loadjs('/assets/js/jquery.min.js', function() {
   
        loadjs('/assets/js/header.js', function() {          
          // loadjs('/assets/js/product.js', function() {            
            loadjs('/assets/plugins/bootstrap/js/bootstrap.bundle.min.js', function() {
                   
            });         
        // });      
 })
 });
     
  
});



  return (
  
    <div className="App">
  <ToastProvider placement='bottom-right'>
  
      <Router>

      <Suspense
         fallback={
          <div className='flone-preloader-wrapper'>
            <div className='flone-preloader'>
              <span></span>
              <span></span>
            </div>
          </div>
        }>


        <Switch>
          <Route
            exact
            path={process.env.PUBLIC_URL + '/'}
            component={noRequireAuth(Home)}
          />
            <Route
            exact
            path={process.env.PUBLIC_URL + '/home'}
            component={requireAuth(Home)}
          />
          {/* <Route
            exact
            path={process.env.PUBLIC_URL + '/cart'}
            component={requireAuth(Cart)}
          /> */}
            <Route
            exact
            path={process.env.PUBLIC_URL + '/my-account'}
            component={requireAuth(MyAccount)}
          />
          <Route
            exact
            path={process.env.PUBLIC_URL + '/order'}
            component={requireAuth(Order)}
          />
  <Route
            exact
            path={process.env.PUBLIC_URL + '/cancelorder'}
            component={requireAuth(CancelOrder)}
          />
          <Route
            exact
            path={process.env.PUBLIC_URL + '/checkout'}
            component={requireAuth(Order)}
          />

         <Route
            exact
            path={process.env.PUBLIC_URL + '/buynow'}
            component={requireAuth(BuyNow)}
          />

          <Route
            exact
            path={process.env.PUBLIC_URL + '/reorder'}
            component={requireAuth(ReOrder)}
          />
 <Route
            exact
            path={process.env.PUBLIC_URL + '/successorder'}
            component={Success}
          />

          <Route
            exact
            path={process.env.PUBLIC_URL + '/wishlist'}
            component={requireAuth(Wishlist)}
          />
          <Route
            exact
            path={process.env.PUBLIC_URL + '/product-details'}
            component={ProductDetails}
          />
          <Route
            exact
            path={process.env.PUBLIC_URL + '/product-details/:slug'}
            component={ProductDetails}
          />
           <Route
            exact
            path={process.env.PUBLIC_URL + '/product-details/longDescription/:slug'}
            component={LongDescription}
          />
           <Route
            exact
            path={process.env.PUBLIC_URL + '/product-details/shortDescription/:slug'}
            component={ShortDescription}
          />
          <Route
            exact
            path={process.env.PUBLIC_URL + '/shop/:slug'}
            component={noRequireAuth(Shop)}
          />
           <Route
            exact
            path={process.env.PUBLIC_URL + '/shop/:slug/:slug'}
            component={noRequireAuth(Shop)}
          />

          <Route
            exact
            path={process.env.PUBLIC_URL + '/toyvala-shop/:slug'}
            component={requireAuth(Shop)}
          />

         <Route
            exact
            path={process.env.PUBLIC_URL + '/toyvala-shop/:slug/:slug'}
            component={requireAuth(Shop)}
          />

         <Route
            path={process.env.PUBLIC_URL + '/store'}
            component={noRequireAuth(ShopSearch)}
          />
            <Route
            path={process.env.PUBLIC_URL + '/toystore'}
            component={requireAuth(ShopSearch)}
          />

       <Route
              path={process.env.PUBLIC_URL + '/shopall'}
              component={ShopAll}
            />
                {/* <Route
              path={process.env.PUBLIC_URL + '/toyshopall'}
              component={requireAuth(ShopAll)}
            /> */}


        <Route
        exact
        path={process.env.PUBLIC_URL + '/premium'}
        component={Faq}
      />
       
       <Route
            exact
            path={process.env.PUBLIC_URL + '/term-and-condition'}
            component={TermandCondition}
          />

          <Route
            exact
            path={process.env.PUBLIC_URL + '/about'}
            component={AboutUs}
          />

          <Route
            exact
            path={process.env.PUBLIC_URL + '/privacy'}
            component={Privacy}
          />

          <Route
            exact
            path={process.env.PUBLIC_URL + '/delivery-info'}
            component={DeliveryInfo}
          />

<Route
            exact
            path={process.env.PUBLIC_URL + '/return-policy'}
            component={ReturnAndCancellation}
          />

         <Route
            exact
            path={process.env.PUBLIC_URL + '/faq'}
            component={FAQuestion}
          />

          <Route
            exact
            path={process.env.PUBLIC_URL + '/contact-us'}
            component={ContactUs}
          />

          <Route
            exact
            path={process.env.PUBLIC_URL + '/contact-form'}
            component={ContactForm}
          />


         <Route
            exact
            path={process.env.PUBLIC_URL + '/reset-password'}
            component={noRequireAuth(ResetPassword)}
          />

          <Route
            exact
            path={process.env.PUBLIC_URL + '/activate/email'}
            component={EmailVerify}
          />

           <Route exact component={NotFound} />
          
        </Switch>
        </Suspense>
      </Router>
      </ToastProvider>
      </div>
      // </Provider>
    
  );
}

export default App;
