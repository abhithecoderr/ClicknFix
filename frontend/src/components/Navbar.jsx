import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <>
      {/* ========== TOP NAVBAR (Full for all devices) ========== */}
      <nav className="w-full bg-emerald-950 text-white shadow-lg sticky top-0 z-50">
        <div className="w-full mx-auto px-4 sm:px-6 lg:px-20">
          <div className="flex items-center justify-between h-16">
            {/* Left: Site Name */}
            <div className="flex-shrink-0">
              <Link to="/">
                <span className="font-extrabold text-xl text-white">
                  ClickNFix
                </span>{" "}
              </Link>
            </div>

            {/* Center: Navigation Links (Visible only on desktop) */}
            <div className="hidden md:flex items-center justify-center flex-1 space-x-8">
              <Link
                to="/"
                className="hover:text-emerald-200 transition duration-200 font-medium"
              >
                Home
              </Link>

              <Link
                to="/explore"
                className="hover:text-emerald-200 transition duration-200 font-medium"
              >
                Explore
              </Link>
              <Link
                to="/analytics"
                className="hover:text-emerald-200 transition duration-200 font-medium"
              >
                Analytics
              </Link>
            </div>

            {/* Right: Auth Buttons (Visible only on desktop) */}
            <div className="hidden md:flex items-center space-x-4">
              <button className="hover:bg-emerald-900 px-3 py-1 rounded transition duration-200">
                Login
              </button>
              <button className="bg-emerald-600 hover:bg-emerald-500 text-white px-4 py-1.5 rounded font-medium transition duration-200">
                Sign Up
              </button>
            </div>

            {/* === Mobile: Show Login & Sign Up (No Hamburger) === */}
            {/* On mobile, we rely on the bottom tab bar, so no need for hamburger */}
            {/* Auth buttons are now visible on mobile too */}
            <div className="md:hidden flex items-center space-x-4">
              <button className="text-xs hover:bg-emerald-900 px-2 py-1 rounded transition">
                Login
              </button>
              <button className="bg-emerald-600 hover:bg-emerald-500 text-white text-xs px-3 py-1 rounded font-medium transition">
                Sign Up
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* ========== BOTTOM NAVBAR (Mobile Tab Bar Only) ========== */}
      <nav className="md:hidden bg-emerald-900 text-emerald-100 shadow-inner">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-around h-14">
            <a
              href="#home"
              className="text-sm font-medium hover:text-emerald-50 transition"
            >
              Home
            </a>
            <a
              href="#analytics"
              className="text-sm font-medium hover:text-emerald-50 transition"
            >
              Analytics
            </a>
            <a
              href="#progress"
              className="text-sm font-medium hover:text-emerald-50 transition"
            >
              Progress
            </a>
          </div>
        </div>
      </nav>

      {/* No more mobile dropdown menu — we don’t need it */}
    </>
  );
};

export default Navbar;
