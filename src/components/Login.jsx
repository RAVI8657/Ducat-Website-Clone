import React from "react";
import Footer from "./Footer";

function Login() {
  return (
    <div>
    <div
      className="min-vh-100 d-flex align-items-center justify-content-center"
      style={{ backgroundColor: "#f5f5f5" }}
    >
      <div className="container text-center d-flex justify-content-center">
        <div className="row">

          <div className="col-xxl-12">

            <div className="card border-0 shadow-lg rounded-4">

              {/* Header */}
              <div className="card-body p-5">

                <div className="text-center mb-4">

                  <h1
                    className="fw-bold"
                    style={{ color: "#f97316" }}
                  >
                    DUCAT
                  </h1>

                  <h4 className="fw-semibold mt-3">
                    Welcome Back!
                  </h4>

                  <p className="text-secondary">
                    Login to continue your learning journey
                  </p>

                </div>

                {/* Email */}
                <div className="mb-3">
                  <label className="form-label fw-semibold">
                    Email Address
                  </label>

                  <input
                    type="email"
                    className="form-control form-control-lg"
                    placeholder="Enter your email"
                  />
                </div>

                {/* Password */}
                <div className="mb-3">
                  <label className="form-label fw-semibold">
                    Password
                  </label>

                  <input
                    type="password"
                    className="form-control form-control-lg"
                    placeholder="Enter your password"
                  />
                </div>

                {/* Remember + Forgot */}
                <div className="d-flex justify-content-between align-items-center mb-4">

                  <div className="form-check">
                    <input
                      className="form-check-input"
                      type="checkbox"
                      id="remember"
                    />

                    <label
                      className="form-check-label text-secondary"
                      htmlFor="remember"
                    >
                      Remember me
                    </label>
                  </div>

                  <a
                    href="#"
                    className="text-decoration-none"
                    style={{ color: "#f97316" }}
                  >
                    Forgot Password?
                  </a>

                </div>

                {/* Login Button */}
                <button
                  className="btn btn-lg w-100 text-white fw-semibold"
                  style={{ backgroundColor: "#f97316" }}
                >
                  Login
                </button>

                {/* Register */}
                <p className="text-center text-secondary mt-4 mb-0">
                  Don't have an account?{" "}

                  <a
                    href="#"
                    className="fw-semibold text-decoration-none"
                    style={{ color: "#f97316" }}
                  >
                    Register Now
                  </a>
                </p>

              </div>

            </div>

          </div>

        </div>
      </div>
    </div>
    <Footer/>
    </div>
  );
}

export default Login;