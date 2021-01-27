import React from 'react';
import Header from '../components/header/Header';
import HeaderOne from '../components/header/HeaderOne';
// import ImportantDetails from '../components/others/ImportantDetails';
import Footer from '../components/footer/Footer';
import Categories from '../components/others/Categories';
import {  useSelector } from "react-redux";
import LoginRegister from '../pages/LoginRegister'
import {Link} from 'react-router-dom';

const Layout = (props) => {
  const {authenticated} = useSelector((state) => state);
    const st= useSelector((state) => state);
    console.log("State", st)
    return (
        <>
            {authenticated?(<HeaderOne />):(<Header />)}

            <main class="page-wrapper home-page">
                <Categories/>
                <div className="py-3 border-top border-light-primary bg-white">
                <div class="container-fluid px-md-5 mx-sm-3">
          <div class="row">
            <nav aria-label="breadcrumb">
              <ol class="breadcrumb h5 custom-breadcrumb">
                <li class="breadcrumb-item"><Link to="/">Home</Link></li>
                <li class="breadcrumb-item active" aria-current="page">Puzzle</li>
              </ol>
            </nav>
          </div>
        </div>
      </div>
            {props.children}
            
            <LoginRegister/>
            </main>
            <Footer />
         
        </>
    )
}

export default Layout;
