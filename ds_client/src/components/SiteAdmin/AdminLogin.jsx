
import { useState } from "react";
import { useFormik } from "formik";
import * as yup from "yup";
import { useNavigate } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faUser,
  faLock,
  faEye,
  faEyeSlash,
  faShieldAlt,
  faSignInAlt,
} from "@fortawesome/free-solid-svg-icons";

// eslint-disable-next-line react/prop-types
export default function AdminLoginForm({ onLogin }) {
  const navigate = useNavigate();

  const [error, setError] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const API_URL = import.meta.env.VITE_API_URL;

  // Form validation
  const formSchema = yup.object({
    username: yup
      .string()
      .trim()
      .required("Username is required")
      .min(3, "Username must be at least 3 characters"),

    password: yup
      .string()
      .required("Password is required")
      .min(6, "Password must be at least 6 characters"),
  });

  // Formik configuration
  const formik = useFormik({
    initialValues: {
      username: "",
      password: "",
    },

    validationSchema: formSchema,

    onSubmit: async (values) => {
      setError("");

      try {
        const response = await fetch(`${API_URL}/login/`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            username: values.username.trim(),
            password: values.password,
          }),
        });

        if (response.status === 400) {
          throw new Error("Please provide both username and password.");
        }

        if (!response.ok) {
          throw new Error("Invalid username or password. Please try again.");
        }

        const user = await response.json();

        // Update authentication state
        onLogin(user);

        // Navigate to administrator dashboard
        navigate("/dashboard");
      } catch (err) {
        setError(err.message || "Unable to login. Please try again.");
      }
    },
  });

  return (
    <section
      className="animate-swipeUp w-full min-h-[75vh]
      bg-gray-100 flex items-center justify-center
      px-4 py-12 sm:px-6 lg:px-8 -mt-3 -mb-3 rounded-lg"
    >
      <div className="w-full max-w-md">
        {/* Login Card */}
        <div
          className="bg-white rounded-3xl
          shadow-xl border border-slate-100
          overflow-hidden"
        >
          {/* Orange Top Accent */}
          <div
            className="h-2 bg-gradient-to-r
            from-orange-400 via-orange-500 to-orange-600"
          ></div>

          <div className="p-7 sm:p-10">
            {/* Heading */}
            <div className="text-center mb-9">
              <div
                className="w-20 h-20 mx-auto mb-5
                flex items-center justify-center
                rounded-2xl bg-orange-50
                text-orange-500 text-4xl"
              >
                <FontAwesomeIcon icon={faShieldAlt} />
              </div>

              <span
                className="text-orange-600
                text-xs font-bold tracking-[0.2em] uppercase"
              >
                Administrator Access
              </span>

              <h2
                className="text-3xl font-extrabold
                text-slate-800 mt-3 mb-3"
              >
                Welcome Back!
              </h2>

              <p
                className="text-slate-500 text-sm
                leading-relaxed"
              >
                Please sign in using your administrator credentials to access
                your dashboard.
              </p>
            </div>

            {/* Login Form */}
            <form onSubmit={formik.handleSubmit}>
              {/* Username */}
              <div className="mb-6">
                <label
                  htmlFor="username"
                  className="block text-sm font-semibold
                    text-slate-700 mb-2"
                >
                  Username
                </label>

                <div
                  className={`flex items-center
                  border rounded-xl px-4
                  bg-slate-50 transition-all duration-300
                  ${
                    formik.touched.username && formik.errors.username
                      ? "border-red-400 ring-2 ring-red-50"
                      : "border-slate-200 focus-within:border-orange-500 focus-within:ring-2 focus-within:ring-orange-100"
                  }`}
                >
                  <FontAwesomeIcon icon={faUser} className="text-slate-400" />

                  <input
                    id="username"
                    name="username"
                    type="text"
                    autoComplete="username"
                    placeholder="Enter your username"
                    value={formik.values.username}
                    onChange={(e) => {
                      setError("");
                      formik.handleChange(e);
                    }}
                    onBlur={formik.handleBlur}
                    className="w-full bg-transparent
                      outline-none border-none
                      px-3 py-3.5 text-slate-700
                      placeholder:text-slate-400"
                  />
                </div>

                {formik.touched.username && formik.errors.username && (
                  <p className="text-red-500 text-xs mt-2">
                    {formik.errors.username}
                  </p>
                )}
              </div>

              {/* Password */}
              <div className="mb-6">
                <label
                  htmlFor="password"
                  className="block text-sm font-semibold
                    text-slate-700 mb-2"
                >
                  Password
                </label>

                <div
                  className={`flex items-center
                  border rounded-xl px-4
                  bg-slate-50 transition-all duration-300
                  ${
                    formik.touched.password && formik.errors.password
                      ? "border-red-400 ring-2 ring-red-50"
                      : "border-slate-200 focus-within:border-orange-500 focus-within:ring-2 focus-within:ring-orange-100"
                  }`}
                >
                  <FontAwesomeIcon icon={faLock} className="text-slate-400" />

                  <input
                    id="password"
                    name="password"
                    type={showPassword ? "text" : "password"}
                    autoComplete="current-password"
                    placeholder="Enter your password"
                    value={formik.values.password}
                    onChange={(e) => {
                      setError("");
                      formik.handleChange(e);
                    }}
                    onBlur={formik.handleBlur}
                    className="w-full bg-transparent
                      outline-none border-none
                      px-3 py-3.5 text-slate-700
                      placeholder:text-slate-400"
                  />

                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="text-slate-400
                      hover:text-orange-500
                      transition-colors"
                    aria-label={
                      showPassword ? "Hide password" : "Show password"
                    }
                  >
                    <FontAwesomeIcon icon={showPassword ? faEyeSlash : faEye} />
                  </button>
                </div>

                {formik.touched.password && formik.errors.password && (
                  <p className="text-red-500 text-xs mt-2">
                    {formik.errors.password}
                  </p>
                )}
              </div>

              {/* Authentication Error */}
              {error && (
                <div
                  className="flex items-start gap-3
                  bg-red-50 border border-red-100
                  text-red-600 rounded-xl
                  p-4 mb-6 text-sm"
                >
                  <FontAwesomeIcon icon={faShieldAlt} className="mt-0.5" />

                  <p>{error}</p>
                </div>
              )}

              {/* Login Button */}
              <button
                type="submit"
                disabled={formik.isSubmitting}
                className="w-full flex items-center
                  justify-center gap-3
                  bg-orange-500 hover:bg-orange-600
                  disabled:opacity-60
                  disabled:cursor-not-allowed
                  text-white font-bold
                  py-3.5 px-6 rounded-xl
                  shadow-md hover:shadow-lg
                  transition-all duration-300"
              >
                <FontAwesomeIcon icon={faSignInAlt} />

                {formik.isSubmitting ? "Signing In..." : "Sign In"}
              </button>
            </form>

            {/* Security Footer */}
            <div
              className="mt-8 pt-6
              border-t border-slate-100"
            >
              <div
                className="flex items-center
                justify-center gap-2 text-slate-400"
              >
                <FontAwesomeIcon icon={faShieldAlt} />

                <span className="text-xs font-medium">
                  Secure Administrator Access
                </span>
              </div>

              <p
                className="text-center
                text-xs text-slate-400 mt-3"
              >
                Authorized personnel only.
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Copyright */}
        {/* <p
          className="text-center text-xs
          text-slate-400 mt-6"
        >
          © {new Date().getFullYear()} All Rights Reserved.
        </p> */}
      </div>
    </section>
  );
}
