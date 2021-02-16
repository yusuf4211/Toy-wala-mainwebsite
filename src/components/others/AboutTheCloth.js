import React,{useState, useEffect} from 'react';
import '../../style/css/custom.css';
import axios from './../../Api/axios-auth'

const AboutTheCloth = () => {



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
          <li data-target="#carouselExampleFade" data-slide-to="0" class="active"></li>
          <li data-target="#carouselExampleFade" data-slide-to="1"></li>
          <li data-target="#carouselExampleFade" data-slide-to="2"></li>
        </ol>
        <div className="carousel-inner">


{/* {bannerList.map((banner, index)=>{
  return( */}
    <div className="carousel-item active">
            <picture>
              <source media="(min-width:1440px)" srcSet="assets/images/banners/banner3.png" />
              <source media="(min-width:1200px)" srcSet="assets/images/banners/banner3.png" />
              <source media="(min-width:992px)" srcSet="assets/images/banners/banner3.png" />
              <source media="(min-width:768px)" srcSet="assets/images/banners/banner3.png" />
              <source media="(min-width:576px)" srcSet="assets/images/banners/banner3.png" />
              <source media="(min-width:425px)" srcSet="assets/images/banners/banner3.png" />
              <img src="assets/images/banners/banner3.png" alt="" className="img-fluid w-100" />
            </picture>
          </div>
  {/* )
})} */}

         <div className="carousel-item active">
            <picture>
              <source media="(min-width:1440px)" srcSet="assets/images/banners/1440x400.jpg" />
              <source media="(min-width:1200px)" srcSet="assets/images/banners/1200x400.jpg" />
              <source media="(min-width:992px)" srcSet="assets/images/banners/992x350.jpg" />
              <source media="(min-width:768px)" srcSet="assets/images/banners/768x350.jpg" />
              <source media="(min-width:576px)" srcSet="assets/images/banners/576x300.jpg" />
              <source media="(min-width:425px)" srcSet="assets/images/banners/425300.jpg" />
              <img src="assets/images/banners/320x300.jpg" alt="" className="img-fluid w-100" />
            </picture>
      </div>   




          

          <div className="carousel-item">
            <picture>
              <source media="(min-width:1440px)" srcSet="assets/images/banners/banner2.png" />
              <source media="(min-width:1200px)" srcSet="assets/images/banners/banner2.png" />
              <source media="(min-width:992px)" srcSet="assets/images/banners/banner2.png" />
              <source media="(min-width:768px)" srcSet="assets/images/banners/banner2.png" />
              <source media="(min-width:576px)" srcSet="assets/images/banners/banner2.png" />
              <source media="(min-width:425px)" srcSet="assets/images/banners/banner2.png" />
              <img src="assets/images/banners/banner2.png" alt="" className="img-fluid w-100" />
            </picture>
          </div> 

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
