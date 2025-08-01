import React from "react";
import Header from "../components/Header";
import Sidebar from "../components/Sidebar";

export default function LoginReport() {
  return (
    <div className="main-wrapper main-wrapper-1">
      <div className="navbar-bg" />
      <Header />
      <Sidebar />
      <div className="main-content">
        <section className="section">
          <div className="section-body">
            <div className="row">
              <div className="col-12">
                <div className="card">
                  <div className="card-header">
                    <h4>Login Report</h4>
                  </div>
                  <div className="card-body">
                    <div className="table-responsive">
                      <table
                        className="table table-striped table-hover"
                        id="tableExport"
                        style={{ width: "100%" }}
                      >
                        <thead>
                          <tr>
                            <th>Login Date</th>
                            <th>Login User ID</th>
                            <th>Login Time</th>
                            <th>Logout Time</th>
                            <th>IP</th>
                          </tr>
                        </thead>
                        <tbody>
                          <tr>
                            <td>May 14th, 2024</td>
                            <td>D12345</td>
                            <td>10:22 AM</td>
                            <td>09:22 PM</td>
                            <td>192.34.3434</td>
                          </tr>
                          <tr>
                            <td>May 14th, 2024</td>
                            <td>D12346</td>
                            <td>10:22 AM</td>
                            <td>10:56 AM</td>
                            <td>192.34.3434</td>
                          </tr>
                          <tr>
                            <td>May 14th, 2024</td>
                            <td>D12346</td>
                            <td>10:22 AM</td>
                            <td>10:56 AM</td>
                            <td>192.34.3434</td>
                          </tr>
                          <tr>
                            <td>May 14th, 2024</td>
                            <td>D12346</td>
                            <td>10:22 AM</td>
                            <td>10:56 AM</td>
                            <td>192.34.3434</td>
                          </tr>
                          <tr>
                            <td>May 14th, 2024</td>
                            <td>D12346</td>
                            <td>10:22 AM</td>
                            <td>10:56 AM</td>
                            <td>192.34.3434</td>
                          </tr>
                          <tr>
                            <td>May 14th, 2024</td>
                            <td>D12346</td>
                            <td>10:22 AM</td>
                            <td>10:56 AM</td>
                            <td>192.34.3434</td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
