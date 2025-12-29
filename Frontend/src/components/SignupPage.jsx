import React, { useState, useCallback, useEffect } from "react";
import axios from "axios";
import { motion, AnimatePresence } from "framer-motion";
import {
  Check,
  Eye,
  EyeOff,
  Info,
  CheckCircle,
  ArrowRight,
  Sparkles,
  AlertTriangle,
  Clock,
  Copy,
  MailCheck,
} from "lucide-react";
import { FcGoogle } from "react-icons/fc";

const scrollbarStyles = `
  ::-webkit-scrollbar {
    width: 8px;
    height: 8px;
  }
  
  ::-webkit-scrollbar-track {
    background: #1f2937; /* gray-800 */
    border-radius: 10px;
  }
  
  ::-webkit-scrollbar-thumb {
    background: #4b5563; /* gray-600 */
    border-radius: 10px;
  }
  
  ::-webkit-scrollbar-thumb:hover {
    background: #6b7280; /* gray-500 */
  }
  
  * {
    scrollbar-width: thin;
    scrollbar-color: #4b5563 #1f2937; 
  }
`;

const SignupPage = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    mobileNo: "",
    username: "",
    password: "",
    confirmPassword: "",
  });

  const [uiState, setUiState] = useState({
    showPassword: false,
    showSuccessModal: false,
    activeField: null,
    loading: false,
    globalError: null,
    calendarStatusMessage: "",
    emailVerified: false,
    verificationInProgress: false,
  });

  const [googleAuth, setGoogleAuth] = useState({
    accessToken: null,
    refreshToken: null,
    googleId: null,
    tokenExpiryDate: null,
  });

  const [errors, setErrors] = useState({});
  const [copied, setCopied] = useState(false);

  const inputVariants = {
    initial: {
      opacity: 0,
      x: -20,
      scale: 0.95,
    },
    animate: (index) => ({
      opacity: 1,
      x: 0,
      scale: 1,
      transition: {
        delay: index * 0.1,
        type: "spring",
        stiffness: 300,
      },
    }),
    hover: {
      scale: 1.02,
      boxShadow: "0 0 15px rgba(99, 102, 241, 0.4)",
    },
  };

  const backgroundVariants = {
    initial: {
      backgroundPosition: "0% 50%",
      backgroundSize: "200% 200%",
    },
    animate: {
      backgroundPosition: ["0% 50%", "100% 50%"],
      transition: {
        duration: 5,
        repeat: Infinity,
        ease: "linear",
      },
    },
  };

  useEffect(() => {
    const handleEmailVerification = async (event) => {
      const { success, userData, message } = event.data;

      setUiState((prev) => ({
        ...prev,
        verificationInProgress: false,
      }));

      if (success && userData) {
        // Auto-register/login with Google
        try {
          setUiState((prev) => ({ ...prev, loading: true }));
          const backendUrl =
            import.meta.env.VITE_BACKEND || "http://localhost:5000";

          // Create consistent username and password for Google users
          const googleUsername = userData.email
            .split("@")[0]
            .replace(/[^a-zA-Z0-9]/g, "");
          const googlePassword = "google_auth_" + userData.googleId;

          // Try to register with Google data
          const response = await axios.post(`${backendUrl}/register`, {
            name: userData.name || userData.email.split("@")[0],
            email: userData.email,
            mobileNo: "",
            username: googleUsername,
            password: googlePassword,
            prompt: "",
            google: {
              id: userData.googleId,
              accessToken: userData.accessToken,
              refreshToken: userData.refreshToken,
              tokenExpiryDate: userData.tokenExpiryDate,
            },
          });

          localStorage.setItem("userId", response.data.userId);
          localStorage.setItem("userPlan", response.data.plan || "free");

          alert("Registration & Login Successful with Google!");
          window.location.href = "/dashboard";
        } catch (error) {
          // If registration fails (user might already exist), try login
          if (
            error.response?.status === 400 &&
            error.response?.data?.message?.includes("already")
          ) {
            try {
              const googleUsername = userData.email
                .split("@")[0]
                .replace(/[^a-zA-Z0-9]/g, "");
              const googlePassword = "google_auth_" + userData.googleId;

              const loginResponse = await axios.post(`${backendUrl}/login`, {
                username: googleUsername,
                password: googlePassword,
              });

              localStorage.setItem("userId", loginResponse.data.userId);
              localStorage.setItem("userPlan", loginResponse.data.plan);

              alert("Login Successful with Google!");
              window.location.href = "/dashboard";
            } catch (loginError) {
              setUiState((prev) => ({
                ...prev,
                loading: false,
                globalError:
                  "Google account exists but password mismatch. Please use manual login or contact support.",
              }));
            }
          } else {
            setUiState((prev) => ({
              ...prev,
              loading: false,
              globalError:
                error.response?.data?.message ||
                "Registration failed. Please try again.",
            }));
          }
        }
      } else {
        setUiState((prev) => ({
          ...prev,
          globalError: message || "Email verification failed",
        }));
      }
    };

    window.addEventListener("message", handleEmailVerification);

    return () => {
      window.removeEventListener("message", handleEmailVerification);
    };
  }, []);

  const validateForm = useCallback(() => {
    const newErrors = {};
    const validationRules = {
      name: (value) => !value.trim() && "Name is required",
      email: (value) => {
        if (uiState.emailVerified) return false;
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return !value.trim()
          ? "Email is required (or use Google Sign-In)"
          : !emailRegex.test(value)
          ? "Invalid email format"
          : false;
      },
      mobileNo: (value) => {
        const mobileRegex = /^[0-9]{10}$/;
        return !value.trim()
          ? false // Mobile is optional
          : !mobileRegex.test(value)
          ? "Invalid mobile number (10 digits)"
          : false;
      },
      username: (value) => {
        const usernameRegex = /^[^\s]+$/;
        return !value.trim()
          ? "Username is required"
          : value.length < 4
          ? "Username must be at least 4 characters"
          : !usernameRegex.test(value)
          ? "Username cannot contain spaces"
          : false;
      },
      password: (value) => {
        return !value
          ? "Password is required"
          : value.length < 8
          ? "Password must be at least 8 characters"
          : false;
      },
      confirmPassword: (value) => {
        return value !== formData.password ? "Passwords do not match" : false;
      },
    };

    Object.keys(validationRules).forEach((field) => {
      const errorMessage = validationRules[field](formData[field]);
      if (errorMessage) newErrors[field] = errorMessage;
    });

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  }, [formData, uiState.emailVerified]);

  const handleChange = (e) => {
    const { name, value } = e.target;

    if (name === "email" && uiState.emailVerified) {
      setUiState((prev) => ({ ...prev, emailVerified: false }));
    }

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    if (errors[name]) {
      setErrors((prev) => {
        const newErrors = { ...prev };
        delete newErrors[name];
        return newErrors;
      });
    }
  };

  const handleGoogleSignIn = () => {
    setUiState((prev) => ({
      ...prev,
      verificationInProgress: true,
      globalError: null,
    }));

    const backendUrl = import.meta.env.VITE_BACKEND || "http://localhost:5000";
    const popup = window.open(
      `${backendUrl}/user/verify-email`,
      "GoogleEmailVerification",
      "width=500,height=600"
    );
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setUiState((prev) => ({ ...prev, globalError: null, loading: true }));

    // Email verification is optional for testing
    // if (!uiState.emailVerified) {
    //   setUiState(prev => ({
    //     ...prev,
    //     globalError: "Please verify your email with Google first",
    //     loading: false
    //   }));
    //   return;
    // }

    if (validateForm()) {
      try {
        const backendUrl =
          import.meta.env.VITE_BACKEND || "http://localhost:5000";
        const response = await axios.post(`${backendUrl}/register`, {
          name: formData.name,
          email: formData.email,
          mobileNo: formData.mobileNo,
          username: formData.username,
          password: formData.password,
          prompt: "",
          google: googleAuth.googleId
            ? {
                id: googleAuth.googleId,
                accessToken: googleAuth.accessToken,
                refreshToken: googleAuth.refreshToken,
                tokenExpiryDate: googleAuth.tokenExpiryDate,
              }
            : undefined,
        });

        setUiState((prev) => ({
          ...prev,
          loading: false,
          showSuccessModal: true,
          calendarStatusMessage: googleAuth.googleId
            ? "Google Sign-In & Calendar Access Successful! ✅"
            : "Registration Successful! ✅",
        }));
      } catch (error) {
        setUiState((prev) => ({
          ...prev,
          globalError: error.response?.data?.message || "Registration failed",
          loading: false,
        }));
      }
    } else {
      setUiState((prev) => ({ ...prev, loading: false }));
    }
  };

  const openGeminiKeyGuide = () => {
    window.open("https://aistudio.google.com/apikey", "_blank");
  };

  const handleRedirectToContent = () => {
    const frontendUrl =
      import.meta.env.VITE_FRONTEND || "http://localhost:5173";
    window.open(`${frontendUrl}/home/${formData.username}`, "_blank");
  };

  const renderInputField = (field, index) => {
    const fieldConfig = {
      name: { label: "Full Name", type: "text" },
      email: { label: "Email Address", type: "email", special: "email-verify" },
      mobileNo: { label: "Mobile Number", type: "tel" },
      username: { label: "Unique Username", type: "text" },
      password: {
        label: "Password",
        type: uiState.showPassword ? "text" : "password",
      },
      confirmPassword: {
        label: "Confirm Password",
        type: uiState.showPassword ? "text" : "password",
      },
    };

    return (
      <motion.div
        key={field}
        custom={index}
        variants={inputVariants}
        initial="initial"
        animate="animate"
        whileHover="hover"
      >
        <div className="relative">
          <input
            type={fieldConfig[field].type}
            name={field}
            placeholder={fieldConfig[field].label}
            value={formData[field]}
            onChange={handleChange}
            disabled={field === "email" && uiState.emailVerified}
            onFocus={() =>
              setUiState((prev) => ({ ...prev, activeField: field }))
            }
            onBlur={() =>
              setUiState((prev) => ({ ...prev, activeField: null }))
            }
            className={`w-full p-3 rounded-lg 
              ${
                field === "email" && uiState.emailVerified
                  ? "bg-green-900/30 border-green-500/50"
                  : ""
              }
              ${
                uiState.activeField === field
                  ? "ring-2 ring-purple-500/70 bg-gray-700/70"
                  : "bg-gray-700/50"
              }
              ${
                errors[field]
                  ? "border-2 border-red-500"
                  : field === "email" && uiState.emailVerified
                  ? "border-2 border-green-500"
                  : "border-transparent"
              }
              transition-all duration-300 ease-in-out text-sm md:text-base`}
          />

          {field === "password" && (
            <button
              type="button"
              onClick={() =>
                setUiState((prev) => ({
                  ...prev,
                  showPassword: !prev.showPassword,
                }))
              }
              className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400"
            >
              {uiState.showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>
          )}
        </div>

        {errors[field] && (
          <motion.p
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-red-400 text-xs md:text-sm mt-1 pl-2 flex items-center"
          >
            <AlertTriangle size={14} className="mr-1" /> {errors[field]}
          </motion.p>
        )}
      </motion.div>
    );
  };

  return (
    <div className="flex items-center justify-center min-h-screen p-4 bg-gray-900">
      <style>{scrollbarStyles}</style>

      <motion.div
        initial="initial"
        animate="animate"
        variants={backgroundVariants}
        className="w-full max-w-4xl h-auto max-h-[85vh] md:max-h-[90vh] overflow-auto rounded-xl 
          bg-gradient-to-br from-gray-900 via-black to-indigo-900 
          text-white p-4 relative shadow-2xl custom-scrollbar"
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ type: "spring", stiffness: 200, damping: 20 }}
          className="w-full max-w-lg mx-auto bg-gray-800/60 backdrop-blur-xl rounded-xl p-4 md:p-6 
            shadow-xl border border-purple-500/20 relative"
        >
          <motion.div
            animate={{
              rotate: 360,
              scale: [1, 1.2, 1],
              opacity: [0.5, 1, 0.5],
            }}
            transition={{
              duration: 5,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="absolute top-5 right-2 text-purple-400"
          >
            <Sparkles size={18} />
          </motion.div>

          <h2
            className="text-2xl md:text-3xl font-bold text-center mb-4 bg-clip-text text-transparent 
            bg-gradient-to-r from-blue-500 to-purple-600 tracking-wider"
          >
            Create Account
          </h2>

          {uiState.globalError && (
            <div className="bg-red-500/20 border border-red-500 p-2 rounded-lg mb-3 flex items-center">
              <AlertTriangle
                className="mr-2 text-red-500 flex-shrink-0"
                size={16}
              />
              <p className="text-red-300 text-xs md:text-sm">
                {uiState.globalError}
              </p>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-3">
            {/* Google Sign In Button */}
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-blue-900/20 dark:to-indigo-900/20 p-4 rounded-xl border-2 border-blue-200 dark:border-blue-700 mb-4"
            >
              <p className="text-gray-700 dark:text-gray-300 text-sm font-medium mb-3 text-center">
                ⚡ Quick Sign Up with Google (Recommended)
              </p>
              <motion.button
                type="button"
                onClick={handleGoogleSignIn}
                disabled={
                  uiState.verificationInProgress || uiState.emailVerified
                }
                whileHover={{
                  scale: 1.02,
                  boxShadow: "0 4px 12px rgba(0,0,0,0.15)",
                }}
                whileTap={{ scale: 0.98 }}
                className={`w-full py-3 px-4 ${
                  uiState.emailVerified
                    ? "bg-green-50 dark:bg-green-900/30 border-green-500 text-green-700 dark:text-green-400"
                    : "bg-white dark:bg-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600 text-gray-800 dark:text-gray-200"
                } font-semibold rounded-lg flex items-center justify-center gap-3 transition-all shadow-md border-2 ${
                  uiState.emailVerified
                    ? "border-green-500"
                    : "border-gray-300 dark:border-gray-600"
                }`}
              >
                {uiState.emailVerified ? (
                  <>
                    <CheckCircle
                      className="text-green-600 dark:text-green-400"
                      size={24}
                    />
                    <span>Signed in with Google ✓</span>
                  </>
                ) : (
                  <>
                    <FcGoogle size={28} />
                    <span className="text-base">
                      {uiState.verificationInProgress
                        ? "Connecting to Google..."
                        : "Continue with Google"}
                    </span>
                  </>
                )}
              </motion.button>
              {uiState.emailVerified && (
                <motion.p
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="text-green-700 dark:text-green-400 text-xs text-center mt-2 flex items-center justify-center gap-1"
                >
                  <MailCheck size={14} />
                  Email verified: {formData.email}
                </motion.p>
              )}
            </motion.div>

            {/* Divider */}
            <div className="flex items-center gap-3 my-4">
              <div className="flex-1 h-px bg-gradient-to-r from-transparent via-gray-600 to-transparent"></div>
              <span className="text-gray-400 text-sm font-medium">
                or continue manually
              </span>
              <div className="flex-1 h-px bg-gradient-to-r from-transparent via-gray-600 to-transparent"></div>
            </div>

            {[
              "name",
              "email",
              "mobileNo",
              "username",
              "password",
              "confirmPassword",
            ].map(renderInputField)}

            <motion.button
              whileHover={{
                scale: 1.03,
                boxShadow: "0 0 15px rgba(99, 102, 241, 0.5)",
              }}
              whileTap={{ scale: 0.97 }}
              disabled={uiState.loading}
              className="w-full p-2.5 rounded-lg bg-gradient-to-r from-blue-600 to-purple-600 
              font-bold text-sm md:text-base
              hover:from-blue-700 hover:to-purple-700 
              disabled:opacity-50 disabled:cursor-not-allowed
              transition-all duration-300 ease-in-out
              flex items-center justify-center space-x-2 mt-2"
            >
              {uiState.loading ? "Processing..." : "Create Account"}
              {!uiState.loading && <ArrowRight size={16} />}
            </motion.button>
          </form>
        </motion.div>
      </motion.div>

      <AnimatePresence>
        {uiState.showSuccessModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              className="bg-gray-800 rounded-xl p-6 max-w-md w-full border border-green-500/40 shadow-xl shadow-green-500/10"
            >
              <div className="text-center mb-4">
                <div className="inline-block p-3 bg-green-500/20 rounded-full mb-3">
                  <CheckCircle size={40} className="text-green-500" />
                </div>
                <h3 className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-green-400 to-teal-500">
                  Registration Successful!
                </h3>
                <p className="text-gray-300 mt-2">
                  Your account has been created successfully.
                </p>
              </div>

              {uiState.emailVerified && (
                <div className="bg-gray-700/50 p-3 rounded-lg mb-4">
                  <div className="flex items-center mb-2">
                    <MailCheck size={16} className="text-green-400 mr-2" />
                    <h4 className="font-semibold text-green-400">
                      Email Verification
                    </h4>
                  </div>
                  <p className="text-sm text-gray-300">
                    Your email has been verified with Google successfully.
                  </p>
                </div>
              )}

              <div className="bg-gray-700/50 p-3 rounded-lg mb-4">
                <div className="flex items-center mb-2">
                  <CheckCircle size={16} className="text-blue-400 mr-2" />
                  <h4 className="font-semibold text-blue-400">
                    {uiState.emailVerified
                      ? "Google Calendar Access"
                      : "Account Status"}
                  </h4>
                </div>
                <p className="text-sm text-gray-300">
                  {uiState.calendarStatusMessage}
                </p>
              </div>

              <div className="flex justify-center">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.97 }}
                  onClick={handleRedirectToContent}
                  className="px-6 py-2 bg-gradient-to-r from-green-500 to-teal-500 
                    rounded-lg font-bold flex items-center"
                >
                  Continue to Dashboard
                  <ArrowRight size={18} className="ml-2" />
                </motion.button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default SignupPage;
