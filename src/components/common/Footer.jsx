import { Scissors, Mail, Phone, MapPin } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white mt-auto">
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <Scissors className="h-6 w-6 text-blue-400" />
              <span className="font-bold text-lg">MakeMyHair</span>
            </div>
            <p className="text-gray-400 text-sm">
              Book appointments at the best salons and barbershops near you.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2 text-gray-400">
              <li><a href="/search" className="hover:text-white">Find Salons</a></li>
              <li><a href="/about" className="hover:text-white">About Us</a></li>
              <li><a href="/contact" className="hover:text-white">Contact</a></li>
              <li><a href="/faq" className="hover:text-white">FAQ</a></li>
            </ul>
          </div>

          {/* For Owners */}
          <div>
            <h3 className="font-semibold mb-4">For Salon Owners</h3>
            <ul className="space-y-2 text-gray-400">
              <li><a href="/register" className="hover:text-white">List Your Salon</a></li>
              <li><a href="/pricing" className="hover:text-white">Pricing</a></li>
              <li><a href="/owner/login" className="hover:text-white">Owner Login</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-semibold mb-4">Contact Us</h3>
            <ul className="space-y-2 text-gray-400">
              <li className="flex items-center space-x-2">
                <Mail className="h-4 w-4" />
                <span>Techmasterstrainings@gmail.com</span>
              </li>
              <li>
                <span>Techmasters Softwares Pvt ltd</span>
              </li>
              <li className="flex items-center space-x-2">
                <MapPin className="h-4 w-4" />
                <span>113-13-9 Sai Colony, Techmasters Building Near Guru Nanak Dev Engineering College. Mailoor Bidar 585403</span>
              </li>
              <li className="flex items-center space-x-2">
                <Phone className="h-4 w-4" />
                <span>9880768222</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400 text-sm">
          <p>copyright 2026 reserved</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;