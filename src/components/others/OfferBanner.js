import React, { useState } from "react";
import "../../style/css/custom.css";
import { useSelector } from "react-redux";

const OfferBanner = () => {
  const { HOMEDATA } = useSelector((state) => state);
  const [offerBanner, setOfferBanner] = useState("");

  React.useEffect(() => {
    if (HOMEDATA && HOMEDATA.length > 0) {
      const banner = HOMEDATA.filter((list) => list?.positions === "middle");
      if (banner && banner.length > 0) {
        setOfferBanner(banner[0].image);
      }
      console.log("banner", banner);
    }
  }, [HOMEDATA]);

  return (
    <div className="section">
      <picture>
        <source media="(min-width: 650px)" srcSet={offerBanner} />
        <source media="(min-width: 465px)" srcSet={offerBanner} />
        <img src={offerBanner} alt="" className="img-fluid w-100" />
      </picture>
    </div>
  );
};

export default OfferBanner;
