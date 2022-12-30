import React, { useEffect, useState } from "react";
import "../../style/css/custom.css";
import "../../style/css/plugins.css";
import ImageGallery from "react-image-gallery";
//  import ReactImageVideoLightbox from './index.js';
import Zoom from "react-img-zoom";
import { AVAILABLEVARIANTS } from "../../reducers/product";

const Image = ({ product, youtube,thumbnail }) => {
  console.log("product ====== >", product)
  console.log("youtube ====== >", youtube)
  console.log("thumbnail 12121`21212121212121 ====== >", thumbnail[0])
  const [show, setShow] = React.useState(true);
  const [data, setdata] = useState([]);
  console.log("Dd==============================", product);
  
  const _renderVideo = (item) => {
    return (
      <div>
        <div className="video-wrapper">
          <iframe
            width="430"
            height="430"
            title={Math.random(10)}
            src={item.embedUrl}
            frameBorder="0"
            allowFullScreen
          ></iframe>
        </div>
      </div>
    );
  };
  const _renderImage = (item) => {
    return (
      <div>
        <div className="video-wrapper">
          <Zoom                              
            img={item.original}
            width="430"
            height="430"
            zoomScale={1.7}
            // <img
            // alt=""
            //   width='450'
            //   height='500'
            //   title={Math.random(10)}
            //   src={item.original}

            // >
            // </img>
          />
        </div>
      </div>
    );
  };
  useEffect(() => {
    if (product !== undefined) {
      if (product.length === 1) {
        console.log("yoruru", youtube);
        if (youtube !== "" && youtube !== null) {
          setdata([
            {
              original: product[0].url,

              thumbnail: product[0].url,
              renderItem: _renderImage,
            },
            {
              thumbnail:
                // "http://img.youtube.com/vi/" +
                // youtube.split("https://www.youtube.com/embed/")[1] +
                // "/hqdefault.jpg"
                thumbnail[0]?.url?thumbnail[0]?.url:"",
              original:
                "http://img.youtube.com/vi/" +
                youtube.split("https://www.youtube.com/embed/")[1] +
                "/hqdefault.jpg",
              embedUrl: youtube,
              description: "",
              renderItem: _renderVideo,
            },
          ]);
        } else {
          setdata([
            {
              original: product[0].url,

              thumbnail: product[0].url,
              renderItem: _renderImage,
            },
          ]);
        }
      }
      if (product.length === 2) {
        if (youtube !== "" && youtube !== null) {
          setdata([
            {
              original: product[0].url,

              thumbnail: product[0].url,
              renderItem: _renderImage,
            },
            {
              thumbnail:
                // "http://img.youtube.com/vi/" +
                // youtube.split("https://www.youtube.com/embed/")[1] +
                // "/hqdefault.jpg"
                thumbnail[0]?.url?thumbnail[0]?.url:"",
              original:
                "http://img.youtube.com/vi/" +
                youtube.split("https://www.youtube.com/embed/")[1] +
                "/hqdefault.jpg",
              embedUrl: youtube,
              description: "",
              renderItem: _renderVideo,
            },
            {
              original: product[1].url,

              thumbnail: product[1].url,
              renderItem: _renderImage,
            },
          ]);
        } else {
          setdata([
            {
              original: product[0].url,

              thumbnail: product[0].url,
              renderItem: _renderImage,
            },
            {
              original: product[1].url,

              thumbnail: product[1].url,
              renderItem: _renderImage,
            },
          ]);
        }
      }
      if (product.length === 3) {
        if (youtube !== "" && youtube !== null) {
          setdata([
            {
              original: product[0].url,

              thumbnail: product[0].url,
              renderItem: _renderImage,
            },
            {
               thumbnail:
                // "http://img.youtube.com/vi/" +
                // youtube.split("https://www.youtube.com/embed/")[1] +
                // "/hqdefault.jpg",
                //  "https:www.iconpacks.net/icons/2/free-youtube-logo-icon-2431-thumb.png",
                thumbnail[0]?.url?thumbnail[0]?.url:"",
                
              original:
                "http://img.youtube.com/vi/" +
                youtube.split("https://www.youtube.com/embed/")[1] +
                "/hqdefault.jpg",
              embedUrl: youtube,
              
              description: "",
              renderItem: _renderVideo,
            },
            // {
            //   thumbnail:
            //     "http://img.youtube.com/vi/" +
            //     youtube.split("https://www.youtube.com/embed/")[1] +
            //     "/hqdefault.jpg",
            //   original:
            //     "http://img.youtube.com/vi/" +
            //     youtube.split("https://www.youtube.com/embed/")[1] +
            //     "/hqdefault.jpg",
            //   embedUrl: youtube,
            //   description: "",
            //   renderItem: _renderVideo,
            // },
            {
              original: product[1].url,

              thumbnail: product[1].url,
              renderItem: _renderImage,
            },
            {
              original: product[2].url,

              thumbnail: product[2].url,
              renderItem: _renderImage,
            },
          ]);
        } else {
          setdata([
            {
              original: product[0].url,

              thumbnail: product[0].url,
              renderItem: _renderImage,
            },
            {
              original: product[1].url,

              thumbnail: product[1].url,
              renderItem: _renderImage,
            },
            {
              original: product[2].url,

              thumbnail: product[2].url,
              renderItem: _renderImage,
            },
          ]);
        }
      }
      if (product.length === 4) {
        if (youtube !== "" && youtube !== null) {
          setdata([
            {
              original: product[0].url,

              thumbnail: product[0].url,
              renderItem: _renderImage,
            },
            {
              thumbnail:
                // "http://img.youtube.com/vi/" +
                // youtube.split("https://www.youtube.com/embed/")[1] +
                // "/hqdefault.jpg"
                thumbnail[0]?.url?thumbnail[0]?.url:"",
              original:
                "http://img.youtube.com/vi/" +
                youtube.split("https://www.youtube.com/embed/")[1] +
                "/hqdefault.jpg",
              embedUrl: youtube,
              description: "",
              renderItem: _renderVideo,
            },
            {
              original: product[1].url,

              thumbnail: product[1].url,
              renderItem: _renderImage,
            },
            {
              original: product[2].url,

              thumbnail: product[2].url,
              renderItem: _renderImage,
            },
            {
              original: product[3].url,

              thumbnail: product[3].url,
              renderItem: _renderImage,
            },
          ]);
        } else {
          setdata([
            {
              original: product[0].url,

              thumbnail: product[0].url,
              renderItem: _renderImage,
            },
            {
              original: product[1].url,

              thumbnail: product[1].url,
              renderItem: _renderImage,
            },
            {
              original: product[2].url,

              thumbnail: product[2].url,
              renderItem: _renderImage,
            },
            {
              original: product[3].url,

              thumbnail: product[3].url,
              renderItem: _renderImage,
            },
          ]);
        }
      }
      if (product.length === 5) {
        if (youtube !== "" && youtube !== null) {
          setdata([
            {
              original: product[0].url,

              thumbnail: product[0].url,
              renderItem: _renderImage,
            },
            {
              thumbnail:
                // "http://img.youtube.com/vi/" +
                // youtube.split("https://www.youtube.com/embed/")[1] +
                // "/hqdefault.jpg"
                thumbnail[0]?.url?thumbnail[0]?.url:"",
              original:
                "http://img.youtube.com/vi/" +
                youtube.split("https://www.youtube.com/embed/")[1] +
                "/hqdefault.jpg",
              embedUrl: youtube,
              description: "",
              renderItem: _renderVideo,
            },
            {
              original: product[1].url,

              thumbnail: product[1].url,
              renderItem: _renderImage,
            },
            {
              original: product[2].url,

              thumbnail: product[2].url,
              renderItem: _renderImage,
            },
            {
              original: product[3].url,

              thumbnail: product[3].url,
              renderItem: _renderImage,
            },
            {
              original: product[4].url,

              thumbnail: product[4].url,
              renderItem: _renderImage,
            },
          ]);
        } else {
          setdata([
            {
              original: product[0].url,

              thumbnail: product[0].url,
              renderItem: _renderImage,
            },
            {
              original: product[1].url,

              thumbnail: product[1].url,
              renderItem: _renderImage,
            },
            {
              original: product[2].url,

              thumbnail: product[2].url,
              renderItem: _renderImage,
            },
            {
              original: product[3].url,

              thumbnail: product[3].url,
              renderItem: _renderImage,
            },
            {
              original: product[4].url,

              thumbnail: product[4].url,
              renderItem: _renderImage,
            },
          ]);
        }
      }
      if (product.length === 6) {
        if (youtube !== "" && youtube !== null) {
          setdata([
            {
              original: product[0].url,

              thumbnail: product[0].url,
              renderItem: _renderImage,
            },
            {
              thumbnail:
                // "http://img.youtube.com/vi/" +
                // youtube.split("https://www.youtube.com/embed/")[1] +
                // "/hqdefault.jpg"
                thumbnail[0]?.url?thumbnail[0]?.url:"",
              original:
                "http://img.youtube.com/vi/" +
                youtube.split("https://www.youtube.com/embed/")[1] +
                "/hqdefault.jpg",
              embedUrl: youtube,
              description: "",
              renderItem: _renderVideo,
            },
            {
              original: product[1].url,

              thumbnail: product[1].url,
              renderItem: _renderImage,
            },
            {
              original: product[2].url,

              thumbnail: product[2].url,
              renderItem: _renderImage,
            },
            {
              original: product[3].url,

              thumbnail: product[3].url,
              renderItem: _renderImage,
            },
            {
              original: product[4].url,

              thumbnail: product[4].url,
              renderItem: _renderImage,
            },
          ]);
        } else {
          setdata([
            {
              original: product[0].url,

              thumbnail: product[0].url,
              renderItem: _renderImage,
            },
            {
              original: product[1].url,

              thumbnail: product[1].url,
              renderItem: _renderImage,
            },
            {
              original: product[2].url,

              thumbnail: product[2].url,
              renderItem: _renderImage,
            },
            {
              original: product[3].url,

              thumbnail: product[3].url,
              renderItem: _renderImage,
            },
            {
              original: product[4].url,

              thumbnail: product[4].url,
              renderItem: _renderImage,
            },
          ]);
        }
      }


      setShow(true);
    }

    // setShow(true)
  }, [product, youtube]);

  // console.log("Dataaaaaaa==============================", data);

  return (
    <>
      {show === true ? (
        <div className="col-lg-5 mb-3 -top mx-3 mx-sm-0 col-11">
          <div>
            <ImageGallery
              showFullscreenButton={false}
              showNav={true}
              showPlayButton={false}
              disableThumbnailScroll={true}
              autoPlay={false}
              items={data}
            />
          </div>
          
          
             {/* <a class="carousel-control-prev " href="#carouselExampleFade" role="button" data-slide="prev">
         <a href="#" class="previous round">&#8249;</a>
         <span class="sr-only">Previous</span>
          </a> */}
          

          {/* <a class="carousel-control-next" href="#carouselExampleFade" role="button" data-slide="next">
          <a href="#" class="next round">&#8250;</a>
            <span class="sr-only">Next</span>
          </a>   
            */}

        </div>
        
      ) : null}
    </>
    
  );
};

export default Image;
