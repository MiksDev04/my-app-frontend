import { Link } from "react-router-dom";

export default function Signup() {
  return (
    <div className="container">
      <div className="row justify-content-center">
        <div className="col col-4">
          <div className="card mt-5 shadow rounded-4 px-3">
            <div className="card-body">
              <h1 className="card-title text-center fw-bold">Sign Up</h1>
              <form>
                <div className="mb-3 ">
                  <label htmlFor="email" className=" form-label">
                    Email:
                  </label>
                  <input
                    className=" form-control"
                    type="email"
                    placeholder="juan@gmail.com"
                    id="email"
                    required
                  />
                </div>
                <div className="mb-3 ">
                  <label htmlFor="username" className=" form-label">
                    Username:
                  </label>
                  <input
                    className=" form-control"
                    type="text"
                    placeholder="Juan1234"
                    id="username"
                    required
                  />
                </div>
                <div className="mb-3 ">
                  <label htmlFor="password" className=" form-label">
                    Password:
                  </label>
                  <input
                    className=" form-control"
                    type="password"
                    placeholder="Enter your password"
                    id="password"
                    required
                  />
                </div>
                <div className="mb-3 ">
                  <label htmlFor="confirm-password" className=" form-label">
                    Confirm Password:
                  </label>
                  <input
                    className=" form-control"
                    type="confirm-password"
                    placeholder="Confirm your password"
                    id="confirm-password"
                    required
                  />
                </div>
                <button type="submit" className="btn btn-primary w-100">
                  Sign Up
                </button>
              </form>
              <p className="text-center">or</p>

              <div>
                <p className="text-center">
                  Already have an account? <Link to="/signin">Sign In</Link>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
