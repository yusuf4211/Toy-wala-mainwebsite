import React,{useState, useEffect} from 'react';
import '../../style/css/custom.css';
import axios from './../../Api/axios-auth'
import {  useSelector } from "react-redux";

const AboutTheCloth = () => {

  const { HOMEDATA } = useSelector(state => state);

  const [bannerList, setBannerlist]=useState([]);

  
  useEffect(() => {

   let obj = {
    "filters":{
      "typeId": "O4FFLiVb"
   }
   
    }

axios.post('/banner/load-banner', obj)
      .then(async (response) => {
          let res = JSON.parse(response.data)
          // console.log("jdkd", res)
          if (res.success === true) {
              console.log("banner true-->", res.data.banners);
              setBannerlist(res.data.banners)
          } else {
              console.log("banner fasle-->", res.data);
          }
      })
      .catch((error) => {
          console.log(error);
      })

  }, [])


  console.log("bannerList-->",bannerList)




    return (
      <section className="banner pt-0">
      <div id="carouselExampleFade" className="carousel slide" data-ride="carousel">
        <ol class="carousel-indicators">
          {/* <li data-target="#carouselExampleFade" data-slide-to="0" class="active"></li>
          <li data-target="#carouselExampleFade" data-slide-to="1"></li>
          <li data-target="#carouselExampleFade" data-slide-to="2"></li> */}


          {HOMEDATA&&HOMEDATA.length>0 ?  <li data-target="#carouselExampleFade" data-slide-to={0} className="active" />:null}
          {HOMEDATA&&HOMEDATA.length>1 ? <li data-target="#carouselExampleFade" data-slide-to={1} />:null}
          {HOMEDATA&&HOMEDATA.length>2 ? <li data-target="#carouselExampleFade" data-slide-to={2} />:null}
          {HOMEDATA&&HOMEDATA.length>3 ?  <li data-target="#carouselExampleFade" data-slide-to={3} />:null}
          {HOMEDATA&&HOMEDATA.length>4 ?  <li data-target="#carouselExampleFade" data-slide-to={4} />:null}



        </ol>
        <div className="carousel-inner">
      
        {HOMEDATA&&HOMEDATA.length>0?(
           <div className="carousel-item active">
           <a href={HOMEDATA[0].link}  target="_blank" rel="noopener noreferrer">
            <picture>

              {/* <source media="(min-width:1440px)" srcSet="assets/images/banners/banner3.png" />
              <source media="(min-width:1200px)" srcSet="assets/images/banners/banner3.png" />
              <source media="(min-width:992px)" srcSet="assets/images/banners/banner3.png" />
              <source media="(min-width:768px)" srcSet="assets/images/banners/banner3.png" />
              <source media="(min-width:576px)" srcSet="assets/images/banners/banner3.png" />
              <source media="(min-width:425px)" srcSet="assets/images/banners/banner3.png" /> */}
              {/* <img src="assets/images/banners/banner3.png" alt="" className="img-fluid w-100" /> */}
              <img  src={`https://arjoi-assets.s3.ap-south-1.amazonaws.com${HOMEDATA[0].image}`} alt="" className="img-fluid w-100" />
            </picture>
            </a>
            {/* <a href={HOMEDATA[0].link} target="_blank" rel="noopener noreferrer" className="btn banner-button">Explore All Product</a> */}
      </div>
      ):null} 

      {HOMEDATA&&HOMEDATA.length>1?(
           <div className="carousel-item">
             <a href={HOMEDATA[1].link}  target="_blank" rel="noopener noreferrer">

            <picture>

              <img  src={`https://arjoi-assets.s3.ap-south-1.amazonaws.com${HOMEDATA[1].image}`} alt="" className="img-fluid w-100" />
            </picture>
             </a>
            {/* <a href={HOMEDATA[1].link} target="_blank" rel="noopener noreferrer" className="btn banner-button">Explore All Product</a> */}
      </div>
      ):null} 

      {HOMEDATA&&HOMEDATA.length>2?(
           <div className="carousel-item">
               <a href={HOMEDATA[2].link}  target="_blank" rel="noopener noreferrer">

            <picture>

              <img  src={`https://arjoi-assets.s3.ap-south-1.amazonaws.com${HOMEDATA[2].image}`} alt="" className="img-fluid w-100" />
            </picture>
            </a>
            {/* <a href={HOMEDATA[2].link} target="_blank" rel="noopener noreferrer" className="btn banner-button">Explore All Product</a> */}
      </div>
      ):null} 

      {HOMEDATA&&HOMEDATA.length>3?(
           <div className="carousel-item">
               <a href={HOMEDATA[3].link}  target="_blank" rel="noopener noreferrer">

            <picture>

              <img  src={`https://arjoi-assets.s3.ap-south-1.amazonaws.com${HOMEDATA[3].image}`} alt="" className="img-fluid w-100" />
            </picture>
            </a>
            {/* <a href={HOMEDATA[3].link} target="_blank" rel="noopener noreferrer" className="btn banner-button">Explore All Product</a> */}
      </div>
      ):null} 

      {HOMEDATA&&HOMEDATA.length>4?(
           <div className="carousel-item">
               <a href={HOMEDATA[4].link}  target="_blank" rel="noopener noreferrer">

            <picture>

              <img  src={`https://arjoi-assets.s3.ap-south-1.amazonaws.com${HOMEDATA[4].image}`} alt="" className="img-fluid w-100" />
            </picture>
          </a>
            {/* <a href={HOMEDATA[4].link} target="_blank" rel="noopener noreferrer" className="btn banner-button">Explore All Product</a> */}
      </div>
      ):null} 

         


         {/* <div className="carousel-item">
            <picture>
              <source media="(min-width:1440px)" srcSet="assets/images/banners/1440x400.jpg" />
              <source media="(min-width:1200px)" srcSet="assets/images/banners/1200x400.jpg" />
              <source media="(min-width:992px)" srcSet="assets/images/banners/992x350.jpg" />
              <source media="(min-width:768px)" srcSet="assets/images/banners/768x350.jpg" />
              <source media="(min-width:576px)" srcSet="assets/images/banners/576x300.jpg" />
              <source media="(min-width:425px)" srcSet="assets/images/banners/425300.jpg" />
              <img src="assets/images/banners/320x300.jpg" alt="" className="img-fluid w-100" />
            </picture>
            <button className="btn banner-button">Explore All Product</button>
      </div>    */}




          

          {/* <div className="carousel-item">
            <picture>
              <source media="(min-width:1440px)" srcSet="assets/images/banners/banner2.png" />
              <source media="(min-width:1200px)" srcSet="assets/images/banners/banner2.png" />
              <source media="(min-width:992px)" srcSet="assets/images/banners/banner2.png" />
              <source media="(min-width:768px)" srcSet="assets/images/banners/banner2.png" />
              <source media="(min-width:576px)" srcSet="assets/images/banners/banner2.png" />
              <source media="(min-width:425px)" srcSet="assets/images/banners/banner2.png" />
              <img src="assets/images/banners/banner2.png" alt="" className="img-fluid w-100" />
            </picture>
            <button className="btn banner-button">Explore All Product</button>
          </div>  */}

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
