import React,{useState, useEffect} from 'react';
import '../../style/css/custom.css';
import { createMuiTheme } from '@material-ui/core/styles';
import { ThemeProvider } from '@material-ui/styles';
import Slider from '@material-ui/core/Slider';
import {  useSelector,useDispatch } from "react-redux";
import { useHistory } from 'react-router-dom';
import{subcategoryslug,categoryslug} from '../../actions/homepage'
import{loadProductbycategory,loadSubcategorybycategory, pricefilter} from '../../actions/product'

const Sidebar = () => {

  const {
    SUBCATEGORY,CATSLUG,authenticated
   } = useSelector((state) => state);

   const[active,setActive]=useState(null)
   const history = useHistory();


  const dispatch=useDispatch()
  const [value, setValue] = React.useState([0, 1000000]);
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


  const handleChange = (event, newValue) => {
    setValue(newValue);
    dispatch(
      pricefilter(
        newValue[0],
       newValue[1]
      )
    );
  };
  function valuetext(value) {
    return `${value}°C`;
  }
  
  // const [active5, setActive5]=useState(true);

 useEffect(() => {
     if((window.location.href.split("/")).length===5)
     {
       console.log("here")
    
      dispatch(categoryslug((window.location.href.split("/"))[4]))
      dispatch(subcategoryslug(null))
      setActive(null)

      dispatch(loadSubcategorybycategory())
      dispatch(loadProductbycategory())

     }
     if((window.location.href.split("/")).length===6)
     {
      dispatch(categoryslug((window.location.href.split("/"))[4]))
      dispatch(loadSubcategorybycategory())
      dispatch(subcategoryslug((window.location.href.split("/"))[5]))
      setActive((window.location.href.split("/"))[5])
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
            

              {SUBCATEGORY && SUBCATEGORY.length > 0 ? 
              <>
              <p className="text-dark font-weight-medium mb-0 py-2 text-uppercase pb-4 mt-2">Sub Category</p>
              
              <div className="custom-control custom-checkbox mb-3">
                <input onClick={()=>{
                  if(authenticated===true)
                    history.replace("/toyvala-shop/"+CATSLUG+"/");
                    else
                    history.replace("/shop/"+CATSLUG+"/");
                  dispatch(loadProductbycategory())}} type="checkbox" className="custom-checkbox-input" id="all" />
                <label className="custom-checkbox-label" htmlFor="all">All</label>
              </div>
              
              </>
               :null}


{SUBCATEGORY && SUBCATEGORY.length > 0
                              ? SUBCATEGORY.map((value, index) => {
                                console.log(("value---->", value))
                                return (
                                  <>
                               
                                  <div key={index} className="custom-control custom-checkbox mb-3">
                                  <input type="checkbox"
                                    className="custom-checkbox-input"
                                    id={index} 
                                    value={active}
                                    checked={active===value.name}
                                    onClick={()=>{
                                      if(active===value.name){
                                        setActive(null)
                                      }else{
                                        setActive(value.name)
                                      }                                    
                                     dispatch(subcategoryslug(value.slug))
                                     if(authenticated===true)
                                     history.replace("/toyvala-shop/"+CATSLUG+"/"+ value.slug, CATSLUG+"/"+ value.slug);
                                     else
                                     history.replace("/shop/"+CATSLUG+"/"+ value.slug, CATSLUG+"/"+ value.slug);
                                     dispatch(loadProductbycategory())
                                  
                                    }}
                                  
                                  />
                                  <label className="custom-checkbox-label" htmlFor={index}>{value.name}</label>
                                </div>


             
                  </>
                                );
                              })
                              :null}



                              {/* {SUBCATEGORY && SUBCATEGORY.length > 0
                              ? SUBCATEGORY.map((value, index) => {
                                return (
                                  <>
                                {active===value.name?( 
                                  <li onClick={()=>{
                                  setActive(null)
                                   dispatch(subcategoryslug(null))
                                   if(authenticated===true)
                                   history.replace("/arjoishop/"+CATSLUG, CATSLUG+"/"+ value.slug);
                                    else
                                   history.replace("/shop/"+CATSLUG, CATSLUG+"/"+ value.slug);
                                   dispatch(loadProductbycategory())
                                
                                  }}  style={{cursor:"pointer",textTransform: "capitalize"}} className="list-group-item active ">{value.name}
                                  </li>
                                  ):( 
                                    <li  onClick={()=>{
                                    setActive(value.name)
                                     dispatch(subcategoryslug(value.slug))
                                     if(authenticated===true)
                                     history.replace("/arjoishop/"+CATSLUG+"/"+ value.slug, CATSLUG+"/"+ value.slug);
                                     else
                                     history.replace("/shop/"+CATSLUG+"/"+ value.slug, CATSLUG+"/"+ value.slug);
                                     dispatch(loadProductbycategory())
                                  
                                    }} style={{cursor:"pointer",textTransform: "capitalize"}} className="list-group-item ">{value.name}
                                    </li>
                                    )} 
             
                  </>
                                );
                              })
                              : null} */}



              {/* <div className="custom-control custom-checkbox mb-3">
                <input type="checkbox" className="custom-checkbox-input" id="category-name1" />
                <label className="custom-checkbox-label" htmlFor="category-name1">Kids Puzzle (120)</label>
              </div>
              <div className="custom-control custom-checkbox mb-3">
                <input type="checkbox" className="custom-checkbox-input" id="category-name2" />
                <label className="custom-checkbox-label" htmlFor="category-name2">Educational (50)</label>
              </div>
              <div className="custom-control custom-checkbox mb-3">
                <input type="checkbox" className="custom-checkbox-input" id="category-name3" />
                <label className="custom-checkbox-label" htmlFor="category-name3">Board Game (10)</label>
              </div>
              <div className="custom-control custom-checkbox mb-3">
                <input type="checkbox" className="custom-checkbox-input" id="category-name4" />
                <label className="custom-checkbox-label" htmlFor="category-name4">Building Block (25)</label>
              </div>
              <div className="custom-control custom-checkbox mb-3">
                <input type="checkbox" className="custom-checkbox-input" id="category-name5" />
                <label className="custom-checkbox-label" htmlFor="category-name5">Push and Pull (10)</label>
              </div>
              <div className="custom-control custom-checkbox mb-3">
                <input type="checkbox" className="custom-checkbox-input" id="category-name6" />
                <label className="custom-checkbox-label" htmlFor="category-name6">Musical Toys (27)</label>
              </div>
              <div className="custom-control custom-checkbox mb-3">
                <input type="checkbox" className="custom-checkbox-input" id="category-name7" />
                <label className="custom-checkbox-label" htmlFor="category-name7">Kids Room Decore (12)</label>
              </div> */}
            </div>


{/* Price filter */}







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
                  step={10}
                  min={0}
                  max={1000000}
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
              max='10,000,000'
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
              max='10,000,000'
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
                  <span className="btn btn-sm py-1 px-2 d-inline-block btn-outline-secondary mt-3">₹<span id="price-range-slider-text1">200</span></span>
                  <span className="btn btn-sm py-1 px-2 d-inline-block btn-outline-secondary mt-3">₹<span id="price-range-slider-text2">1000</span></span>
                </div>
              </div> */}
            </div>












            <div className="pt-4 mt-3 age-group">
              <p className="text-dark font-weight-medium mb-0 py-2 text-uppercase">Age Group</p>
              <div className="custom-control custom-checkbox mb-3">
                <input type="checkbox" className="custom-checkbox-input" id="age-group1" />
                <label className="custom-checkbox-label" htmlFor="age-group1">12 Years above</label>
              </div>
              <div className="custom-control custom-checkbox mb-3">
                <input type="checkbox" className="custom-checkbox-input" id="age-group2" />
                <label className="custom-checkbox-label" htmlFor="age-group2">8- 11 Years</label>
              </div>
              <div className="custom-control custom-checkbox mb-3">
                <input type="checkbox" className="custom-checkbox-input" id="age-group3" />
                <label className="custom-checkbox-label" htmlFor="age-group3">5-7 Years</label>
              </div>
              <div className="custom-control custom-checkbox mb-3">
                <input type="checkbox" className="custom-checkbox-input" id="age-group4" />
                <label className="custom-checkbox-label" htmlFor="age-group4">3-4 Years</label>
              </div>
              <div className="custom-control custom-checkbox mb-3">
                <input type="checkbox" className="custom-checkbox-input" id="age-group5" />
                <label className="custom-checkbox-label" htmlFor="age-group5">Up to 2 Years</label>
              </div>
              <div className="custom-control custom-checkbox mb-3">
                <input type="checkbox" className="custom-checkbox-input" id="age-group6" />
                <label className="custom-checkbox-label" htmlFor="age-group6">Below 1 Years</label>
              </div> 
            </div>
          </div>
        </div>
      </aside>
    </div>
    )
}

export default Sidebar;
