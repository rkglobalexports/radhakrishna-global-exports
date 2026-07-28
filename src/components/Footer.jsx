import FadeInSection from "./FadeInSection";
import {
  FaInstagram,
  FaEnvelope,
  FaPhoneAlt,
  FaMapMarkerAlt,
  FaWhatsapp,
  FaClock,
} from "react-icons/fa";

function Footer() {
  return (
    <footer className="bg-gray-900 text-white pt-20 pb-8">
      <FadeInSection>
        <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-4 md:grid-cols-2 gap-12">

          {/* Company */}
          <div>
            <h2 className="text-3xl font-bold text-green-400">
              RadhaKrishna
            </h2>

            <p className="uppercase tracking-[0.4em] text-gray-400 text-xs mt-2">
              Global Exports
            </p>

            <p className="text-gray-400 mt-6 leading-7">
              We export premium-quality green coconuts from India to
              international buyers with a commitment to quality,
              freshness, and long-term business relationships.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-xl font-semibold mb-6 text-white">
              Quick Links
            </h3>

            <ul className="space-y-4 text-gray-400">
              <li><a href="#home" className="hover:text-green-400">Home</a></li>
              <li><a href="#products" className="hover:text-green-400">Products</a></li>
              <li><a href="#about" className="hover:text-green-400">About</a></li>
              <li><a href="#quote" className="hover:text-green-400">Request Quote</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-xl font-semibold mb-6 text-white">
              Contact Us
            </h3>

            <div className="space-y-5 text-gray-400">

              <a
                href="tel:+919391246759"
                className="flex items-center gap-3 hover:text-green-400"
              >
                <FaPhoneAlt />
                +91 9391246759
              </a>

              <a
                href="https://wa.me/919391246759"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 hover:text-green-400"
              >
                <FaWhatsapp />
                WhatsApp Chat
              </a>

              <a
                href="mailto:mvishvasai0107@gmail.com"
                className="flex items-center gap-3 hover:text-green-400"
              >
                <FaEnvelope />
                mvishvasai0107@gmail.com
              </a>

              <div className="flex items-start gap-3">
                <FaMapMarkerAlt className="mt-1" />
                <span>
                  8-97/A, Jaya Ram Nagar<br />
                  Quthbullapur<br />
                  Hyderabad, Telangana - 500055<br />
                  India
                </span>
              </div>

              <div className="flex items-center gap-3">
                <FaClock />
                Mon - Sat | 9:00 AM - 9:00 PM
              </div>

            </div>
          </div>

          {/* Social */}
          <div>
            <h3 className="text-xl font-semibold mb-6 text-white">
              Connect With Us
            </h3>

            <a
              href="https://www.instagram.com/rk_world_export?igsh=ejVubWJjbGNxYmJ1"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 bg-green-700 hover:bg-green-600 px-5 py-3 rounded-full transition"
            >
              <FaInstagram />
              Follow on Instagram
            </a>

            <div className="mt-8 bg-green-900/40 rounded-xl p-5">
              <h4 className="font-semibold text-green-300 mb-2">
                Need Bulk Orders?
              </h4>

              <p className="text-gray-300 text-sm leading-6">
                Contact us directly for container bookings, long-term
                supply contracts, and customized export quotations.
              </p>
            </div>
          </div>

        </div>

        <div className="border-t border-gray-700 mt-16 pt-8 text-center text-gray-500">
          © {new Date().getFullYear()} RadhaKrishna Global Exports. All Rights Reserved.
        </div>
      </FadeInSection>
    </footer>
  );
}

export default Footer;