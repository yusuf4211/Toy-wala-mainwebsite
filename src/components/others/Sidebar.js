import React, { useState, useEffect } from 'react';
import '../../style/css/custom.css';
import { createMuiTheme } from '@material-ui/core/styles';
// eslint-disable-next-line
import { ThemeProvider } from '@material-ui/styles';
// eslint-disable-next-line
import Slider from '@material-ui/core/Slider';
import { useSelector, useDispatch } from "react-redux";
import { subcategoryslug, categoryslug } from '../../actions/homepage'
import { loadProductbycategory, loadSubcategorybycategory, pricefilter, sortpagination, higherprice, lowerprice } from '../../actions/product'
import ShopColor from './ShopColor'
import { useHistory } from 'react-router-dom';
import { useToasts } from 'react-toast-notifications';
import './sidebar.scss'
const Sidebar = () => {
  const history = useHistory();
  const { addToast } = useToasts();

  const {
    SUBCATEGORY, CATSLUG, authenticated, PAGINATION
  } = useSelector((state) => state);

  const [active, setActive] = useState(null)


  const [lowerprices, setLowerPrice] = useState("");

  const [higherprices, setHigherPrice] = useState("");
  const dispatch = useDispatch()
  // eslint-disable-next-line
  const [value, setValue] = React.useState([0, 10000]);


  const onlyNumberAllow1 = (e) => {
    const re = /[0-9]+/g;
    if (!re.test(e.key)) {
      e.preventDefault();
    }
  };


  // eslint-disable-next-line
  const muiTheme = createMuiTheme({
    overrides: {
      MuiSlider: {
        thumb: {
          color: '#e56c25',
        },
        track: {
          color: '#e56c25',
        },
        rail: {
          color: '#e56c25',
        },
      },
    },
  });

 

  // eslint-disable-next-line
  const handleChange = (event, newValue) => {
    setValue(newValue);
    dispatch(
      pricefilter(
        newValue[0],
        newValue[1]
      )
    );
  };
  // eslint-disable-next-line
  function valuetext(value) {
    return `${value}°C`;
  }

  // const [active5, setActive5]=useState(true);

  useEffect(() => {
    console.log("here", (window.location.href.split("/"))[4], (window.location.href.split("/"))[5])

    if ((window.location.href.split("/")).length === 5) {
      console.log("here", (window.location.href.split("/"))[4], (window.location.href.split("/"))[5])

      dispatch(categoryslug((window.location.href.split("/"))[4].split("?")[0]))
      dispatch(subcategoryslug(null))
      setActive(null)

      dispatch(loadSubcategorybycategory())
      if (PAGINATION === 3) {
        dispatch(sortpagination())
      }
      else
        dispatch(loadProductbycategory())

    }
    if ((window.location.href.split("/")).length === 6) {
      dispatch(categoryslug((window.location.href.split("/"))[4]))
      dispatch(loadSubcategorybycategory())
      dispatch(subcategoryslug((window.location.href.split("/"))[5].split("?")[0]))
      setActive((window.location.href.split("/"))[5].split("?")[0])
      if (PAGINATION === 3) {
        dispatch(sortpagination())
      }
      else
        dispatch(loadProductbycategory())

    }
    const higher = new URLSearchParams(window.location.search).get('higherprice');

    const lower = new URLSearchParams(window.location.search).get('lowerprice');

    setHigherPrice(higher)
    setLowerPrice(lower)
    //eslint-disable-next-line
  }, [dispatch, CATSLUG]);

  return (
    <div className="col-xxxl-2 col-xl-2 pl-md-0">
      <aside className="collapse sidebar-filter" id="sidebar-filter">
        <div className="sidebar-filter-content">
          <div className="d-flex alig-tems-center justify-content-between sidebar-filter-header">
            <div className="h5">
              Filter
            </div>
            <div>
              <button className="close text-warning" type="button" data-toggle="collapse" data-target="#sidebar-filter" aria-expanded="false" aria-controls="sidebar-filter">
                <span className="ti-close" />
              </button>
            </div>
          </div>
          <div className="sidebar-filter-body">

            <div className="pt-3">
              <p className="text-dark font-weight-medium mb-0 py-2 text-uppercase pb-3 mt-2">{CATSLUG !== null ? (CATSLUG.replaceAll("-", " ").replace(/\d/g, '')) : null}</p>
              <div className="customscroll">
                <div className="card overflowscroll">

                  <ul className="list-group list-group-primary list-group-flush">
                    {SUBCATEGORY && SUBCATEGORY.length > 0
                      ? SUBCATEGORY.map((value, index) => {
                        return (
                          <>
                            {active === value.slug ? (<li onClick={() => {
                              setActive(null)
                              dispatch(subcategoryslug(null))
                              let searchParams = new URLSearchParams(window.location.search);
                              searchParams.set('page', 1);
                              if (authenticated === true)
                                window.history.pushState({}, null, "/toyvala-shop/" + CATSLUG + "?" + searchParams);
                              else
                                window.history.pushState({}, null, "/shop/" + CATSLUG + "?" + searchParams);

                              // let currentUrlParams = new URLSearchParams(window.location.search);
                              // currentUrlParams.set('page', 1);
                              // history.push(window.location.pathname + "?" + currentUrlParams.toString());
                              if (PAGINATION === 3) {
                                dispatch(sortpagination())
                              }
                              else
                                dispatch(loadProductbycategory())

                            }} style={{ cursor: "pointer", textTransform: "capitalize" }} className="list-group-item active ">{value.name}</li>) : (<li onClick={() => {
                              setActive(value.slug)
                              dispatch(subcategoryslug(value.slug))
                              let searchParams = new URLSearchParams(window.location.search);
                              searchParams.set('page', 1);
                              if (authenticated === true)
                                window.history.pushState({}, null, "/toyvala-shop/" + CATSLUG + "/" + value.slug + "?" + searchParams);
                              else
                                window.history.pushState({}, null, "/shop/" + CATSLUG + "/" + value.slug + "?" + searchParams);

                              // let currentUrlParams = new URLSearchParams(window.location.search);
                              // currentUrlParams.set('page', 1);
                              // history.push(window.location.pathname + "?" + currentUrlParams.toString());

                              if (PAGINATION === 3) {
                                dispatch(sortpagination())
                              }
                              else
                                dispatch(loadProductbycategory())
                            }} style={{ cursor: "pointer", textTransform: "capitalize" }} className="list-group-item ">{value.name}</li>)}

                          </>
                        );
                      })
                      : null}

                  </ul>
                </div>
              </div>
            </div>








            <div className='sidebar-widget mt-4'>
              <p className="text-dark font-weight-medium mb-0 py-2 text-uppercase mb-2">Price range</p>

              <div style={{ width: '100%', position: 'relative', margin: '0' }} className='row mt-10 price_range '>
                <div className='col-md-4' style={{ padding: '0' }}>
                  <input

                    type='number'
                    className='price_filter px-2 py-1'
                    placeholder='Min'
                    onKeyPress={(e) => onlyNumberAllow1(e)}
                    min='1'
                    max='10000'
                    value={lowerprices}
                    onChange={(e) => setLowerPrice(e.target.value)}
                    // onBlur={() =>
                    //   dispatch(
                    //     sortbasedonprice(
                    //       dataReducer.catandsubcat.categoryid,
                    //       dataReducer.catandsubcat.subcategoryid,

                    //       lowerprice===''?0 : lowerprice,
                    //       higherprice===''?1000000:higherprice,
                    //       addToast,
                    //       1
                    //     )
                    //   )
                    // }
                    required
                  />
                </div>
                <div className='col-md-4' style={{ padding: '0' }}>
                  <input
                    type='number'
              
                    className='price_filter px-2 py-1 max'
                    placeholder='Max'
                    min='1'
                    max='10000'
                    value={higherprices}

                    onChange={(e) => {
                      setHigherPrice(e.target.value)

                      if (e.target.value === '' || lowerprices === "" || lowerprices === null) {
                        addToast('Please Enter Price Range', {
                          appearance: 'warning',
                          autoDismiss: true,
                        });
                        return 0
                      }

                      console.log("rjha", e.target.value, lowerprices)
                      if (parseInt(e.target.value) <= parseInt(lowerprices)) {
                        // addToast('Please Enter Valid Price Range', {
                        //   appearance: 'warning',
                        //   autoDismiss: true,
                        // });
                        return 0
                      }
                      dispatch(higherprice(e.target.value))
                      dispatch(lowerprice(lowerprices === "" ? 0 : lowerprices))
                      let searchParams = new URLSearchParams(window.location.search);
                      searchParams.set('lowerprice', lowerprices === "" ? 0 : lowerprices);
                      searchParams.set('higherprice', e.target.value);
                      searchParams.set('page', 1)
                      let newurl = window.location.protocol + "//" + window.location.host + window.location.pathname + '?' + searchParams.toString();
                      window.history.pushState({ path: newurl }, '', newurl);

                      // let currentUrlParams = new URLSearchParams(window.location.search);
                      // currentUrlParams.set('page', 1);
                      // history.push(window.location.pathname + "?" + currentUrlParams.toString());
                      if (PAGINATION === 3) {
                        dispatch(sortpagination())
                      }
                      else
                        dispatch(loadProductbycategory())

                    }}
                    // onBlur={() =>
                    //   dispatch(
                    //     sortbasedonprice(
                    //       dataReducer.catandsubcat.categoryid,
                    //       dataReducer.catandsubcat.subcategoryid,
                    //       lowerprice===''?0 : lowerprice,
                    //       higherprice===''?1000000:higherprice,
                    //       addToast,
                    //       1
                    //     )
                    //   )
                  
                    // }
                    onKeyPress={event => {
                      onlyNumberAllow1(event)
                      if (event.key === 'Enter') {
                        if (higherprices === '' || lowerprices === '' || lowerprices === null || higherprices === null) {
                          addToast('Please Enter Price Range', {
                            appearance: 'warning',
                            autoDismiss: true,
                          });
                          return 0
                        }
                        if (parseInt(higherprices) <= parseInt(lowerprices)) {
                          addToast('Please Enter Valid Price Range', {
                            appearance: 'warning',
                            autoDismiss: true,
                          });
                          return 0
                        }
                        dispatch(higherprice(higherprices === "" ? 1000000000 : higherprices))
                        dispatch(lowerprice(lowerprices === "" ? 0 : lowerprices))
                        let searchParams = new URLSearchParams(window.location.search);
                        searchParams.set('lowerprice', lowerprices === "" ? 0 : lowerprices);
                        searchParams.set('higherprice', higherprices === "" ? 1000000000 : higherprices);
                        searchParams.set('page', 1)
                        let newurl = window.location.protocol + "//" + window.location.host + window.location.pathname + '?' + searchParams.toString();
                        window.history.pushState({ path: newurl }, '', newurl);
                        // window.history.pushState({path:newurl},'',newurl);

                        // let currentUrlParams = new URLSearchParams(window.location.search);
                        //                 currentUrlParams.set('page', 1);
                        //                 history.push(window.location.pathname + "?" + currentUrlParams.toString());
                        if (PAGINATION === 3) {
                          dispatch(sortpagination())
                        }
                        else
                          dispatch(loadProductbycategory())

                      }
                    }}
                    required
                  />
                </div>
                <div style={{ marginLeft: "12px" }} className="col-md-2 align-self-center">
                  <img onClick={() => {
                    setHigherPrice("")
                    setLowerPrice("")
                    dispatch(higherprice(1000000000))
                    dispatch(lowerprice(0))
                    const queryParams = new URLSearchParams(window.location.search)
                    queryParams.set("page", 1)
                    if (queryParams.has('higherprice')) {
                      // setError('There was a problem.')
                      queryParams.delete('higherprice')
                      queryParams.delete('lowerprice')

                      history.replace({
                        search: queryParams.toString(),
                      })
                    }

                    // let currentUrlParams = new URLSearchParams(window.location.search);
                    // currentUrlParams.set('page', 1);
                    // history.push(window.location.pathname + "?" + currentUrlParams.toString());
                    if (PAGINATION === 3) {
                      dispatch(sortpagination())
                    }
                    else
                      dispatch(loadProductbycategory())
                  }} src={"/assets/images/price.png"} alt="rohan" className='cancel_price cancel'>


                  </img>
                </div>
              </div>

            </div>
            {/* <div style={{ width: '100%', position: 'relative', marginLeft: '15px' }} className='row mt-10 pt-4'>
            <p className="text-dark font-weight-medium mb-0 py-2 text-uppercase">Price range</p>
          <div className="row mb-1">
          <div className='col-md-5' style={{ padding: '0', marginRight: '10px' }}>
            <input
              type='number'
              className='price_filter'
              placeholder='Min'
              min='1'
              max='10000'
              value={lowerprices}
              onChange={(e) => setLowerPrice(e.target.value)}
             
              required
            />
          </div>
          <div className='col-md-5' style={{ padding: '0'
          , marginRight: '10px' 
          }}>
            <input
              type='number'
              className='price_filter'
              placeholder='Max'
              min='1'
              max='10000'
              value={higherprices}
              onChange={(e) => setHigherPrice(e.target.value)}
            
              onKeyPress={event => {
                if (event.key === 'Enter') {
                  if(higherprices===''||lowerprices==='')
                  {
                    addToast('Please Enter Price Range', {
                      appearance: 'warning',
                      autoDismiss: true,
                    });
                    return 0
                  }
                  let searchParams = new URLSearchParams(window.location.search);
                  searchParams.set('lowerprice', lowerprices===""?0:lowerprices);
                  searchParams.set('higherprice', higherprices===""?1000000000:higherprices);

                          let newurl = window.location.protocol + "//" + window.location.host + window.location.pathname + '?' + searchParams.toString();
                          window.history.pushState({path: newurl}, '', newurl);
              window.history.pushState({path:newurl},'',newurl);
                  dispatch(higherprice(higherprices===""?1000000000:higherprices))
                  dispatch(lowerprice(  lowerprices===""?0:lowerprices))
                 
                  if(PAGINATION===3)
                  {
                    dispatch(sortpagination())
                  }   
                  else                              
                  dispatch(loadProductbycategory())  
                 
                  
                }
              }}
              required
            />
          </div>
          </div>
          

        </div> */}
            {/* <div>
<button style={{width:window.innerWidth<1442?"50%":"45%",marginLeft:window.innerWidth<1442?"1px":"0px",borderRadius:"6px", marginRight:window.innerWidth<1442?'5px':'5px',backgroundColor:"#ffffff","borderColor": "#e56c25",color: "#e56c25"}} onClick={()=>{
            if(higherprices===''||lowerprices==='')
            {
              addToast('Please Enter Price Range', {
                appearance: 'warning',
                autoDismiss: true,
              });
              return 0
            }
            let searchParams = new URLSearchParams(window.location.search);
            searchParams.set('lowerprice', lowerprices===""?0:lowerprices);
            searchParams.set('higherprice', higherprices===""?1000000000:higherprices);

                    let newurl = window.location.protocol + "//" + window.location.host + window.location.pathname + '?' + searchParams.toString();
                    window.history.pushState({path: newurl}, '', newurl);
            dispatch(higherprice(higherprices===""?1000000000:higherprices))
            dispatch(lowerprice(  lowerprices===""?0:lowerprices))
            if(PAGINATION===3)
            {
              dispatch(sortpagination())
            }   
            else                              
            dispatch(loadProductbycategory())  
          }}>Apply</button>
          <button  style={{width:window.innerWidth<1442?"50%":"45%",backgroundColor:"#ffffff","borderColor": "#e56c25",borderRadius:"6px",color: "#e56c25"}} onClick={()=>{
              const queryParams = new URLSearchParams(window.location.search)

              if (queryParams.has('higherprice')) {
                // setError('There was a problem.')
                queryParams.delete('higherprice')
                queryParams.delete('lowerprice')

                history.replace({
                  search: queryParams.toString(),
                })
              }
            setHigherPrice("")
            setLowerPrice("")
            dispatch(higherprice(1000000000))
            dispatch(lowerprice( 0))
            if(PAGINATION===3)
            {
              dispatch(sortpagination())
            }   
            else                              
            dispatch(loadProductbycategory())  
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

              <ShopColor colors={[
                {
                  value: {
                    "minAge": 0,
                    "maxAge": 1
                  }, label: "Upto 1 Years"
                },
                {
                  value: {
                    "minAge": 0,
                    "maxAge": 2
                  }, label: "Upto 2 Years"
                },
                {
                  value: {
                    "minAge": 3,
                    "maxAge": 4
                  }, label: "3-4 Years"
                },
                {
                  value: {
                    "minAge": 5,
                    "maxAge": 7
                  }, label: "5-7 Years"
                },
                {
                  value: {
                    "minAge": 8,
                    "maxAge": 11
                  }, label: "8-11 Years"
                },

                {
                  value: {
                    "minAge": 12,
                    "maxAge": 100
                  }, label: "12 years above"
                },

              ]} />

            </div>





          </div>
        </div>
      </aside>
    </div>
  )
}

export default Sidebar;
