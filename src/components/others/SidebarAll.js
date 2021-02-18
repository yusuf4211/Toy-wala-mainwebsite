import React,{useState,useEffect} from 'react';
import '../../style/css/custom.css';
import {  useSelector,useDispatch } from "react-redux";
import{ loadbrand, allproduct,allpricefilter,allbrandslug,allcategoryslug,allsubcategoryslug} from '../../actions/product'
import Slider from '@material-ui/core/Slider';
import { createMuiTheme } from '@material-ui/core/styles';
import { ThemeProvider } from '@material-ui/styles';
const SidebarAll = () => {
  const {
   BRAND,NAVDATA,SUBCATEGORYDATAS
   } = useSelector((state) => state);
   // eslint-disable-next-line
   const dispatch=useDispatch()
   const [value, setValue] = React.useState([0, 10000]);
   const[active,setActive]=useState(null)
   const[activesub,setActivesub]=useState(null)

   const handleChange = (event, newValue) => {
    setValue(newValue);
    dispatch(
      allpricefilter(
        newValue[0],
       newValue[1]
      )
    );
  };
  useEffect(()=>{
   dispatch(loadbrand())
  },[dispatch])
  function valuetext(value) {
    return `${value}°C`;
  }
   const[activebrand,setActivebrand]=useState(null)
   const muiTheme = createMuiTheme({
    overrides: {
      MuiSlider: {
        thumb: {
          color: '#D94645',
        },
        track: {
          color: '#D94645',
        },
        rail: {
          color: '#D94645',
        },
      },
    },
  });

  
    return (
        <div className="col-xxxl-2 col-xl-2">
        <aside className="collapse sidebar" id="sidebar">
          <div className="sidebar-content">
            <button className="close" type="button" data-toggle="collapse" data-target="#sidebar" aria-expanded="false" aria-controls="sidebar">
              <i className="fas fa-times" />
            </button>
            <div className="pt-3">
              <p className="text-dark font-weight-medium mb-0 py-2 text-uppercase pb-3 mt-2">CATEGORY</p>
              <div className="customscroll">
              <div  className="card overflowscroll">

                <ul className="list-group list-group-primary list-group-flush">
                {NAVDATA && NAVDATA.length > 0
                              ? NAVDATA.map((value, index) => {
                                return (
                                  <>
                                {active===value.name?( <li onClick={()=>{
                                  setActive(null)
                                  dispatch(allcategoryslug(null))
                                  dispatch(allproduct())
                                
                                  }}  style={{cursor:"pointer",textTransform: "capitalize"}} className="list-group-item active ">{value.name}</li>):( <li  onClick={()=>{
                                    setActive(value.name)
                                    dispatch(allcategoryslug(value.slug))
                                    dispatch(allproduct())
                                  
                                    }} style={{cursor:"pointer",textTransform: "capitalize"}} className="list-group-item ">{value.name}</li>)} 
             
                  </>
                                );
                              })
                              : null}
                  
                </ul>
              </div>
              </div>
            </div>
            <div className="pt-3">
              <p className="text-dark font-weight-medium mb-0 py-2 text-uppercase pb-3 mt-2">SUBCATEGORY</p>
              <div className="customscroll">
              <div  className="card overflowscroll">

                <ul className="list-group list-group-primary list-group-flush">
                {SUBCATEGORYDATAS && SUBCATEGORYDATAS.length > 0
                              ? SUBCATEGORYDATAS.map((value, index) => {
                                return (
                                  <>
                                {activesub===value.name?( <li onClick={()=>{
                                  setActivesub(null)
                                  dispatch(allsubcategoryslug(null))
                                  dispatch(allproduct())
                                  
                                
                                  }}  style={{cursor:"pointer",textTransform: "capitalize"}} className="list-group-item active ">{value.name}</li>):( <li  onClick={()=>{
                                    setActivesub(value.name)
                                    dispatch(allsubcategoryslug(value.slug))
                                    dispatch(allproduct())
                                
                                  
                                    }} style={{cursor:"pointer",textTransform: "capitalize"}} className="list-group-item ">{value.name}</li>)} 
             
                  </>
                                );
                              })
                              : null}
                  
                </ul>
              </div>
              </div>
            </div>
            <div className="pt-4">
              <p className="text-dark font-weight-medium mb-0 py-2 text-uppercase pb-3 mt-2">Brands</p>
             
              <div className="customscroll">
              <div  className="card overflowscroll">

                <ul className="list-group list-group-primary list-group-flush">
                {BRAND && BRAND.length > 0
                              ? BRAND.map((value, index) => {
                                return (
                                  <>
                                {activebrand===value.name?( <li onClick={()=>{
                                    setActivebrand(null)
                                     dispatch(allbrandslug(null))
                                  
                                     dispatch(allproduct())
                                  
                                    }} style={{cursor:"pointer",textTransform: "capitalize"}} className="list-group-item active">{value.name}</li>):( <li onClick={()=>{
                                      setActivebrand(value.name)
                                       dispatch(allbrandslug(value._id))
                                    
                                       dispatch(allproduct())
                                    
                                      }} style={{cursor:"pointer",textTransform: "capitalize"}} className="list-group-item ">{value.name}</li>)} 
             
                  </>
                                );
                              })
                              : null}
                  
                
                </ul>
                </div>
            
              </div>
            </div>
            <div className="pt-4">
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
              {/* <div className="price-range-slider">
                <div className="price-range-slider-inputs">
                  <input id="price-range-slider" type="text" /><br />
                </div>
                <div className="d-flex justify-content-around">
                  <span className="btn btn-sm py-1 px-2 d-inline-block btn-outline-secondary mt-2">₹<span id="price-range-slider-text1">0</span></span>
                  <span className="btn btn-sm py-1 px-2 d-inline-block btn-outline-secondary mt-2">₹<span id="price-range-slider-text2">100000</span></span>
                </div>
              </div> */}
            </div>
          </div>
        </aside>
      </div>




    )
}

export default SidebarAll;
