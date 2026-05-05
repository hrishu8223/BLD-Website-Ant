import React from "react";
import {
  Mail,
  Phone,
  MapPin,
  Instagram,
  Linkedin,
  MessageCircle,
  Heart,
} from "lucide-react";
import { HashLink } from "react-router-hash-link";
import { FaFacebookF } from "react-icons/fa";

interface QuickLink {
  name: string;
  path: string;
}

const quickLinks: QuickLink[] = [
  { name: "Home", path: "/#home" },
  { name: "About Us", path: "/#values" },
  { name: "Services", path: "/#services" },
  { name: "Projects", path: "/#projects" },
  { name: "Our Team", path: "/#team" },
];

const AnimatedLogo: React.FC = () => (
  <div className="relative w-10 h-10 flex items-center justify-center">
    <div className="tick-orbit absolute inset-0">
      <span className="tick top orange-tick" />
      <span className="tick right" />
      <span className="tick bottom" />
      <span className="tick left" />
    </div>
    <span className="relative z-10 font-extrabold text-black text-xs">
      B
    </span>
  </div>
);

const Footer: React.FC = () => {
  return (
    <>
      <style>{`
        @keyframes rotateTicks {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        .tick-orbit {
          position: absolute;
          inset: 0;
          animation: rotateTicks 6s linear infinite;
        }
        .tick {
          position: absolute;
          width: 8px;
          height: 12px;
          border-right: 3px solid #000;
          border-bottom: 3px solid #000;
        }
        .orange-tick { border-color: #f97316; }
        .tick.top { top: -1px; left: 50%; transform: translateX(-50%) rotate(45deg); }
        .tick.right { right: -1px; top: 50%; transform: translateY(-50%) rotate(135deg); }
        .tick.bottom { bottom: -1px; left: 50%; transform: translateX(-50%) rotate(225deg); }
        .tick.left { left: -1px; top: 50%; transform: translateY(-50%) rotate(315deg); }
      `}</style>

      <footer className="relative bg-gray-800 text-white overflow-hidden">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-0 right-0 w-64 h-64 bg-blue-600/10 rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-purple-600/10 rounded-full blur-3xl"></div>
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-10 py-12">
            
            {/* Brand Section */}
            <div className="col-span-2 lg:col-span-1 space-y-6">
              <div className="flex items-center gap-3">
                <AnimatedLogo />
                <span className="font-black text-xl">
                  <span className="text-white">BOLD</span>
                  <span className="bg-gradient-to-r from-orange-500 to-orange-600 bg-clip-text text-transparent">VIBE</span>
                </span>
              </div>
              <p className="text-gray-400 text-sm leading-relaxed max-w-xs">
                Empowering businesses with cutting-edge technology solutions.
              </p>
              <div className="flex flex-wrap gap-3">
                <a href="https://www.instagram.com/boldvibetechnologiespvt" target="_blank" rel="noreferrer" className="w-8 h-8 bg-gray-700 hover:bg-pink-600 rounded-full flex items-center justify-center transition-all">
                  <Instagram className="w-4 h-4" />
                </a>
                <a href="https://www.linkedin.com/in/bold-vibe-2479283a4" target="_blank" rel="noreferrer" className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center transition-all">
                  <Linkedin className="w-4 h-4" />
                </a>
                <a href="https://wa.me/916265259661" target="_blank" rel="noreferrer" className="w-8 h-8 bg-gray-700 hover:bg-green-500 rounded-full flex items-center justify-center transition-all">
                  <MessageCircle className="w-4 h-4" />
                </a>
                <a href="https://www.facebook.com/profile.php?id=61586646795488" target="_blank" rel="noreferrer" className="w-8 h-8 bg-blue-700 rounded-full flex items-center justify-center transition-all">
                  <FaFacebookF className="w-3 h-3" />
                </a>
              </div>
            </div>

            {/* Links */}
            <div className="col-span-1">
              <h4 className="text-white font-bold text-base mb-4 border-b border-orange-500/30 pb-1 inline-block">
                Links
              </h4>
              <ul className="space-y-2">
                {quickLinks.map((link) => (
                  <li key={link.name}>
                    <HashLink smooth to={link.path} className="text-gray-400 hover:text-white text-sm transition-all">
                      {link.name}
                    </HashLink>
                  </li>
                ))}
              </ul>
            </div>

            {/* Services */}
            <div className="col-span-1">
              <h4 className="text-white font-bold text-base mb-4 border-b border-orange-500/30 pb-1 inline-block">
                Services
              </h4>
              <ul className="space-y-2 text-gray-400 text-sm">
                <li className="hover:text-white">Web Dev</li>
                <li className="hover:text-white">App Dev</li>
                <li className="hover:text-white">AI Solutions</li>
                <li className="hover:text-white">Chatbots</li>
              </ul>
            </div>

            {/* Get In Touch */}
            <div className="col-span-2 sm:col-span-1">
              <h4 className="text-white font-bold text-base mb-4 border-b border-orange-500/30 pb-1 inline-block">
                Get In Touch
              </h4>
              <ul className="space-y-3 text-gray-400 text-sm">
                <li className="flex items-start gap-3 group">
                  <Mail className="w-4 h-4 text-orange-500 shrink-0 mt-0.5" />
                  <span className="break-all group-hover:text-white">info@boldvibetech.com</span>
                </li>
                <li className="flex items-center gap-3 group">
                  <Phone className="w-4 h-4 text-orange-500 shrink-0" />
                  <span className="group-hover:text-white">+91 6265259661</span>
                </li>
                <li className="flex items-start gap-3 group">
                  <MapPin className="w-4 h-4 text-orange-500 shrink-0 mt-0.5" />
                  <span className="group-hover:text-white">Indore, MP, India</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="border-t border-gray-700/50 py-6">
            <div className="flex flex-col items-center gap-2 text-gray-500 text-xs text-center">
              <p>© 2025 BoldVibe Technologies.</p>
              <p className="flex items-center gap-1">
                Made with <Heart className="w-3 h-3 text-red-500 fill-current" /> in India
              </p>
              <HashLink to="/admin" className="mt-2 text-[10px] uppercase tracking-widest hover:text-white transition-all opacity-30 hover:opacity-100 font-bold">
                Admin Login
              </HashLink>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
};

export default Footer;
