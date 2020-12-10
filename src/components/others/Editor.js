import React from 'react'
import '../../style/others.scss';

const Editor = (props) => {
    const {editorcard} = props;
    var position = 0;

    return (
        <div className="editor">
              {

                        editorcard && editorcard.length>0 && editorcard.map(editor =>
                           {position+=1;
                            if (position % 2!==0) {
                                 
                           return(
                              
                            <div  className="row" >
                           
                                <div className="col-md-6">
                                    <div className="editor-back">
                                        <img src={editor.image} className="img-fluid" alt="" />
                                    </div>
                                </div>
                                <div className="col-md-6">
                                    <div className="editor-content">
                                        <h3>{editor.title}</h3>
                                        <p>{editor.description}</p>
                                    </div>
                                </div>
                         </div>
                           )
                           }
            else{
                return(
                     <div>         
                            <div className="row">
                                <div className="col-md-8 editor2">
                                    {/*<div className="row m-5">*/}
                                    {/*    <div className="col-md-6">*/}
                                    {/*        <div className="editor-back">*/}
                                    {/*            <img src={editor.image} className="img-fluid" alt="" />*/}
                                    {/*        </div>*/}
                                    {/*    </div>*/}
                                    {/*    <div className="col-md-6">*/}
                                    {/*        <div className="editor-content">*/}
                                    {/*            <h3>{editor.title}</h3>*/}
                                    {/*            <p>{editor.description}</p>*/}
                                    {/*        </div>*/}
                                    {/*    </div>*/}
                                    {/*</div>*/}
                                </div>
                                <div className="col-md-4 editor3">
                                    <div className="editor-back">
                                        <img src={editor.image} className="img-fluid" alt="" />
                                    </div>
                                    <div className="editor3-content">
                                        <h3>{editor.title}</h3>
                                        <p>{editor.description}</p>
                                    </div>
                                </div>
                            </div>
                            
                      </div>
        )
            }
        
        }
        
                        )}
                                     
        </div >

    )
}

export default Editor
