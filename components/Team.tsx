import React from "react";
import { Sparkles, Award, Users } from "lucide-react";

interface Member {
  id: number;
  name: string;
  role: string;
  category: string;
  image: string;
  description: string;
  tags: string[];
  portfolio?: string;
}

const Team: React.FC = () => {
  const owners: Member[] = [
    {
      id: 101,
      name: "DINESH BIRLA",
      role: "DIRECTOR",
      category: "Owner",
      image: "/assets/bb.JPG",
      description:
        "A strategic torch for digital growth, guiding the team to build high-impact, enterprise-grade software with clarity and purpose.",
      tags: [],
      portfolio: "https://dinesh-rouge.vercel.app/",
    },
    {
      id: 102,
      name: "VISHAL SATSANGI",
      role: "DIRECTOR",
      category: "Owner",
      image: "/assets/vishal.jpeg",
      description:
        "Tech enthusiast and problem solver, ensuring the team delivers cutting-edge solutions with excellence.",
      tags: [],
      portfolio: "https://example.com/vishal",
    },
  ];

  return (
    <main className="pt-20 md:pt-2">
      <section className="relative py-16 md:py-24 min-h-screen bg-gradient-to-br from-purple-50 via-white to-blue-50 overflow-hidden">

        {/* Animated Background Elements */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-32 left-20 w-80 h-80 bg-gradient-to-br from-purple-200 to-pink-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-float"></div>
          <div className="absolute top-48 right-20 w-80 h-80 bg-gradient-to-br from-blue-200 to-cyan-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-float-delayed"></div>
          <div className="absolute bottom-32 left-1/2 w-80 h-80 bg-gradient-to-br from-indigo-200 to-purple-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-float-slow"></div>
        </div>

        <div className="max-w-7xl mx-auto px-4 relative z-10">

          {/* Section Header */}
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-blue-100 rounded-full border border-blue-200 shadow-sm mb-6">
              <Users className="w-4 h-4 text-blue-600" />
              <span className="text-sm font-semibold text-blue-700">Our Team</span>
            </div>

            <h2 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-gray-900 mb-6">
              Meet The <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">Directors</span>
            </h2>

            <p className="text-lg md:text-xl text-gray-600 max-w-3xl mx-auto">
              The brilliant minds behind our success. Passionate professionals dedicated to delivering excellence.
            </p>
          </div>

          {/* Owners Section */}
          <div className="mb-20">
            <div className="flex items-center justify-center gap-3 mb-10">
              <Award className="w-6 h-6 text-orange-500" />
              <h3 className="text-3xl md:text-4xl font-bold text-gray-900">Our Leaders</h3>
              <Award className="w-6 h-6 text-orange-500" />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-[1fr_auto_1fr] gap-8 max-w-4xl mx-auto items-center">
              <a
                key={owners[0].id}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative bg-white rounded-2xl overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-300 hover:-translate-y-2"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-blue-500 via-purple-500 to-pink-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                <div className="relative bg-white m-[2px] rounded-2xl p-8">
                  <div className="relative w-32 h-32 mx-auto mb-6">
                    <div className="absolute inset-0 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full animate-spin-slow"></div>
                    <img
                      src={owners[0].image}
                      alt={owners[0].name}
                      className="relative w-full h-full rounded-full object-cover border-4 border-white"
                    />
                  </div>
                  <div className="text-center">
                    <h4 className="text-2xl font-bold text-gray-900 mb-2">{owners[0].name}</h4>
                    <div className="inline-block px-4 py-1 bg-gradient-to-r from-blue-100 to-purple-100 rounded-full mb-4">
                      <p className="text-sm font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                        {owners[0].role}
                      </p>
                    </div>
                    <p className="text-gray-600 mb-6">{owners[0].description}</p>
                    <div className="flex flex-wrap gap-2 justify-center">
                      {owners[0].tags.map((tag, i) => (
                        <span
                          key={i}
                          className="px-3 py-1 bg-gradient-to-r from-blue-500 to-purple-600 text-white text-xs font-semibold rounded-full"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </a>

              {/* Animated Neural Pulse between Leaders */}
              <div className="flex items-center justify-center py-10 md:py-0">
                <div className="relative w-24 h-24 flex items-center justify-center">
                  <div className="absolute inset-0 rounded-full border-2 border-blue-400 opacity-20 animate-ping"></div>
                  <div className="absolute inset-4 rounded-full border-2 border-purple-400 opacity-30 animate-ping" style={{animationDelay: '0.5s'}}></div>
                  <div className="absolute inset-8 rounded-full border-2 border-pink-400 opacity-40 animate-ping" style={{animationDelay: '1s'}}></div>
                  
                  <div className="relative w-12 h-12 bg-gradient-to-tr from-blue-600 via-purple-600 to-pink-600 rounded-full shadow-[0_0_30px_rgba(37,99,235,0.6)] animate-pulse flex items-center justify-center overflow-hidden">
                    <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-20"></div>
                    <Sparkles className="w-6 h-6 text-white animate-spin-slow" />
                  </div>

                  <div className="absolute -left-12 top-1/2 w-12 h-[2px] bg-gradient-to-r from-transparent to-blue-500 hidden md:block"></div>
                  <div className="absolute -right-12 top-1/2 w-12 h-[2px] bg-gradient-to-l from-transparent to-pink-500 hidden md:block"></div>
                </div>
              </div>

              <a
                key={owners[1].id}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative bg-white rounded-2xl overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-300 hover:-translate-y-2"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-blue-500 via-purple-500 to-pink-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                <div className="relative bg-white m-[2px] rounded-2xl p-8">
                  <div className="relative w-32 h-32 mx-auto mb-6">
                    <div className="absolute inset-0 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full animate-spin-slow"></div>
                    <img
                      src={owners[1].image}
                      alt={owners[1].name}
                      className="relative w-full h-full rounded-full object-cover border-4 border-white"
                    />
                  </div>
                  <div className="text-center">
                    <h4 className="text-2xl font-bold text-gray-900 mb-2">{owners[1].name}</h4>
                    <div className="inline-block px-4 py-1 bg-gradient-to-r from-blue-100 to-purple-100 rounded-full mb-4">
                      <p className="text-sm font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                        {owners[1].role}
                      </p>
                    </div>
                    <p className="text-gray-600 mb-6">{owners[1].description}</p>
                    <div className="flex flex-wrap gap-2 justify-center">
                      {owners[1].tags.map((tag, i) => (
                        <span
                          key={i}
                          className="px-3 py-1 bg-gradient-to-r from-blue-500 to-purple-600 text-white text-xs font-semibold rounded-full"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </a>
            </div>
          </div>
        </div>

        {/* Custom Animations */}
        <style>{`
          @keyframes float {
            0%, 100% { transform: translate(0, 0) scale(1); }
            33% { transform: translate(30px, -30px) scale(1.1); }
            66% { transform: translate(-30px, 30px) scale(0.9); }
          }
          
          @keyframes float-delayed {
            0%, 100% { transform: translate(0, 0) scale(1); }
            33% { transform: translate(-40px, 40px) scale(1.1); }
            66% { transform: translate(40px, -40px) scale(0.9); }
          }
          
          @keyframes float-slow {
            0%, 100% { transform: translate(0, 0) scale(1); }
            50% { transform: translate(20px, -40px) scale(1.05); }
          }
          
          @keyframes spin-slow {
            from { transform: rotate(0deg); }
            to { transform: rotate(360deg); }
          }
          
          .animate-float {
            animation: float 15s infinite ease-in-out;
          }
          
          .animate-float-delayed {
            animation: float-delayed 20s infinite ease-in-out;
          }
          
          .animate-float-slow {
            animation: float-slow 25s infinite ease-in-out;
          }
          
          .animate-spin-slow {
            animation: spin-slow 8s linear infinite;
          }
        `}</style>
      </section>
    </main>
  );
};

export default Team;