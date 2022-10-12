import React from "react";
import { Switch, Route } from "react-router-dom";
export default (
  <Switch>
    <Route
            exact
            path={ '/'}
          
          />
            <Route
            exact
            path={ '/home'}
           
          />
          {/* <Route
            exact
            path={ '/cart'}
            component={requireAuth(Cart)}
          /> */}
            <Route
            exact
            path={ '/my-account'}
           
          />
          <Route
            exact
            path={ '/order'}
         
          />
  <Route
            exact
            path={ '/cancelorder'}
         
          />
          <Route
            exact
            path={ '/checkout'}
           
          />

         <Route
            exact
            path={ '/buynow'}
         
          />

          <Route
            exact
            path={ '/reorder'}
            
          />
 <Route
            exact
            path={ '/successorder'}
          
          />

          <Route
            exact
            path={ '/wishlist'}
         
          />
          <Route
            exact
            path={ '/product-details'}
        
          />
          <Route
            exact
            path={ '/product-details/:slug'}
         
          />
          {/* <Route
            exact
            path={ '/product-details/:slug/short-description'}
         
          />
           <Route
            exact
            path={ '/product-details/:slug/long-description'}
         
          /> */}

          <Route
            exact
            path={ '/shop/:slug'}

          />
           <Route
            exact
            path={ '/shop/:slug/:slug'}
          
          />

          <Route
            exact
            path={ '/toyvala-shop/:slug'}
        
          />

         <Route
            exact
            path={ '/toyvala-shop/:slug/:slug'}
          
          />

         <Route
            path={ '/store'}
          
          />
            <Route
            path={ '/toystore'}
         
          />

       <Route
              path={ '/shopall'}
             
            />
                {/* <Route
              path={ '/toyshopall'}
              component={requireAuth(ShopAll)}
            /> */}


        <Route
        exact
        path={ '/premium'}
    
      />
       
       <Route
            exact
            path={ '/term-and-condition'}
       
          />

          <Route
            exact
            path={ '/about'}
         
          />

          <Route
            exact
            path={ '/privacy'}
          />

          <Route
            exact
            path={ '/delivery-info'}
          />

<Route
            exact
            path={ '/return-policy'}
          />

         <Route
            exact
            path={ '/faq'}
          />

          <Route
            exact
            path={ '/contact-us'}
          />

          <Route
            exact
            path={ '/contact-form'}
          />


         <Route
            exact
            path={ '/reset-password'}
          />

          <Route
            exact
            path={ '/activate/email'}
          />

  </Switch>
);
