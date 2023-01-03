import React, { useState } from "react";
import "./sidebar.scss";
import {
  ageGroup,
  sortpagination,
  loadProductbycategory,
} from "../../actions/product";
import { useDispatch, useSelector } from "react-redux";
import { useHistory } from "react-router-dom";

const ShopColor = ({ colors }) => {
  // eslint-disable-next-line
  const [varinatsArray1, setVariantsArray1] = useState([]);
  const dispatch = useDispatch();
  // eslint-disable-next-line
  const history = useHistory();

  const { PAGINATION } = useSelector((state) => state);
  const setActiveSort = (e, like) => {
    if (like === false) {
      e.currentTarget.classList.add("active");
    } else {
      e.currentTarget.classList.remove("active");
    }
  };
  return (
    <div className="sidebar-widget mt-50">
      <p className="text-dark font-weight-medium mb-0 py-2 text-uppercase pb-3 mt-2">
        Age Group{" "}
      </p>
      <div
        style={{ marginLeft: "-40px" }}
        className="sidebar-widget-list mt-20"
      >
        {colors ? (
          <ul>
            {colors.map((color, index) => {
              return (
                // <li style={{listStyle:"none"}} key={key}>
                //   <div className="sidebar-widget-list-left">
                //     <button
                //       onClick={e => {
                //         let like=true
                //         let i=-1
                //         for(var j=0;j<varinatsArray1.length;j++)
                //         {
                //             if(varinatsArray1[j].minAge===color.value.minAge&&varinatsArray1[j].maxAge===color.value.maxAge)
                //             {
                //              i=j
                //             }

                //         }

                //         if(i===-1)
                //         {
                //           varinatsArray1.push(color.value)
                //           like=false
                //         }

                //         else
                //         {
                //           varinatsArray1.splice(i,1)
                //         }
                //         // let currentUrlParams = new URLSearchParams(window.location.search);
                //         // currentUrlParams.set('page', 1);
                //         // history.push(window.location.pathname + "?" + currentUrlParams.toString());
                //         dispatch(ageGroup(varinatsArray1))

                //         let searchParams = new URLSearchParams(window.location.search);

                //         searchParams.set('page',1)
                //                 let newurl = window.location.protocol + "//" + window.location.host + window.location.pathname + '?' + searchParams.toString();
                //                 window.history.pushState({path: newurl}, '', newurl);
                //         if(PAGINATION===3)
                //         {
                //           dispatch(sortpagination())
                //         }
                //         else
                //         dispatch(loadProductbycategory())
                //         // dispatch(agefilter(varinatsArray1))

                //         setActiveSort(e,like);
                //         // dispatch(agefilter(varinatsArray1))
                //       }}
                //     >
                //       <span className="checkmark" /> {color.label}{" "}
                //     </button>
                //   </div>
                // </li>
                <li style={{ listStyle: "none" }} key={index}>
                  <div className="sidebar-widget-list-left">
                    <div class="custom-control custom-checkbox">
                      <input
                        type="checkbox"
                        class="custom-control-input"
                        id={`customCheck1${index}`}
                        onClick={(e) => {
                          let like = true;
                          let i = -1;
                          for (var j = 0; j < varinatsArray1.length; j++) {
                            if (
                              varinatsArray1[j].minAge === color.value.minAge &&
                              varinatsArray1[j].maxAge === color.value.maxAge
                            ) {
                              i = j;
                            }
                          }

                          if (i === -1) {
                            varinatsArray1.push(color.value);
                            like = false;
                          } else {
                            varinatsArray1.splice(i, 1);
                          }
                          // let currentUrlParams = new URLSearchParams(window.location.search);
                          // currentUrlParams.set('page', 1);
                          // history.push(window.location.pathname + "?" + currentUrlParams.toString());
                          dispatch(ageGroup(varinatsArray1));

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
                          if (PAGINATION === 3) {
                            dispatch(sortpagination());
                          } else dispatch(loadProductbycategory());
                          // dispatch(agefilter(varinatsArray1))

                          setActiveSort(e, like);
                          // dispatch(agefilter(varinatsArray1))
                        }}
                      />
                      <label
                        class="custom-control-label"
                        for={`customCheck1${index}`}
                      >
                        {color.label}{" "}
                      </label>
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>
        ) : (
          "No colors found"
        )}
      </div>
    </div>
  );
};

export default ShopColor;
