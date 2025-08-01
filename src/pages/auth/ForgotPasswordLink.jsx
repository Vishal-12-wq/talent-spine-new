import React from "react";
import { Link } from "react-router-dom";

export default function ForgotPasswordLink() {
  return (
    <div className="container mt-5">
      <div className="row justify-content-center">
        <div className="col-md-4 col-lg-4">
          <div className="card card-primary" style={{'border-radius':'20px'}}>
            <div className="card-header" style={{'justifyContent':'start'}}>
              <h1><b>Forgot Your </b><br></br> <b style={{'color':'#0784E2'}}>Password?</b></h1>
            </div>
            <div className="card-body">
              <p className="text-muted mb-4">You will receive an email with a link to reset your password.Please check your inbox</p>
              <form>
                <div className="form-group mb-4">
                  <Link to="/reset-password">Resend email link</Link>
                </div>
                 <div className="form-group mb-4">
                  <Link to="/reset-password">Change email ID</Link>
                </div>
              </form>
              
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
