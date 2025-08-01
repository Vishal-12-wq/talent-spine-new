import React from "react";

export default function Header() {
  return (
    <nav className="navbar navbar-expand-lg main-navbar">
      <form className="form-inline mr-auto">
        <ul className="navbar-nav mr-3">
          <li>
            <a href="#" data-toggle="sidebar" className="nav-link nav-link-lg">
              <i className="fas fa-bars"></i>
            </a>
          </li>
          <li>
           <h4 className="mt-2 fw-bold text-dark"> Admin Dashboard </h4>
          </li>
        </ul>
      </form>


    </nav>
  );
}
