import React, { useState } from "react";
import { Link } from "react-router-dom";

export default function Login() {
  const [isToggleOn, setIsToggleOn] = useState(false);

  const handleToggle = () => {
    setIsToggleOn(!isToggleOn);
  };

  return (
    <div className="container mt-5">
      

      <div className="row">
        <div className="col-12 col-sm-8 offset-sm-2 col-md-8 offset-md-3 col-lg-6 offset-lg-3 col-xl-6 offset-xl-3">
          <div className="card card-primary" style={{ borderRadius: "20px" }}>
            <div className="card-header" style={{ justifyContent: "center" }}>
              {/* <h2>
                <b>Login</b> <b style={{ color: "#0784E2" }}>to Continue</b>
              </h2> */}
              <input type="checkbox" id="toggle" className="toggleCheckbox" checked={isToggleOn} onChange={handleToggle}
                />
                <label htmlFor="toggle" className="toggleContainer">
                  <div>Login</div>
                  <div>Sign-up</div>
                </label>
            </div>
            <div className="card-body">
              <form method="POST" action="#" className="needs-validation" noValidate>
                <div className="form-group">
                  <label htmlFor="email">Email</label>
                  <input
                    id="email"
                    type="email"
                    className="form-control"
                    name="email"
                    placeholder="Enter your Email ID"
                    required
                    autoFocus
                  />
                  <div className="invalid-feedback">Please fill in your email</div>
                </div>

                <div className="form-group">
                  <div className="d-block">
                    <label htmlFor="password" className="control-label">
                      Password
                    </label>
                  </div>
                  <input
                    id="password"
                    type="password"
                    className="form-control"
                    name="password"
                    placeholder="Enter password"
                    required
                  />
                  <div className="invalid-feedback">please fill in your password</div>
                </div>

                <div className="form-group">
                  <div className="custom-control custom-checkbox">
                    <input
                      type="checkbox"
                      name="remember"
                      className="custom-control-input"
                      id="remember-me"
                    />
                    <label
                      className="custom-control-label"
                      htmlFor="remember-me"
                      style={{ fontSize: "0.7rem" }}
                    >
                      By hitting the Register button, you agree to the & <Link>Terms conditions</Link> & <Link>Privacy Policy</Link>
                    </label>
                  </div>
                </div>

                <div className="form-group">
                  <Link to='/dashboard'><button type="submit" className="btn btn-primary btn-lg btn-block">
                    Login
                  </button></Link>
                  <div className="float-right pt-4">
                    <Link to="/forgot-password" className="text-small">
                      Forgot Password?
                    </Link>
                  </div>
                </div>
              </form>

              <div className="text-center mt-5 mb-3">
                <div className="text-job text-muted" style={{ textAlign: "-webkit-match-parent" }}>
                  <span className="spanline">OR</span>
                </div>
              </div>

              <div className="row sm-gutters">
                <div className="col-4">
                  <button className="google-btn">
                    <img
                      src="https://img.icons8.com/color/48/000000/google-logo.png"
                      alt="Google Logo"
                    />
                    <span>Continue with Google</span>
                  </button>
                </div>
                <div className="col-4">
                  <button className="linkedin-btn">
                    <img
                      src="https://img.icons8.com/?size=100&id=13930&format=png&color=000000"
                      alt="Linkedin Logo"
                    />
                    <span>Continue with Linkedin</span>
                  </button>
                </div>
                <div className="col-4">
                  <button className="facebook-btn">
                    <img
                      
                      src="https://img.icons8.com/?size=100&id=118497&format=png&color=ffffff"
                      alt="Facebook White"
                    />
                    <span>Continue with Facebook</span>
                  </button>
                </div>
              </div>

              
              <div className="mt-5 text-muted text-center">
                Don’t have an account? <Link to="/register">Sign-up</Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
