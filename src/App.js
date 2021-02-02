import React from 'react';
// import logo from './logo.svg';
// import './style/common.scss';
import './style/css/custom2.scss';

import { BrowserRouter as Router, Switch, Route } from 'react-router-dom';
import { authenticated } from './actions/login';
import{loadNavBarData,loadHomePageData} from './actions/homepage'
// ######  pages   ##### 
import Home from './pages/Home';
import Cart from './pages/Cart';
import Order from './pages/Order';
import Wishlist from './pages/Wishlist';
import ProductDetails from './pages/ProductDetails';
import Shop from './pages/Shop';
import Faq from './pages/Premium';
import TermandCondition from './pages/cms/TermandCondition';
import DeliveryInfo from './pages/cms/DeliveryInfo';
import Privacy from './pages/cms/Privacy';
import AboutUs from './pages/cms/AboutUs';
import FAQuestion from './pages/cms/FAQuestion';
import ContactUs from './pages/ContactUs';
import ContactForm from './pages/ContactForm';
import ResetPassword from './pages/ResetPassword';
import EmailVerify from './pages/EmailVerify';

import MyAccount from './pages/MyAccount';
import { store } from '../src/components/store';
import requireAuth from './components/hoc/require_auth';
import noRequireAuth from './components/hoc/no_require_auth';
/*
 Check if user token exists
 then dispatch AUTHENTICATED Action
*/
store.dispatch(loadNavBarData())
store.dispatch(loadHomePageData())
const user = localStorage.getItem('accesstoken');

if(user)
{
  store.dispatch(authenticated(true));

}
// }
function App() {
  return (
  
    <div className="App">

  
      <Router>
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
          <Route
            exact
            path={process.env.PUBLIC_URL + '/cart'}
            component={requireAuth(Cart)}
          />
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
            path={process.env.PUBLIC_URL + '/shop'}
            component={noRequireAuth(Shop)}
          />
          <Route
            exact
            path={process.env.PUBLIC_URL + '/toyvala-shop'}
            component={requireAuth(Shop)}
          />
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
            path={process.env.PUBLIC_URL + '/activate-email'}
            component={EmailVerify}
          />
          
        </Switch>
      </Router>
      </div>
      // </Provider>
    
  );
}

export default App;
