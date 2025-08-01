import React from "react";
import { Link } from "react-router-dom";

export default function ForgotPassword() {
  return (
    <div className="container mt-5">
      <div className="row justify-content-center">
        <div className="col-md-6 col-lg-6">
          <div className="card card-primary" style={{ borderRadius: "20px" }}>
            <div className="card-header" style={{'justifyContent':'start'}}>
              <h1><b>Forgot Your </b><br></br> <b style={{'color':'#0784E2'}}>Password?</b></h1>
            </div>
            <div className="card-body">
              <p className="text-muted">To reset your password, please enter the email address of your Pathmover account.</p>
              <form>
                <div className="form-group">
                  <label>Email</label>
                  <input type="email" className="form-control" placeholder="Enter your registered email address" />
                </div>
                <div className="form-group mt-3">
                  <Link to="/forgot-password-link"><button type="submit" className="btn btn-primary btn-block">Reset password</button></Link>
                </div>
              </form>
              <div className="text-center mt-3">
                Remember your password? <Link to="/">Login</Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
