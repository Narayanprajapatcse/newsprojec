import { useState } from "react";
import { Mail, Lock, User, ArrowRight } from "lucide-react";

export default function Auth() {
  const [isLogin, setIsLogin] = useState(true);

  const handleSubmit = (e) => {
    e.preventDefault();
    // Handle auth logic here
    console.log(isLogin ? "Login" : "Signup");
  };

  return (
    <div className="min-h-screen bg-linear-to-br from-[#020617] to-[#0B1220] flex items-center justify-center px-4">
      {/* Main Container */}
      <div className="w-full max-w-5xl bg-[#0f172a]/50 backdrop-blur-xl rounded-2xl border border-gray-800/60 shadow-2xl overflow-hidden">
        <div className="flex min-h-150">
          {/* Left Side - Image & Message (Slides based on active state) */}
          <div
            className={`hidden lg:flex lg:w-1/2 bg-linear-to-br from-blue-600 to-purple-600 
                        flex-col justify-between p-10 transition-all duration-500 ease-in-out
                        ${isLogin ? "translate-x-0" : "translate-x-full"}`}
          >
            <div>
              <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center mb-8">
                <span className="text-white text-2xl font-bold">N</span>
              </div>
              <h2 className="text-3xl font-bold text-white mb-4">
                {isLogin ? "Welcome Back!" : "Join NewsFlow Today"}
              </h2>
              <p className="text-white/80 text-lg leading-relaxed">
                {isLogin
                  ? "Stay updated with the latest news, personalized for you. Login to continue your journey."
                  : "Create an account to get personalized news, save articles, and never miss important updates."}
              </p>
            </div>

            {/* Decorative Image */}
            <div className="flex justify-center">
              <img
                src={`https://picsum.photos/seed/${isLogin ? "login" : "signup"}/300/200`}
                alt="Illustration"
                className="rounded-xl shadow-2xl w-full max-w-sm"
              />
            </div>

            <div className="text-white/60 text-sm">
              <p>© 2026 NewsFlow. All rights reserved.</p>
            </div>
          </div>

          {/* Right Side - Form (Slides based on active state) */}
          <div
            className={`w-full lg:w-1/2 p-8 transition-all duration-500 ease-in-out
                          ${isLogin ? "lg:translate-x-0" : "lg:-translate-x-full"}`}
          >
            {/* Header */}
            <div className="text-center mb-8 lg:text-left">
              <h2 className="text-3xl font-bold text-white mb-2">
                {isLogin ? "Welcome back" : "Create account"}
              </h2>
              <p className="text-gray-400">
                {isLogin
                  ? "Login to access your personalized feed"
                  : "Sign up to start your news journey"}
              </p>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-4">
              {!isLogin && (
                <div className="relative">
                  <User className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500 w-5 h-5" />
                  <input
                    type="text"
                    placeholder="Full Name"
                    required
                    className="w-full pl-10 pr-4 py-3 rounded-xl bg-[#020617] border border-gray-800 
                             text-white placeholder-gray-500 focus:outline-none focus:ring-2 
                             focus:ring-blue-500/40 focus:border-transparent transition"
                  />
                </div>
              )}

              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500 w-5 h-5" />
                <input
                  type="email"
                  placeholder="Email address"
                  required
                  className="w-full pl-10 pr-4 py-3 rounded-xl bg-[#020617] border border-gray-800 
                           text-white placeholder-gray-500 focus:outline-none focus:ring-2 
                           focus:ring-blue-500/40 focus:border-transparent transition"
                />
              </div>

              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500 w-5 h-5" />
                <input
                  type="password"
                  placeholder="Password"
                  required
                  className="w-full pl-10 pr-4 py-3 rounded-xl bg-[#020617] border border-gray-800 
                           text-white placeholder-gray-500 focus:outline-none focus:ring-2 
                           focus:ring-blue-500/40 focus:border-transparent transition"
                />
              </div>

              {isLogin && (
                <div className="text-right">
                  <a href="#" className="text-sm text-blue-400 hover:underline">
                    Forgot password?
                  </a>
                </div>
              )}

              <button
                type="submit"
                className="w-full py-3 rounded-xl bg-blue-600 hover:bg-blue-700 
                         transition-all duration-300 hover:scale-[1.02] active:scale-95 
                         font-medium text-white flex items-center justify-center gap-2 group"
              >
                {isLogin ? "Login" : "Sign Up"}
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition" />
              </button>
            </form>

            {/* Divider */}
            <div className="flex items-center my-6">
              <div className="flex-1 h-px bg-gray-800" />
              <span className="px-3 text-gray-500 text-sm">
                or continue with
              </span>
              <div className="flex-1 h-px bg-gray-800" />
            </div>

            {/* Social Login */}
            <button
              className="w-full py-3 rounded-xl bg-[#1e293b] hover:bg-[#273449] 
                             transition-all duration-300 flex items-center justify-center gap-2"
            >
              <svg className="w-5 h-5" viewBox="0 0 24 24">
                <path
                  fill="#fff"
                  d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                />
                <path
                  fill="#fff"
                  d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                />
                <path
                  fill="#fff"
                  d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                />
                <path
                  fill="#fff"
                  d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                />
              </svg>
              <span>Google</span>
            </button>

            {/* Toggle Link */}
            <p className="text-sm text-gray-400 mt-6 text-center">
              {isLogin ? "Don't have an account?" : "Already have an account?"}
              <button
                onClick={() => setIsLogin(!isLogin)}
                className="ml-1 text-blue-400 hover:text-blue-300 hover:underline transition"
              >
                {isLogin ? "Sign up" : "Login"}
              </button>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
