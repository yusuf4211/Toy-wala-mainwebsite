import React from 'react';
import Header from '../components/header/Header';

import ImportantDetails from '../components/others/ImportantDetails';
import Footer from '../components/footer/Footer';
import Categories from '../components/others/Categories';

const Layout = (props) => {
    return (
        <>
            <Header />
            <main class="page-wrapper home-page">
                <Categories/>
                <section className="py-0  bg-lighter-gray">
        <div className="container">
          <div className="row py-3">
            <nav aria-label="breadcrumb">
              <ol className="breadcrumb h5 custom-breadcrumb">
                <li className="breadcrumb-item"><a href="index.html">Home</a></li>
                <li className="breadcrumb-item active" aria-current="page">Grocery</li>
              </ol>
            </nav>
          </div>
          </div>
      </section>
            {props.children}
            
            <ImportantDetails/>
            </main>
            <Footer />
         
        </>
    )
}

export default Layout;
