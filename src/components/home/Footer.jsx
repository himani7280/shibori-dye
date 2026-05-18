import {
  FaFacebookF,
  FaInstagram,
  FaTwitter,
  FaYoutube,
  FaArrowRight,
} from "react-icons/fa";
import logo from '../../assets/bs logo.png';

const Footer = () => {
  return (
    <footer className="bg-[#a9804f]/80 shadow-3xl relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 xl:px-12 py-12 md:py-16 relative z-10">

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-10 lg:gap-8 xl:gap-12 border-b border-[#14264c]/20 pb-10 md:pb-12">

          {/* Brand */}
          <div className="text-left">
            <img src={logo} alt="logo" className='h-28 sm:h-32 w-auto py-2' />

            <p className="mt-4 sm:mt-5 text-[#14264c] leading-relaxed text-sm">
              Premium dyeing artistry inspired by creativity, elegance, and
              modern fashion trends. Bringing colors to life beautifully.
            </p>

            {/* Social Icons */}
            <div className="flex items-center gap-3 sm:gap-4 mt-6 sm:mt-7">
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-[#14264c]/15 backdrop-blur-md border border-[#14264c]/20 flex items-center justify-center cursor-pointer transition-all duration-300 text-[#14264c] hover:bg-[#14264c] hover:text-[#a9804f] hover:-translate-y-1"
              >
                <FaFacebookF size={14} />
              </a>
              <a
                href="https://www.instagram.com/bakhiya_shibori"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-[#14264c]/15 backdrop-blur-md border border-[#14264c]/20 flex items-center justify-center cursor-pointer transition-all duration-300 text-[#14264c] hover:bg-[#14264c] hover:text-[#a9804f] hover:-translate-y-1"
              >
                <FaInstagram size={14} />
              </a>
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-[#14264c]/15 backdrop-blur-md border border-[#14264c]/20 flex items-center justify-center cursor-pointer transition-all duration-300 text-[#14264c] hover:bg-[#14264c] hover:text-[#a9804f] hover:-translate-y-1"
              >
                <FaTwitter size={14} />
              </a>
              <a
                href="https://youtube.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-[#14264c]/15 backdrop-blur-md border border-[#14264c]/20 flex items-center justify-center cursor-pointer transition-all duration-300 text-[#14264c] hover:bg-[#14264c] hover:text-[#a9804f] hover:-translate-y-1"
              >
                <FaYoutube size={14} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="text-left">
            <h3 className="text-xl sm:text-2xl font-semibold text-[#14264c] mb-4 sm:mb-6">
              Quick Links
            </h3>

            <ul className="space-y-3 sm:space-y-4 text-sm">
              {[
                { name: "Home", link: "/" },
                { name: "About", link: "/#about" },
                { name: "Services", link: "/#service" },
                { name: "Gallery", link: "/#gallery" },
                { name: "Contact", link: "/#contact" },
              ].map((item, index) => (
                <li key={index}>
                  <a
                    href={item.link}
                    className="cursor-pointer text-[#14264c] hover:translate-x-2 transition-all duration-300 flex items-center gap-2 group"
                  >
                    <FaArrowRight className="opacity-0 group-hover:opacity-100 transition duration-300 text-xs" />
                    {item.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div className="text-left">
            <h3 className="text-xl sm:text-2xl font-semibold text-[#14264c] mb-4 sm:mb-6">
              Our Services
            </h3>

            <ul className="space-y-3 sm:space-y-4 text-sm">
              {[
                "Shibori Dye",
                "Tie Dye",
                "Plain Dye",
                "Zip Dye",
                "Lastice Dye",
                "Rfd",
                "Washing & All Colours",
              ].map((item, index) => (
                <li
                  key={index}
                  className="cursor-pointer text-[#14264c] hover:translate-x-2 transition-all duration-300 flex items-center gap-2 group"
                >
                  <FaArrowRight className="opacity-0 group-hover:opacity-100 transition duration-300 text-xs" />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter - FIXED: Join button no longer cuts off */}
          <div className="text-left">
            <h3 className="text-xl sm:text-2xl font-semibold text-[#14264c] mb-4 sm:mb-6">
              Stay Updated
            </h3>

            <p className="text-sm text-[#14264c] mb-4 sm:mb-5 leading-relaxed">
              Subscribe to receive latest collection updates and premium offers.
            </p>

            <div className="bg-[#14264c]/15 backdrop-blur-lg border border-[#14264c]/20 rounded-full flex items-center p-1.5 sm:p-2">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 bg-transparent px-3 sm:px-4 py-2 sm:py-3 outline-none placeholder:text-[#14264c]/70 text-sm text-[#14264c] min-w-0"
              />
              <button className="bg-[#a9804f] text-[#14264c] px-4 sm:px-5 py-2 sm:py-3 rounded-full text-sm font-semibold hover:scale-105 transition duration-300 whitespace-nowrap">
                Join
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Footer */}
        <div className="pt-6 sm:pt-7 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs sm:text-sm text-[#14264c]/80">
          <p className="text-center sm:text-left">© 2026 Bakhiya Shibori. All Rights Reserved.</p>

          <div className="flex gap-4 sm:gap-6">
            <span className="hover:text-[#14264c] cursor-pointer transition duration-300">
              Privacy Policy
            </span>
            <span className="hover:text-[#14264c] cursor-pointer transition duration-300">
              Terms & Conditions
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;