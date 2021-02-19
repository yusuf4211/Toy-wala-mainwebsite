import React from 'react';
import '../../style/css/plugins.css'

import '../../style/css/custom.css';
import {  useSelector } from "react-redux";

const AboutTheCloth = () => {
  const { HOMEDATA } = useSelector(state => state);

  
    return (
        <section style={{display:HOMEDATA.length>0?"":"none"}} className="banner bannerColor">
        <div id="carouselExampleFade" className="carousel slide" data-ride="carousel">
          <ol className="carousel-indicators">
          {HOMEDATA&&HOMEDATA.length>0 ?  <li data-target="#carouselExampleFade" data-slide-to={0} className="active" />:null}
          {HOMEDATA&&HOMEDATA.length>1 ? <li data-target="#carouselExampleFade" data-slide-to={1} />:null}
          {HOMEDATA&&HOMEDATA.length>2 ? <li data-target="#carouselExampleFade" data-slide-to={2} />:null}
          {HOMEDATA&&HOMEDATA.length>3 ?  <li data-target="#carouselExampleFade" data-slide-to={3} />:null}
          </ol>
          <div className="carousel-inner">
         {HOMEDATA&&HOMEDATA.length>0?(  
           <div className="carousel-item active">
              <div className="container">
                <div className="row">
                  <div className="col-lg-6 mb-5 mt-4">
                    <h1 className="heading-md p-0">{HOMEDATA[0].title}</h1>
                    <p className="p-0">{HOMEDATA[0].alt}</p>
                    <a href={HOMEDATA[0].link} target="_blank" rel="noopener noreferrer" className="btn btn-light px-5 mt-4">Explore All Product</a>
                  </div>
                  <div className="col-lg-6">
                    <img   src={`https://arjoi-assets.s3.ap-south-1.amazonaws.com${HOMEDATA[0].image}`}
                    // src="assets/images/home-organic-products.png" 
                    alt="" className="img-fluid" />
 

                  </div>
                </div>
              </div>
            </div>):null}  

            
        {HOMEDATA&&HOMEDATA.length>1?(    <div className="carousel-item">
              <div className="container">
                <div className="row">
                  <div className="col-lg-6 mb-5 mt-4 order-2">
                    <h1 className="heading-md p-0">{HOMEDATA[1].title}</h1>
                    <p className="p-0">{HOMEDATA[1].alt}</p>
                    <a href={HOMEDATA[1].link} target="_blank" rel="noopener noreferrer" className="btn btn-light px-5 mt-4">Explore All Product</a>
                  </div>
                  <div className="col-lg-6 order-1">
                    <img  src={`https://arjoi-assets.s3.ap-south-1.amazonaws.com${HOMEDATA[1].image}`} alt="" className="img-fluid" />
                  </div>
                </div>
              </div>
            </div>):null}
        {HOMEDATA&&HOMEDATA.length>2?( <div className="carousel-item">
              <div className="container">
                <div className="row">
                  <div className="col-lg-6 mb-5 mt-4 order-lg-1">
                    <h1 className="heading-md p-0">{HOMEDATA[2].title}</h1>
                    <p className="p-0">{HOMEDATA[2].alt}</p>
                    <a href={HOMEDATA[2].link} target="_blank" rel="noopener noreferrer" className="btn btn-light px-5 mt-4">Explore All Product</a>
                  </div>
                  <div className="col-lg-6 order-1">
                    <img src={`https://arjoi-assets.s3.ap-south-1.amazonaws.com${HOMEDATA[2].image}`} alt="" className="img-fluid" />
                  </div>
                </div>
              </div>
            </div>):null}
           {HOMEDATA&&HOMEDATA.length>3?(    <div className="carousel-item">
              <div className="container">
                <div className="row">
                  <div className="col-lg-6 mb-5 mt-4 order-2">
                    <h1 className="heading-md p-0">{HOMEDATA[3].title}</h1>
                    <p className="p-0">{HOMEDATA[3].alt}</p>
                    <a href={HOMEDATA[3].link} target="_blank" rel="noopener noreferrer" className="btn btn-light px-5 mt-4">Explore All Product</a>
                  </div>
                  <div className="col-lg-6 order-1">
                    <img src={`https://arjoi-assets.s3.ap-south-1.amazonaws.com${HOMEDATA[3].image}`} alt="" className="img-fluid" />
                  </div>
                </div>
              </div>
            </div>):null}
        
          </div>
          <a class="carousel-control-prev" href="#carouselExampleFade" role="button" data-slide="prev">
            <span class="carousel-control-prev-icon" aria-hidden="true"></span>
            <span class="sr-only">Previous</span>
          </a>
          <a class="carousel-control-next" href="#carouselExampleFade" role="button" data-slide="next">
            <span class="carousel-control-next-icon" aria-hidden="true"></span>
            <span class="sr-only">Next</span>
          </a>
        </div> 
      </section>
    )
}

export default AboutTheCloth;
