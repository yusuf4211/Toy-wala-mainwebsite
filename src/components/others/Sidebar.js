import React,{useState, useEffect} from 'react';
import '../../style/css/custom.css';
import { createMuiTheme } from '@material-ui/core/styles';
// eslint-disable-next-line
import { ThemeProvider } from '@material-ui/styles';
// eslint-disable-next-line
import Slider from '@material-ui/core/Slider';
import {  useSelector,useDispatch } from "react-redux";
import{subcategoryslug,categoryslug} from '../../actions/homepage'
import{loadProductbycategory,loadSubcategorybycategory, pricefilter} from '../../actions/product'
import ShopColor from './ShopColor'
const Sidebar = () => {

  const {
    SUBCATEGORY,CATSLUG,authenticated
   } = useSelector((state) => state);

   const[active,setActive]=useState(null)


   const [lowerprice, setLowerPrice] = useState("");

   const [higherprice, setHigherPrice] = useState("");
  const dispatch=useDispatch()
  // eslint-disable-next-line
  const [value, setValue] = React.useState([0, 10000]);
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
    console.log("here",(window.location.href.split("/"))[4],(window.location.href.split("/"))[5])

     if((window.location.href.split("/")).length===5)
     {
       console.log("here",(window.location.href.split("/"))[4],(window.location.href.split("/"))[5])
    
      dispatch(categoryslug((window.location.href.split("/"))[4].split("?")[0]))
      dispatch(subcategoryslug(null))
      setActive(null)

      dispatch(loadSubcategorybycategory())
      dispatch(loadProductbycategory())

     }
     if((window.location.href.split("/")).length===6)
     {
      dispatch(categoryslug((window.location.href.split("/"))[4]))
      dispatch(loadSubcategorybycategory())
      dispatch(subcategoryslug((window.location.href.split("/"))[5].split("?")[0]))
      setActive((window.location.href.split("/"))[5].split("?")[0])
      dispatch(loadProductbycategory())
      
     }
    

   
  }, [dispatch,CATSLUG]);

    return (
      <div className="col-xxxl-2 col-xl-2">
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
            <div className="pt-3 product-categories">
            
            <div className="pt-3">
              <p className="text-dark font-weight-medium mb-0 py-2 text-uppercase pb-3 mt-2">{CATSLUG}</p>
              <div className="customscroll">
              <div  className="card overflowscroll">

                <ul className="list-group list-group-primary list-group-flush">
                {SUBCATEGORY && SUBCATEGORY.length > 0
                              ? SUBCATEGORY.map((value, index) => {
                                return (
                                  <>
                                {active===value.slug?( <li onClick={()=>{
                                  setActive(null)
                                   dispatch(subcategoryslug(null))
                                   if(authenticated===true)
                                   window.history.pushState({}, null, "/toywala-shop/"+CATSLUG+"?page=1");
                                    else
                                    window.history.pushState({}, null, "/shop/"+CATSLUG+"?page=1");                                   dispatch(loadProductbycategory())
                                
                                  }}  style={{cursor:"pointer",textTransform: "capitalize"}} className="list-group-item active ">{value.name}</li>):( <li  onClick={()=>{
                                    setActive(value.slug)
                                     dispatch(subcategoryslug(value.slug))
                                     if(authenticated===true)
                                   window.history.pushState({}, null, "/toywala-shop/"+CATSLUG+"/"+ value.slug+"?page=1");
                                    else
                                    window.history.pushState({}, null, "/shop/"+CATSLUG+"/"+ value.slug+"?page=1");      
                                     dispatch(loadProductbycategory())
                                  
                                    }} style={{cursor:"pointer",textTransform: "capitalize"}} className="list-group-item ">{value.name}</li>)} 
             
                  </>
                                );
                              })
                              : null}
                  
                </ul>
              </div>
              </div>
            </div>
         

          


            </div>







            <div style={{ width: '70%', position: 'relative', margin: '0' }} className='row mt-10 pt-4'>
            <p className="text-dark font-weight-medium mb-0 py-2 text-uppercase">Price range</p>
          {/* <h5 style={{ display: 'block', width: '100%', marginBottom: '14px', fontSize: '16px', fontWeight: '500', color: '#333', marginTop: "20px" }}>Price Filter</h5> */}
          <div className='col-md-5' style={{ padding: '0', marginRight: '10px' }}>
            <input
              type='number'
              className='price_filter'
              placeholder='Min'
              min='1'
              max='10000'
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
          <div className='col-md-5' style={{ padding: '0', marginRight: '10px' }}>
            <input
              type='number'
              className='price_filter'
              placeholder='Max'
              min='1'
              max='10000'
              onChange={(e) => setHigherPrice(e.target.value)}
              onBlur={() =>
                dispatch(
                  pricefilter(
                    lowerprice===""?0:lowerprice,
                   higherprice===""?1000000000:higherprice
                  )
                )
              }
              onKeyPress={event => {
                if (event.key === 'Enter') {
                  dispatch(
                    pricefilter(
                      lowerprice===""?0:lowerprice,
                     higherprice===""?1000000000:higherprice
                    )
                  )
                  
                }
              }}
              required
            />
          </div>
        </div>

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
  { value: {
    "minAge":0,
    "maxAge":1
  }, label: "Upto 1 Years" },
  { value: {
    "minAge":0,
    "maxAge":2
  }, label: "Upto 2 Years" },
  { value: {
    "minAge":3,
    "maxAge":4
  }, label: "3-4 Years" },
  { value: {
    "minAge":5,
    "maxAge":7
  }, label: "5-7 Years" },
  { value: {
    "minAge":8,
    "maxAge":11
  }, label: "8-11 Years" },

  { value: {
    "minAge":12,
    "maxAge":100
  }, label: "12 years above" },

]}  />

            </div>

           


           
          </div>
        </div>
      </aside>
    </div>
    )
}

export default Sidebar;
