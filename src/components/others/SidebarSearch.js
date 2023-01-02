import React, { useState, useEffect } from "react";
import "../../style/css/custom.css";
import { useSelector, useDispatch } from "react-redux";
import {
  loadbrand,
  searchproduct,
  searchpricefilter,
  searchcategory,
  sortsearchproductpagination,
  searchsubcategory,
  searchhigherprice,
  searchlowerprice,
} from "../../actions/product";
// eslint-disable-next-line
import Slider from "@material-ui/core/Slider";
import { createMuiTheme } from "@material-ui/core/styles";
// eslint-disable-next-line
import { ThemeProvider } from "@material-ui/styles";
import ShopColor from "./ShopColorSearch";
import { useToasts } from "react-toast-notifications";
import "./sidebar.scss";
import { useHistory } from "react-router-dom";
import { loadSubData } from "../../actions/homepage";

const SidebarSearch = () => {
  const { NAVDATA, SUBCATEGORYDATAS, PAGINATIONSEARCH } = useSelector(
    (state) => state
  );
  // eslint-disable-next-line
  const dispatch = useDispatch();
  // eslint-disable-next-line
  const [value, setValue] = React.useState([0, 10000]);
  const [active, setActive] = useState(null);
  const [activesub, setActivesub] = useState(null);
  const [lowerprice, setLowerPrice] = useState("");
  const { addToast } = useToasts();
  // eslint-disable-next-line
  const history = useHistory();

  const [higherprice, setHigherPrice] = useState("");
  // eslint-disable-next-line
  const handleChange = (event, newValue) => {
    setValue(newValue);
    dispatch(searchpricefilter(newValue[0], newValue[1]));
  };
  useEffect(() => {
    dispatch(loadbrand());
  }, [dispatch]);
  // eslint-disable-next-line
  function valuetext(value) {
    return `${value}°C`;
  }
  // eslint-disable-next-line
  const muiTheme = createMuiTheme({
    overrides: {
      MuiSlider: {
        thumb: {
          color: "#e56c25",
        },
        track: {
          color: "#e56c25",
        },
        rail: {
          color: "#e56c25",
        },
      },
    },
  });

  return (
    <div className="col-xxxl-2 col-xl-2">
      <aside className="collapse sidebar-filter" id="sidebar-filter">
        <div className="sidebar-filter-content">
          <div className="d-flex alig-tems-center justify-content-between sidebar-filter-header">
            <div className="h5">Filter</div>
            <div>
              <button
                className="close text-warning"
                type="button"
                data-toggle="collapse"
                data-target="#sidebar-filter"
                aria-expanded="false"
                aria-controls="sidebar-filter"
              >
                <span className="ti-close" />
              </button>
            </div>
          </div>
          <div className="sidebar-filter-body">
            <div className="pt-3">
              <p className="text-dark font-weight-medium mb-0 py-2 text-uppercase pb-3 mt-2">
                CATEGORY
              </p>
              <div className="customscroll">
                <div className="card overflowscroll">
                  <ul className="list-group list-group-primary list-group-flush">
                    {NAVDATA && NAVDATA.length > 0
                      ? NAVDATA.map((value, index) => {
                          return (
                            <>
                              {active === value.name ? (
                                <li
                                  onClick={() => {
                                    setActive(null);
                                    dispatch(searchcategory(null));
                                    let searchParams = new URLSearchParams(
                                      window.location.search
                                    );

                                    searchParams.set("page", 1);
                                    let newurl =
                                      window.location.protocol +
                                      "//" +
                                      window.location.host +
                                      window.location.pathname +
                                      "?" +
                                      searchParams.toString();
                                    window.history.pushState(
                                      { path: newurl },
                                      "",
                                      newurl
                                    );
                                    if (PAGINATIONSEARCH === 3) {
                                      dispatch(sortsearchproductpagination());
                                    } else dispatch(searchproduct());
                                  }}
                                  style={{
                                    cursor: "pointer",
                                    textTransform: "capitalize",
                                  }}
                                  className="list-group-item active "
                                >
                                  {value.name}
                                </li>
                              ) : (
                                <li
                                  onClick={() => {
                                    setActive(value.name);
                                    dispatch(searchcategory(value.slug));
                                    dispatch(loadSubData());
                                    let searchParams = new URLSearchParams(
                                      window.location.search
                                    );

                                    searchParams.set("page", 1);
                                    let newurl =
                                      window.location.protocol +
                                      "//" +
                                      window.location.host +
                                      window.location.pathname +
                                      "?" +
                                      searchParams.toString();
                                    window.history.pushState(
                                      { path: newurl },
                                      "",
                                      newurl
                                    );
                                    if (PAGINATIONSEARCH === 3) {
                                      dispatch(sortsearchproductpagination());
                                    } else dispatch(searchproduct());
                                  }}
                                  style={{
                                    cursor: "pointer",
                                    textTransform: "capitalize",
                                  }}
                                  className="list-group-item "
                                >
                                  {value.name}
                                </li>
                              )}
                            </>
                          );
                        })
                      : null}
                  </ul>
                </div>
              </div>
            </div>
            {SUBCATEGORYDATAS && SUBCATEGORYDATAS.length > 0 ? (
              <div className="pt-3">
                <p className="text-dark font-weight-medium mb-0 py-2 text-uppercase pb-3 mt-2">
                  SUBCATEGORY
                </p>
                <div className="customscroll">
                  <div className="card overflowscroll">
                    <ul className="list-group list-group-primary list-group-flush">
                      {SUBCATEGORYDATAS && SUBCATEGORYDATAS.length > 0
                        ? SUBCATEGORYDATAS.map((value, index) => {
                            return (
                              <>
                                {activesub === value.name ? (
                                  <li
                                    onClick={() => {
                                      setActivesub(null);
                                      dispatch(searchsubcategory(null));
                                      let searchParams = new URLSearchParams(
                                        window.location.search
                                      );

                                      searchParams.set("page", 1);
                                      let newurl =
                                        window.location.protocol +
                                        "//" +
                                        window.location.host +
                                        window.location.pathname +
                                        "?" +
                                        searchParams.toString();
                                      window.history.pushState(
                                        { path: newurl },
                                        "",
                                        newurl
                                      );
                                      if (PAGINATIONSEARCH === 3) {
                                        dispatch(sortsearchproductpagination());
                                      } else dispatch(searchproduct());
                                    }}
                                    style={{
                                      cursor: "pointer",
                                      textTransform: "capitalize",
                                    }}
                                    className="list-group-item active "
                                  >
                                    {value.name}
                                  </li>
                                ) : (
                                  <li
                                    onClick={() => {
                                      setActivesub(value.name);
                                      dispatch(searchsubcategory(value.slug));
                                      let searchParams = new URLSearchParams(
                                        window.location.search
                                      );

                                      searchParams.set("page", 1);
                                      let newurl =
                                        window.location.protocol +
                                        "//" +
                                        window.location.host +
                                        window.location.pathname +
                                        "?" +
                                        searchParams.toString();
                                      window.history.pushState(
                                        { path: newurl },
                                        "",
                                        newurl
                                      );
                                      if (PAGINATIONSEARCH === 3) {
                                        dispatch(sortsearchproductpagination());
                                      } else dispatch(searchproduct());
                                    }}
                                    style={{
                                      cursor: "pointer",
                                      textTransform: "capitalize",
                                    }}
                                    className="list-group-item "
                                  >
                                    {value.name}
                                  </li>
                                )}
                              </>
                            );
                          })
                        : null}
                    </ul>
                  </div>
                </div>
              </div>
            ) : null}

            <div className="sidebar-widget mt-4">
              <p className="text-dark font-weight-medium mb-0 py-2 text-uppercase">
                Price range
              </p>

              <div
                style={{ width: "100%", position: "relative", margin: "0" }}
                className="row mt-10 pt-4"
              >
                {/* <h5 style={{ display: 'block', width: '100%', marginBottom: '14px', fontSize: '16px', fontWeight: '500', color: '#333', marginTop: "20px" }}>Price Filter</h5> */}
                <div
                  className="col-md-3"
                  style={{ padding: "0", marginRight: "10px" }}
                >
                  <input
                    type="number"
                    className="price_filter"
                    placeholder="Min"
                    min="1"
                    max="10000"
                    value={lowerprice}
                    onChange={(e) => setLowerPrice(e.target.value)}
                    // onBlur={() =>
                    //   dispatch(
                    //     pricefilter(
                    //       lowerprice===""?0:lowerprice,
                    //      higherprice===""?1000000000:higherprice
                    //     )
                    //   )
                    // }
                    required
                  />
                </div>
                <div
                  className="col-md-3"
                  style={{ padding: "0", marginRight: "10px" }}
                >
                  <input
                    type="number"
                    className="price_filter"
                    placeholder="Max"
                    min="1"
                    max="10000"
                    value={higherprice}
                    onChange={(e) => {
                      if (e.target.value === "" || lowerprice === "") {
                        addToast("Please Enter Price Range", {
                          appearance: "warning",
                          autoDismiss: true,
                        });
                        return 0;
                      }

                      setHigherPrice(e.target.value);
                      if (parseInt(e.target.value) <= parseInt(lowerprice)) {
                        addToast("Please Enter Valid Price Range", {
                          appearance: "warning",
                          autoDismiss: true,
                        });
                        return 0;
                      }
                      dispatch(
                        searchhigherprice(
                          e.target.value === "" ? 1000000000 : e.target.value
                        )
                      );
                      dispatch(
                        searchlowerprice(lowerprice === "" ? 0 : lowerprice)
                      );
                      let searchParams = new URLSearchParams(
                        window.location.search
                      );

                      searchParams.set("page", 1);
                      let newurl =
                        window.location.protocol +
                        "//" +
                        window.location.host +
                        window.location.pathname +
                        "?" +
                        searchParams.toString();
                      window.history.pushState({ path: newurl }, "", newurl);
                      if (PAGINATIONSEARCH === 3) {
                        dispatch(sortsearchproductpagination());
                      } else dispatch(searchproduct());
                      // dispatch(
                      //   searchpricefilter(
                      //     lowerprice===""?0:lowerprice,
                      //    higherprice===""?1000000000:higherprice
                      //   )
                      // )
                    }}
                    // onBlur={() =>
                    //   dispatch(
                    //     searchpricefilter(
                    //       lowerprice===""?0:lowerprice,
                    //      higherprice===""?1000000000:higherprice
                    //     )
                    //   )
                    // }
                    onKeyPress={(event) => {
                      if (event.key === "Enter") {
                        if (higherprice === "" || lowerprice === "") {
                          addToast("Please Enter Price Range", {
                            appearance: "warning",
                            autoDismiss: true,
                          });
                          return 0;
                        }
                        if (parseInt(higherprice) <= parseInt(lowerprice)) {
                          addToast("Please Enter Valid Price Range", {
                            appearance: "warning",
                            autoDismiss: true,
                          });
                          return 0;
                        }
                        dispatch(
                          searchhigherprice(
                            higherprice === "" ? 1000000000 : higherprice
                          )
                        );
                        dispatch(
                          searchlowerprice(lowerprice === "" ? 0 : lowerprice)
                        );
                        let searchParams = new URLSearchParams(
                          window.location.search
                        );

                        searchParams.set("page", 1);
                        let newurl =
                          window.location.protocol +
                          "//" +
                          window.location.host +
                          window.location.pathname +
                          "?" +
                          searchParams.toString();
                        window.history.pushState({ path: newurl }, "", newurl);
                        if (PAGINATIONSEARCH === 3) {
                          dispatch(sortsearchproductpagination());
                        } else dispatch(searchproduct());
                        // dispatch(
                        //   searchpricefilter(
                        //     lowerprice===""?0:lowerprice,
                        //    higherprice===""?1000000000:higherprice
                        //   )
                        // )
                      }
                    }}
                    required
                  />
                </div>
                <div style={{ marginLeft: "18px" }} className="col-md-2">
                  <img
                    onClick={() => {
                      if (higherprice === "" || lowerprice === "") {
                        addToast("Please Enter Price Range", {
                          appearance: "warning",
                          autoDismiss: true,
                        });
                        return 0;
                      }
                      setLowerPrice("");
                      setHigherPrice("");
                      dispatch(searchhigherprice(1000000000));
                      dispatch(searchlowerprice(0));
                      let searchParams = new URLSearchParams(
                        window.location.search
                      );

                      searchParams.set("page", 1);
                      let newurl =
                        window.location.protocol +
                        "//" +
                        window.location.host +
                        window.location.pathname +
                        "?" +
                        searchParams.toString();
                      window.history.pushState({ path: newurl }, "", newurl);
                      if (PAGINATIONSEARCH === 3) {
                        dispatch(sortsearchproductpagination());
                      } else dispatch(searchproduct());
                    }}
                    src={"/assets/images/price.png"}
                    alt="rohan"
                  ></img>
                </div>
              </div>
            </div>
            {/* <div className="pt-1">
<button  style={{width:window.innerWidth<1442?"48%":"45%",borderRadius:"6px",marginLeft:window.innerWidth<1442?"-0px":"-1px", marginRight:'5px',backgroundColor:"#ffffff","borderColor": "#e56c25",color: "#e56c25"}} onClick={()=>{
              if(higherprice===''||lowerprice==='')
              {
                addToast('Please Enter Price Range', {
                  appearance: 'warning',
                  autoDismiss: true,
                });
                return 0
              }
              dispatch(searchhigherprice( higherprice===""?1000000000:higherprice))
              dispatch(searchlowerprice(lowerprice===""?0:lowerprice))
              if(PAGINATIONSEARCH===3)
              {
                dispatch(sortsearchproductpagination())
              }
              else
              dispatch(searchproduct())
          }}>Apply</button>
          <button   style={{width:window.innerWidth<1442?"48%":"45%",borderRadius:"6px",backgroundColor:"#ffffff","borderColor": "#e56c25",color: "#e56c25"}} onClick={()=>{
              if(higherprice===''||lowerprice==='')
              {
                addToast('Please Enter Price Range', {
                  appearance: 'warning',
                  autoDismiss: true,
                });
                return 0
              }
              setLowerPrice("")
              setHigherPrice("")
              dispatch(searchhigherprice( 1000000000))
              dispatch(searchlowerprice(0))
              if(PAGINATIONSEARCH===3)
              {
                dispatch(sortsearchproductpagination())
              }
              else
              dispatch(searchproduct())
          }}>Clear</button>
</div> */}
            {/* <div className="pt-4">
              <p className="text-dark font-weight-medium mb-0 py-2 text-uppercase">Price range</p>
              <ThemeProvider theme={muiTheme}>
          <Slider
            value={value}
            onChange={handleChange}
            aria-labelledby='range-slider'
            // style={{ width: 120, marginRight: 20, marginLeft: 7 }}
            className='sliderWrapper'
            getAriaValueText={valuetext}
            step={1}
            min={0}
            max={10000}
          />
        </ThemeProvider>
        <div className='row mr-10'>
          <div className='col col-sm-6 col-md-6 col-lg-6  filter-input-price'>
            <input
              type='number'
              className='price_filter_data'
              placeholder='Min'
              style={{width:'5em'}}
              disabled
              min='1'
              max='10,000'
              value={`${value[0]}`}
            
              required
            />
          </div>
          <div className='col col-sm-6 col-md-6 col-lg-6  '>
            <input
              type='number'
              style={{width:'5em'}}
              className='price_filter p-0'
              placeholder='Max'
              min='1'
              disabled
              max='10,000'
              value={`${value[1]}`}
           
              required
            />
          </div>
          </div>
            
            </div> */}
            <div className="pt-4 mt-3">
              <ShopColor
                colors={[
                  {
                    value: {
                      minAge: 0,
                      maxAge: 1,
                    },
                    label: "Upto 1 Years",
                  },
                  {
                    value: {
                      minAge: 0,
                      maxAge: 2,
                    },
                    label: "Upto 2 Years",
                  },
                  {
                    value: {
                      minAge: 3,
                      maxAge: 4,
                    },
                    label: "3-4 Years",
                  },
                  {
                    value: {
                      minAge: 5,
                      maxAge: 7,
                    },
                    label: "5-7 Years",
                  },
                  {
                    value: {
                      minAge: 8,
                      maxAge: 11,
                    },
                    label: "8-11 Years",
                  },

                  {
                    value: {
                      minAge: 12,
                      maxAge: 100,
                    },
                    label: "12 years above",
                  },
                ]}
              />
            </div>
          </div>
        </div>
      </aside>
    </div>
  );
};

export default SidebarSearch;
