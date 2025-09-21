import React from 'react';
import { Link } from 'react-router-dom';
import { FaSmile, FaCamera } from "react-icons/fa";
// import smile from "../assets/smileee.png";

function Nav() {
  return (
    <nav className="flex justify-between items-center p-4 shadow-xl bg-yellow-100">
      {/* Logo */}
      <Link to="/" className="flex items-center text-yellow-700 text-4xl font-mono gap-2">
      SmilePlease
      </Link>

      {/* Links */}
      <div className="flex gap-6">
        <Link
          to="/cam"
          className="flex items-center gap-1 text-yellow-700 text-2xl hover:text-yellow-600 transition font-mono"
        >
          <FaCamera /> Camera
        </Link>

        <Link
          to="/gallery"
          className="text-yellow-700 text-2xl hover:text-yellow-600 transition font-mono"
        >
          Gallery
        </Link>
      </div>
    </nav>
  );
}

export default Nav;
