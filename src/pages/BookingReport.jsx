import React from "react";
import Header from "../components/Header";
import Sidebar from "../components/Sidebar";
export default function BookingReport() {
  return (
   
      <div className="main-wrapper main-wrapper-1">
        <div className="navbar-bg" />
        <Header />
        <Sidebar />
        <div className="main-content">
          <section className="section">
            <div className="section-body">
              <div className="container-fluid">
                <h2 className="section-title">Booking Report</h2>

                {/* Stat Cards */}
                <div className="row">
                  {[
                    "Total Purchased",
                    "Total Packages",
                    "Highest Package Amount",
                    "Review Pending",
                  ].map((title, i) => (
                    <div key={i} className="col-lg-3 col-md-6 col-sm-6 mb-3">
                      <div className="card">
                        <div className="card-body text-center">
                          <h5>1.7k+</h5>
                          <p className="text-muted mb-0">{title}</p>
                          <i className="fas fa-box"></i>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Filter Bar */}
                <div className="card mb-3">
                  <div className="card-body">
                    <div className="row">
                      <div className="col-md-3 mb-2">
                        <input
                          className="form-control"
                          placeholder="Name or Keyword"
                        />
                      </div>
                      <div className="col-md-3 mb-2">
                        <select className="form-control">
                          <option>Last 7 Days</option>
                        </select>
                      </div>
                      <div className="col-md-3 mb-2">
                        <select className="form-control">
                          <option>Completed, Pending</option>
                        </select>
                      </div>
                      <div className="col-md-3 mb-2">
                        <select className="form-control">
                          <option>Approved</option>
                        </select>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Report Toggle + Actions */}
                <div className="mb-3 d-flex justify-content-between">
                  <div>
                    <button className="btn btn-primary btn-sm mr-2">
                      Detailed Report
                    </button>
                    <button className="btn btn-outline-secondary btn-sm">
                      Summary Report
                    </button>
                  </div>
                  <div>
                    <button className="btn btn-outline-primary btn-sm mr-2">
                      Export
                    </button>
                    <button className="btn btn-primary btn-sm">Print</button>
                  </div>
                </div>

                {/* Booking Table */}
                <div className="table-responsive">
                  <table className="table table-bordered table-striped">
                    <thead className="bg-light">
                      <tr>
                        <th>Account ID</th>
                        <th>S. No.</th>
                        <th>Order ID</th>
                        <th>Package Name</th>
                        <th>Package ID</th>
                        <th>Package Amount</th>
                        <th>Discount Amount</th>
                        <th>Actual Amount</th>
                        <th>Purchased Date</th>
                        <th>Due Date</th>
                        <th>Status</th>
                        <th>Meeting Link</th>
                        <th>Reviews</th>
                        <th>Communicate</th>
                        <th>Invoice</th>
                        <th>Print</th>
                      </tr>
                    </thead>
                    <tbody>
                      {[1000, 2000, 3000].map((accountId, index) => (
                        <React.Fragment key={accountId}>
                          <tr className="bg-secondary text-white">
                            <td colSpan="16">Account ID: {accountId}</td>
                          </tr>
                          {[1, 2].map((row, i) => (
                            <tr key={`${accountId}-${i}`}>
                              <td></td>
                              <td>{i + 1}</td>
                              <td>#2345{i + 1}</td>
                              <td>Testing - 0{i + 1}</td>
                              <td>D45A{i + 1}</td>
                              <td>$150</td>
                              <td>$10</td>
                              <td>$140</td>
                              <td>April 28, 2024</td>
                              <td>May 5, 2024</td>
                              <td>
                                <span
                                  className={`badge ${
                                    i % 2 === 0
                                      ? "badge-success"
                                      : "badge-warning"
                                  }`}
                                >
                                  {i % 2 === 0 ? "Completed" : "Pending"}
                                </span>
                              </td>
                              <td>
                                <a href="#" className="btn btn-sm btn-primary">
                                  Link
                                </a>
                              </td>
                              <td>
                                <button className="btn btn-sm btn-warning">
                                  Request Review
                                </button>
                              </td>
                              <td>
                                <i className="fas fa-envelope text-primary"></i>
                              </td>
                              <td>
                                <i className="fas fa-file-pdf text-danger"></i>
                              </td>
                              <td>
                                <i className="fas fa-print text-secondary"></i>
                              </td>
                            </tr>
                          ))}
                        </React.Fragment>
                      ))}
                    </tbody>
                  </table>

                  {/* Pagination */}
                  <nav className="mt-3">
                    <ul className="pagination justify-content-center">
                      <li className="page-item">
                        <a className="page-link" href="#">
                          1
                        </a>
                      </li>
                      <li className="page-item">
                        <a className="page-link" href="#">
                          2
                        </a>
                      </li>
                      <li className="page-item">
                        <a className="page-link" href="#">
                          3
                        </a>
                      </li>
                      <li className="page-item disabled">
                        <span className="page-link">...</span>
                      </li>
                      <li className="page-item">
                        <a className="page-link" href="#">
                          10
                        </a>
                      </li>
                    </ul>
                  </nav>
                </div>
              </div>
            </div>
          </section>
        </div>
      </div>
   
  );
}
