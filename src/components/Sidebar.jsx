import React from "react";
import { NavLink } from "react-router-dom";

export default function Sidebar() {
  return (
    <div className="main-sidebar">
      <aside id="sidebar-wrapper">
        <div className="sidebar-brand">
          {/* <a href="/dashboard">
            <img src="/assets/img/logo.png" alt="logo" className="header-logo" />
            <span className="fw-bold">PATHMOVER</span>
          </a> */}
        </div>

        <div className="sidebar-user">
          <div className="sidebar-user-picture">
            <img alt="user" src="/assets/img/users/user-1.png" />
          </div>
          <div className="sidebar-user-details mt-3">
            <div className="" style={{ backgroundColor : '#E6F3FC', display : 'inline', padding : '5px', borderRadius : '10px'}}>Account ID : 1045</div>
          </div>
        </div>

        <ul className="sidebar-menu">
          <li ><NavLink to="/user-info"><i className="fas fa-users"></i> <span>User Info</span></NavLink></li>
          <li><NavLink to="/user-account"><i className="fas fa-user-secret"></i> <span>User Account</span></NavLink></li>

          <li className="d-flex align-items-center text-muted">
            <div className="flex-grow-1 border-top"></div>
            <div className="px-3 text-center small fw-bold">USER REPORT</div>
            <div className="flex-grow-1 border-top"></div>
          </li>

          <li><NavLink to="/report/sales"><i className="fas fa-clipboard"></i> <span>Sales Report</span></NavLink></li>
          <li><NavLink to="/report/payments"><i className="fas fa-credit-card"></i> <span>Payments Info</span></NavLink></li>
          <li><NavLink to="/report/bank"><i className="fas fa-university"></i> <span>Bank Info Report</span></NavLink></li>
          <li><NavLink to="/report/booking"><i className="fas fa-book"></i> <span>Booking Report</span></NavLink></li>
          <li><NavLink to="/report/login"><i className="fas fa-sign-in-alt"></i> <span>Login Report</span></NavLink></li>


          <li className="d-flex align-items-center text-muted">
            <div className="flex-grow-1 border-top"></div>
            <div className="px-3 text-center small fw-bold">PROPERTIES</div>
            <div className="flex-grow-1 border-top"></div>
          </li>
          <li><NavLink to="/category/service"><i className="fas fa-concierge-bell"></i> <span>Service Category</span></NavLink></li>
          <li><NavLink to="/category/setup"><i className="fas fa-cogs"></i> <span>Setups Category</span></NavLink></li>
          <li><NavLink to="/job/add"><i className="fas fa-plus-circle"></i> <span>Add Job</span></NavLink></li>
          <li><NavLink to="/coupons"><i className="fas fa-ticket-alt"></i> <span>Discount Coupon</span></NavLink></li>

          <li className="d-flex align-items-center text-muted">
            <div className="flex-grow-1 border-top"></div>
            <div className="px-3 text-center small fw-bold">SETTINGS</div>
            <div className="flex-grow-1 border-top"></div>
          </li>
          <li><NavLink to="/admin/profile"><i className="fas fa-user-cog"></i> <span>Admin Profile</span></NavLink></li>
          <li><NavLink to="/admin/user"><i className="fas fa-users-cog"></i> <span>Admin User</span></NavLink></li>
          <li><NavLink to="/admin/group"><i className="fas fa-user-friends"></i> <span>Admin Group</span></NavLink></li>

          <li><NavLink to="/alerts"><i className="fas fa-bell"></i> <span>Alerts</span></NavLink></li>
          <li><NavLink to="/whats-new"><i className="fas fa-bolt"></i> <span>What's New</span></NavLink></li>
          <li><NavLink to="/support"><i className="fas fa-headset"></i> <span>Support</span></NavLink></li>

          <li><NavLink to="/logout" className="text-danger"><i className="fas fa-sign-out-alt"></i> <span>Logout</span></NavLink></li>
        </ul>
      </aside>
    </div>
  );
}
