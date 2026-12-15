
import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="bg-purple-950 text-white py-10 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">

          {/* Brand */}
          <div>
            <h2 className="text-2xl font-bold text-purple-300">
              ViloPixel
            </h2>

            <p className="text-purple-200/70 mt-4 leading-7">
              Compress your images quickly and easily.
              Reduce file size while maintaining good image quality.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4">
              Quick Links
            </h3>

            <div className="flex flex-col gap-3 text-purple-200/70">
              <Link to="/" className="hover:text-white transition">
                Home
              </Link>

              <Link to="/about" className="hover:text-white transition">
                About
              </Link>

              <Link to="/contact" className="hover:text-white transition">
                Contact
              </Link>
            </div>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-lg font-semibold mb-4">
              Get In Touch
            </h3>

            <p className="text-purple-200/70">
              Have questions or suggestions?
            </p>

            <Link
              to="/contact"
              className="inline-block mt-3 text-purple-300 hover:text-white transition"
            >
              Contact Us →
            </Link>
          </div>
        </div>

        <div className="border-t border-purple-800 mt-10 pt-6 text-center">
          <p className="text-sm text-purple-200/60">
            © {new Date().getFullYear()} ViloPixel. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
