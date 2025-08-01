import React from "react";

export default function Dashboard() {
  return (
    <section className="section">
      {/* Search Filters */}
      <div className="card card-primary mb-4">
        <div className="card-body row">
          <div className="col-md-4">
            <label>Search by Keyword</label>
            <input
              type="text"
              className="form-control"
              placeholder="Name or Keyword"
            />
          </div>
          <div className="col-md-4">
            <label>Sorted by Date</label>
            <select className="form-control">
              <option>Last 7 Days</option>
              <option>Last 30 Days</option>
              <option>All Time</option>
            </select>
          </div>
          <div className="col-md-4">
            <label>Sorted by Date</label>
            <select className="form-control">
              <option>Active, Hold, Inactive & Blocked</option>
              <option>Active</option>
              <option>Hold</option>
              <option>Inactive</option>
              <option>Blocked</option>
            </select>
          </div>
        </div>
      </div>

      {/* Table Card */}
      <div className="card">
        <div className="card-header d-flex justify-content-between align-items-center">
          <h4>Users Info</h4>
          <div>
            <button className="btn btn-outline-primary btn-sm me-2">
              Export
            </button>
            <button className="btn btn-primary btn-sm">Print</button>
          </div>
        </div>

        <div className="card-body">
          <div className="table-responsive">
            <table className="table table-bordered table-hover">
              <thead>
                <tr>
                  <th>Account Number</th>
                  <th>Full Name</th>
                  <th>Address</th>
                  <th>Post Code</th>
                  <th>Country</th>
                  <th>Password</th>
                  <th>Phone Number</th>
                  <th>Email</th>
                  <th>Account</th>
                  <th>Status</th>
                  <th>Created Date</th>
                  <th>Last Login</th>
                  <th>IP</th>
                  <th>Change Status</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>1000</td>
                  <td>Aditya Malviya</td>
                  <td>Chandigarh, India</td>
                  <td>92111</td>
                  <td>USA</td>
                  <td>******</td>
                  <td>+1 111-111-111</td>
                  <td>Example@gmail.com</td>
                  <td>
                    <a href="#">View Account</a>
                  </td>
                  <td>
                    <span className="badge bg-success">Active</span>
                  </td>
                  <td>May 13, 2024</td>
                  <td>May 13, 2024</td>
                  <td>192.22.495</td>
                  <td>
                    <span className="badge bg-success">Active</span>
                  </td>
                </tr>
                <tr>
                  <td>2000</td>
                  <td>Mona</td>
                  <td>Chandigarh, India</td>
                  <td>92111</td>
                  <td>India</td>
                  <td>******</td>
                  <td>+1 111-111-111</td>
                  <td>Example@gmail.com</td>
                  <td>
                    <a href="#">View Account</a>
                  </td>
                  <td>
                    <span className="badge bg-warning">Hold</span>
                  </td>
                  <td>May 13, 2024</td>
                  <td>May 13, 2024</td>
                  <td>192.22.495</td>
                  <td>
                    <span className="badge bg-secondary">Inactive</span>
                  </td>
                </tr>
                <tr>
                  <td>3000</td>
                  <td>Ajit</td>
                  <td>Chandigarh, India</td>
                  <td>92111</td>
                  <td>Canada</td>
                  <td>*******</td>
                  <td>+1 111-111-111</td>
                  <td>Example@gmail.com</td>
                  <td>
                    <a href="#">View Account</a>
                  </td>
                  <td>
                    <span className="badge bg-secondary">Inactive</span>
                  </td>
                  <td>May 13, 2024</td>
                  <td>May 13, 2024</td>
                  <td>192.22.495</td>
                  <td>
                    <span className="badge bg-success">Active</span>
                  </td>
                </tr>
                <tr>
                  <td>1000</td>
                  <td>Aditya Malviya</td>
                  <td>Chandigarh, India</td>
                  <td>92111</td>
                  <td>USA</td>
                  <td>***********</td>
                  <td>+1 111-111-111</td>
                  <td>Example@gmail.com</td>
                  <td>
                    <a href="#">View Account</a>
                  </td>
                  <td>
                    <span className="badge bg-danger">Blocked</span>
                  </td>
                  <td>May 13, 2024</td>
                  <td>May 13, 2024</td>
                  <td>192.22.495</td>
                  <td>
                    <span className="badge bg-secondary">Inactive</span>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          {/* Pagination */}
          <nav className="mt-3">
            <ul className="pagination justify-content-end">
              <li className="page-item disabled">
                <span className="page-link">&laquo;</span>
              </li>
              <li className="page-item active">
                <span className="page-link">1</span>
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
              <li className="page-item">
                <span className="page-link">...</span>
              </li>
              <li className="page-item">
                <a className="page-link" href="#">
                  30
                </a>
              </li>
              <li className="page-item">
                <a className="page-link" href="#">
                  &raquo;
                </a>
              </li>
            </ul>
          </nav>
        </div>
      </div>
    </section>
  );
}
