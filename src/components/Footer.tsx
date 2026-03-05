import { MapPin, Clock, Phone, Mail, Instagram, Facebook } from "lucide-react";

export function Footer() {
  return (
    <footer id="contact" className="bg-[#2c2c2c] text-white pt-20 pb-10">
      <div className="container mx-auto px-4 md:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div className="flex flex-col gap-6">
            <h3 className="font-serif text-3xl text-[#f5ebe1] tracking-wide mb-2">
              La Farine
            </h3>
            <p className="text-[#d1d1d1] text-sm leading-relaxed">
              Serving artisanal Italian, continental delicacies, and fresh
              in-house bakery treats wrapped in old-world charm.
            </p>
            <div className="flex gap-4 items-center pl-2">
              <a
                href="#"
                className="text-[#f5ebe1] hover:text-[#c4a484] transition-colors"
              >
                <Instagram size={24} />
              </a>
              <a
                href="#"
                className="text-[#f5ebe1] hover:text-[#c4a484] transition-colors"
              >
                <Facebook size={24} />
              </a>
            </div>
          </div>

          <div className="flex flex-col gap-4">
            <h4 className="font-sans font-bold text-lg tracking-wider uppercase text-[#c4a484] mb-4">
              Location
            </h4>
            <div className="flex gap-4 items-start text-[#d1d1d1]">
              <MapPin size={28} className="text-[#f5ebe1] shrink-0" />
              <p className="text-sm leading-relaxed">
                Shop No. 36 & 37, Green Heritage CHS,
                <br />
                Sector-20, Jalvayu Road,
                <br />
                Kharghar, Navi Mumbai
              </p>
            </div>
            <div className="flex gap-4 items-center text-[#d1d1d1] mt-2 text-sm">
              <Phone size={20} className="text-[#f5ebe1]" />
              <p>+91 98765 43210</p>
            </div>
          </div>

          <div className="flex flex-col gap-4">
            <h4 className="font-sans font-bold text-lg tracking-wider uppercase text-[#c4a484] mb-4">
              Operating Hours
            </h4>
            <div className="flex gap-4 items-center text-[#d1d1d1]">
              <Clock size={20} className="text-[#f5ebe1]" />
              <div className="text-sm">
                <p>12:00 PM – 9:30 PM</p>
                <p className="text-[#8c6b5d] italic text-xs mt-1">Open Daily</p>
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-4">
            <h4 className="font-sans font-bold text-lg tracking-wider uppercase text-[#c4a484] mb-4">
              Features
            </h4>
            <ul className="text-[#d1d1d1] flex flex-col gap-3 text-sm">
              <li>✨ In-house Artisan Bakery</li>
              <li>🌱 Vegan Options Available</li>
              <li>💸 Avg. Cost ~₹800 for two</li>
              <li>🚀 Available on Swiggy & Zomato</li>
              <li>📶 Free High-speed WiFi</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-[#4a4a4a] pt-8 flex flex-col md:flex-row items-center justify-between text-xs text-[#a3a3a3]">
          <p>
            © {new Date().getFullYear()} La Farine Patisserie & Cafe. All rights
            reserved.
          </p>
          <div className="flex gap-6 mt-4 md:mt-0">
            <a href="#" className="hover:text-white transition-colors">
              Privacy Policy
            </a>
            <a href="#" className="hover:text-white transition-colors">
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
