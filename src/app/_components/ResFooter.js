export default function ResFooter() {
  return (
    <footer className="bg-[#13131a] text-gray-300 py-10 mt-auto">
      <div className="container mx-auto px-6 md:px-12 lg:px-20">
        
        {/* Top Section */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center md:text-left">
          
          {/* About Section */}
          <div>
            <h3 className="text-xl font-semibold text-white">About Us</h3>
            <p className="text-gray-400 mt-3">
              Welcome to our restaurant! We serve the best meals with the finest ingredients.
              Come visit us and enjoy a delightful experience.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-xl font-semibold text-white">Quick Links</h3>
            <ul className="mt-3 space-y-2">
              <li><a href="#" className="hover:text-[#dfa674] transition duration-300">Home</a></li>
              <li><a href="#" className="hover:text-[#dfa674] transition duration-300">Menu</a></li>
              <li><a href="#" className="hover:text-[#dfa674] transition duration-300">Reservations</a></li>
              <li><a href="#" className="hover:text-[#dfa674] transition duration-300">Contact</a></li>
            </ul>
          </div>

          {/* Contact Section */}
          <div>
            <h3 className="text-xl font-semibold text-white">Contact Us</h3>
            <p className="text-gray-400 mt-3">📍 123 Main Street, Food City</p>
            <p className="text-gray-400">📞 +123 456 7890</p>
            <p className="text-gray-400">✉️ contact@restaurant.com</p>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-gray-700 my-8"></div>

        {/* Newsletter Section */}
        <div className="text-center">
          <h3 className="text-xl font-semibold text-white">Subscribe to Our Newsletter</h3>
          <p className="text-gray-400 mt-2">Get updates on special deals and events.</p>
          <div className="mt-4 flex justify-center">
            <input 
              type="email" 
              placeholder="Enter your email" 
              className="p-2 w-64 text-black rounded-l-lg outline-none"
            />
            <button className="bg-[#dfa674] text-white px-4 py-2 rounded-r-lg hover:bg-[#c08a5b] transition duration-300">
              Subscribe
            </button>
          </div>
        </div>

        {/* Social Media Section */}
        <div className="mt-8 flex justify-center space-x-6">
          <a href="#" className="text-xl hover:text-[#dfa674] transition duration-300">🔵</a>
          <a href="#" className="text-xl hover:text-[#dfa674] transition duration-300">🐦</a>
          <a href="#" className="text-xl hover:text-[#dfa674] transition duration-300">📷</a>
        </div>

        {/* Bottom Section */}
        <p className="text-center text-gray-400 text-sm mt-6">
          © 2025 MyWebsite. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
