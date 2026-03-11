import Google from "../assets/google.svg";
import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";

export default function Signin() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { id, value } = e.target;
    if (id === "email") {
      setEmail(value);
    } else if (id === "password") {
      setPassword(value);
    }
  };

  const handleSubmit = (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (email && password) {
    //   go to dashboard
      navigate("/dashboard");
    }
  };

  return (
    <div className="container">
      <div className="row justify-content-center">
        <div className="col col-4">
          <div className="card mt-5 shadow rounded-4 px-3">
            <div className="card-body">
              <h1 className="card-title text-center fw-bold">Sign In</h1>
              <form onSubmit={handleSubmit}>
                <div className="mb-3 ">
                  <label htmlFor="email" className=" form-label">
                    Email:
                  </label>
                  <input
                    onChange={handleInput}
                    className=" form-control"
                    type="email"
                    placeholder="juan@gmail.com"
                    id="email"
                    required
                  />
                </div>
                <div className="mb-3 ">
                  <label htmlFor="password" className=" form-label">
                    Password:
                  </label>
                  <input
                  onChange={handleInput}
                    className=" form-control"
                    type="password"
                    placeholder="Enter your password"
                    id="password"
                    required
                  />
                </div>
                <button type="submit" className="btn btn-primary w-100">
                  Sign In
                </button>
              </form>
              <p className="text-center">or</p>
              <div className=" mb-3">
                <button className="btn btn-outline-dark w-100 d-flex align-items-center justify-content-center gap-2">
                  <img
                    src={Google}
                    alt="Google"
                    width={20}
                    className="img-fluid"
                  />
                  Sign in with Google
                </button>
              </div>
              <div>
                <p className="text-center">
                  Don't have an account? <Link to="/signup">Sign up</Link>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
