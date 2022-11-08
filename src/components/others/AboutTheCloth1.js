import React from "react";
import "../../style/css/plugins.css";

import "../../style/css/custom.css";
import { useSelector } from "react-redux";

const AboutTheCloth = () => {
  const { HOMEDATA } = useSelector((state) => state);

  return (
    <section
      style={{ display: HOMEDATA.length > 0 ? "" : "none" }}
      className="banner"
    >
      <div
        id="carouselExampleFade"
        className="carousel slide"
        data-ride="carousel"
      >
        <ol className="carousel-indicators">
          {HOMEDATA && HOMEDATA.length > 0 ? (
            <li
              data-target="#carouselExampleFade"
              data-slide-to={0}
              className="active"
            />
          ) : null}

          {HOMEDATA && HOMEDATA.length > 1 ? (
            <li data-target="#carouselExampleFade" data-slide-to={1} />
          ) : null}
          {HOMEDATA && HOMEDATA.length > 2 ? (
            <li data-target="#carouselExampleFade" data-slide-to={2} />
          ) : null}
          {HOMEDATA && HOMEDATA.length > 3 ? (
            <li data-target="#carouselExampleFade" data-slide-to={3} />
          ) : null}
          {HOMEDATA && HOMEDATA.length > 4 ? (
            <li
              data-target="#carouselExampleFade"
              data-slide-to={4}
          
            />
          ) : null}

          {HOMEDATA && HOMEDATA.length > 5 ? (
            <li data-target="#carouselExampleFade" data-slide-to={5} />
          ) : null}
          {HOMEDATA && HOMEDATA.length > 6 ? (
            <li data-target="#carouselExampleFade" data-slide-to={6} />
          ) : null}
          {HOMEDATA && HOMEDATA.length > 7 ? (
            <li data-target="#carouselExampleFade" data-slide-to={7} />
          ) : null}
          {HOMEDATA && HOMEDATA.length > 8 ? (
            <li data-target="#carouselExampleFade" data-slide-to={8} />
          ) : null}
          {HOMEDATA && HOMEDATA.length > 9 ? (
            <li data-target="#carouselExampleFade" data-slide-to={9} />
          ) : null}
        </ol>
        <div className="carousel-inner">
          {HOMEDATA && HOMEDATA.length > 0 ? (
            <div className="carousel-item active">
              <a
                href={HOMEDATA[0].link}
                target="_blank"
                rel="noopener noreferrer"
              >
                <img
                  src={`${HOMEDATA[0].image}`}
                  // src="assets/images/home-organic-products.png"
                  alt=""
                  className="img-fluid w-100"
                />
              </a>
            </div>
          ) : null}
          {HOMEDATA && HOMEDATA.length > 1 ? (
            <div className="carousel-item">
              <a
                href={HOMEDATA[1].link}
                target="_blank"
                rel="noopener noreferrer"
              >
                <img
                  src={`${HOMEDATA[1].image}`}
                  alt=""
                  className="img-fluid w-100"
                />
              </a>
            </div>
          ) : null}
          {HOMEDATA && HOMEDATA.length > 2 ? (
            <div className="carousel-item">
              <a
                href={HOMEDATA[2].link}
                target="_blank"
                rel="noopener noreferrer"
              >
                <img
                  src={`${HOMEDATA[2].image}`}
                  alt=""
                  className="img-fluid w-100"
                />
              </a>
            </div>
          ) : null}
          {HOMEDATA && HOMEDATA.length > 3 ? (
            <div className="carousel-item">
              <a
                href={HOMEDATA[3].link}
                target="_blank"
                rel="noopener noreferrer"
              >
                <img
                  src={`${HOMEDATA[3].image}`}
                  alt=""
                  className="img-fluid w-100"
                />
              </a>
            </div>
          ) : null}
          {HOMEDATA && HOMEDATA.length > 4 ? (
            <div className="carousel-item ">
              <a
                href={HOMEDATA[4].link}
                target="_blank"
                rel="noopener noreferrer"
              >
                <img
                  src={`${HOMEDATA[4].image}`}
                  // src="assets/images/home-organic-products.png"
                  alt=""
                  className="img-fluid w-100"
                />
              </a>
            </div>
          ) : null}
          {HOMEDATA && HOMEDATA.length > 5 ? (
            <div className="carousel-item">
              <a
                href={HOMEDATA[5].link}
                target="_blank"
                rel="noopener noreferrer"
              >
                <img
                  src={`${HOMEDATA[5].image}`}
                  alt=""
                  className="img-fluid w-100"
                />
              </a>
            </div>
          ) : null}
          {HOMEDATA && HOMEDATA.length > 6 ? (
            <div className="carousel-item">
              <a
                href={HOMEDATA[6].link}
                target="_blank"
                rel="noopener noreferrer"
              >
                <img
                  src={`${HOMEDATA[6].image}`}
                  alt=""
                  className="img-fluid w-100"
                />
              </a>
            </div>
          ) : null}
          {HOMEDATA && HOMEDATA.length > 7 ? (
            <div className="carousel-item">
              <a
                href={HOMEDATA[7].link}
                target="_blank"
                rel="noopener noreferrer"
              >
                <img
                  src={`${HOMEDATA[7].image}`}
                  alt=""
                  className="img-fluid w-100"
                />
              </a>
            </div>
          ) : null}
          {HOMEDATA && HOMEDATA.length > 8 ? (
            <div className="carousel-item">
              <a
                href={HOMEDATA[8].link}
                target="_blank"
                rel="noopener noreferrer"
              >
                <img
                  src={`${HOMEDATA[8].image}`}
                  alt=""
                  className="img-fluid w-100"
                />
              </a>
            </div>
          ) : null}
          {HOMEDATA && HOMEDATA.length > 9 ? (
            <div className="carousel-item">
              <a
                href={HOMEDATA[9].link}
                target="_blank"
                rel="noopener noreferrer"
              >
                <img
                  src={`${HOMEDATA[9].image}`}
                  alt=""
                  className="img-fluid w-100"
                />
              </a>
            </div>
          ) : null}
        </div>
        {/* <a class="carousel-control-prev" href="#carouselExampleFade" role="button" data-slide="prev">
            <span class="carousel-control-prev-icon" aria-hidden="true"></span>
            <span class="sr-only">Previous</span>
          </a>
          <a class="carousel-control-next" href="#carouselExampleFade" role="button" data-slide="next">
            <span class="carousel-control-next-icon" aria-hidden="true"></span>
            <span class="sr-only">Next</span>
          </a> */}
      </div>
    </section>
  );
};

export default AboutTheCloth;
