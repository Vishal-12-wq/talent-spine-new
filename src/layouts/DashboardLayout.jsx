import React from "react";
import { Outlet } from "react-router-dom";
import Header from "../components/Header";
import Sidebar from "../components/Sidebar";


export default function DashboardLayout() {
  return (
    <div className="main-wrapper main-wrapper-1">
      <div className="navbar-bg" />
      <Header />
      <Sidebar />
      <div className="main-content">
        <section className="section">
          <Outlet />
        </section>
      </div>
    </div>
  );
}
