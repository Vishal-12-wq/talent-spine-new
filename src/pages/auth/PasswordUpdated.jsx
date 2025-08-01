import React from "react";
import { Link } from "react-router-dom";

export default function PasswordUpdated() {
  return (
    <div className="container mt-5">
      <div className="row justify-content-center">
        <div className="col-md-4 col-lg-4">
          <div className="card card-primary" style={{'borderRadius':'20px'}}>
            <div className="card-header" style={{'justifyContent':'start'}}>
               <h1><b>Password </b><b style={{'color':'#0784E2'}}>Updated</b></h1>
            </div>
            <div className="card-body">
        
              <form>
                <div className="form-group">
                  <p style={{'color':'#0784E2'}}>Your password has been updated</p>  
                </div>
                <div className="form-group mt-3">
                    <Link to="/"><button type="submit" className="btn btn-primary">Login</button></Link>
                </div>
              </form>
              
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
