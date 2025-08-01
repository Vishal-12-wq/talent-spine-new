import React from "react";
import { Link } from "react-router-dom";

export default function ResetPassword() {
  return (
    <div className="container mt-5">
      <div className="row justify-content-center">
        <div className="col-md-4 col-lg-4">
          <div className="card card-primary" style={{ borderRadius: "20px" }}>
            <div className="card-header" style={{'justifyContent':'start'}}>
              <h1><b>New </b><b style={{'color':'#0784E2'}}>Credentials</b></h1>
            </div>
            <div className="card-body">
               <ul className="text-muted"> 
                <li>Password must be at least 8 characters long</li>
                <li>Password must contain at least one upper case</li>
                <li>One lower case letter</li>
                <li>Password must contain at least one number or special character</li>
                </ul>
              <form>
                <div className="form-group">
                  <label>New Password</label>
                  <input type="password" className="form-control" placeholder="Enter your new password" />
                </div>
                 <div className="form-group">
                  <label>Re-type Password</label>
                  <input type="password" className="form-control" placeholder="Re-type your new password" />
                </div>
                <div className="form-group mt-3">
                  <Link to="/password-updated"><button type="submit" className="btn btn-primary mr-1">Submit</button></Link>
                  <Link to="/"><button type="submit" className="btn btn-secondary">Cancel</button></Link>
                </div>
              </form>
             
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
