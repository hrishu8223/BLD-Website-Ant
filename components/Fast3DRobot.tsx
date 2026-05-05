import React from "react";

const Fast3DRobot: React.FC = () => {
  return (
    <div className="relative w-full h-full flex items-center justify-center select-none pointer-events-none scale-[0.6] origin-center">
      {/* Geometric Speed Particles */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        {[...Array(10)].map((_, i) => (
          <div
            key={i}
            className="absolute bg-blue-500/20 animate-geo-streak"
            style={{
              top: `${15 + i * 10}%`,
              left: "100%",
              width: `${40 + Math.random() * 60}px`,
              height: "4px",
              animationDelay: `${i * 0.1}s`,
              animationDuration: `${0.4 + Math.random() * 0.3}s`,
            }}
          />
        ))}
        {/* Floating Squares */}
        {[...Array(4)].map((_, i) => (
          <div
            key={`sq-${i}`}
            className="absolute w-3 h-3 border border-blue-400/30 animate-geo-box"
            style={{
              top: `${20 + i * 20}%`,
              left: "100%",
              animationDelay: `${i * 0.2}s`,
            }}
          />
        ))}
      </div>

      <div className="relative transform -rotate-[10deg] animate-geo-run flex flex-col items-center">
        {/* HEAD (Square/Rectangle with Circle Detail) */}
        <div className="relative w-24 h-20 bg-gray-900 border-2 border-blue-500/50 rounded-lg shadow-[0_0_20px_rgba(59,130,246,0.2)] flex items-center justify-center z-30">
          {/* Eyes (Circles in Square) */}
          <div className="flex gap-4">
            <div className="w-4 h-4 rounded-full bg-blue-400 shadow-[0_0_10px_#60a5fa] animate-pulse" />
            <div className="w-4 h-4 rounded-full bg-blue-400 shadow-[0_0_10px_#60a5fa] animate-pulse" />
          </div>
          {/* Antenna (Rectangle + Circle) */}
          <div className="absolute -top-4 left-1/2 -translate-x-1/2 flex flex-col items-center">
            <div className="w-1 h-4 bg-blue-400" />
            <div className="w-3 h-3 rounded-full bg-blue-500 shadow-[0_0_8px_#3b82f6]" />
          </div>
        </div>

        {/* BODY (Large Rectangle) */}
        <div className="relative w-16 h-24 bg-gray-800 border-x-2 border-blue-500/30 rounded-md mt-1 z-20 flex flex-col items-center pt-4">
          {/* Core (Circle) */}
          <div className="w-8 h-8 rounded-full border-2 border-blue-400/50 flex items-center justify-center">
            <div className="w-4 h-4 rounded-full bg-blue-500 animate-ping" />
          </div>
          {/* Decorative Lines (Rectangles) */}
          <div className="mt-6 w-10 h-1 bg-gray-700" />
          <div className="mt-2 w-10 h-1 bg-gray-700" />
        </div>

        {/* ARMS (Segmented Rectangles & Circles) */}
        {/* Left Arm */}
        <div className="absolute top-24 -left-10 w-6 h-20 origin-top animate-limb-l z-10">
          <div className="w-6 h-6 rounded-full bg-gray-700 border border-blue-400/30" /> {/* Joint */}
          <div className="w-4 h-14 bg-gray-800 border-r-2 border-blue-500/20 ml-1 rounded-sm" /> {/* Arm Segment */}
          <div className="w-6 h-6 rounded-sm bg-blue-500/40 ml-0 mt-[-2px]" /> {/* Hand */}
        </div>

        {/* Right Arm */}
        <div className="absolute top-24 -right-10 w-6 h-20 origin-top animate-limb-r z-40">
          <div className="w-6 h-6 rounded-full bg-gray-700 border border-blue-400/30" /> {/* Joint */}
          <div className="w-4 h-14 bg-gray-800 border-l-2 border-blue-500/20 ml-1 rounded-sm" /> {/* Arm Segment */}
          <div className="w-6 h-6 rounded-sm bg-blue-500/40 ml-0 mt-[-2px]" /> {/* Hand */}
        </div>

        {/* LEGS (Segmented Rectangles & Circles) */}
        {/* Left Leg */}
        <div className="absolute bottom-[-60px] left-2 w-8 h-24 origin-top animate-limb-r z-10">
          <div className="w-8 h-8 rounded-full bg-gray-700 border border-blue-400/30" /> {/* Joint */}
          <div className="w-6 h-18 bg-gray-800 border-r-2 border-blue-500/20 ml-1 rounded-sm" /> {/* Leg Segment */}
          <div className="w-10 h-4 bg-gray-900 rounded-sm mt-[-2px]" /> {/* Foot */}
        </div>

        {/* Right Leg */}
        <div className="absolute bottom-[-60px] right-2 w-8 h-24 origin-top animate-limb-l z-10">
          <div className="w-8 h-8 rounded-full bg-gray-700 border border-blue-400/30" /> {/* Joint */}
          <div className="w-6 h-18 bg-gray-800 border-l-2 border-blue-500/20 ml-1 rounded-sm" /> {/* Leg Segment */}
          <div className="w-10 h-4 bg-gray-900 rounded-sm mt-[-2px]" /> {/* Foot */}
        </div>
      </div>

      {/* Shadow */}
      <div className="absolute bottom-16 left-1/2 -translate-x-1/2 w-40 h-2 bg-blue-500/10 blur-xl rounded-full" />

      <style>{`
        @keyframes geo-run {
          0%, 100% { transform: translateY(0) rotate(-10deg); }
          50% { transform: translateY(-20px) rotate(-15deg); }
        }
        @keyframes limb-l {
          0%, 100% { transform: rotate(70deg); }
          50% { transform: rotate(-70deg); }
        }
        @keyframes limb-r {
          0%, 100% { transform: rotate(-70deg); }
          50% { transform: rotate(70deg); }
        }
        @keyframes geo-streak {
          0% { transform: translateX(0); opacity: 0; }
          20% { opacity: 1; }
          80% { opacity: 1; }
          100% { transform: translateX(-1500px); opacity: 0; }
        }
        @keyframes geo-box {
          0% { transform: translate(0, 0) rotate(0deg); opacity: 0; }
          10% { opacity: 0.5; }
          100% { transform: translate(-1000px, -200px) rotate(360deg); opacity: 0; }
        }
        .animate-geo-run { animation: geo-run 0.3s infinite ease-in-out; }
        .animate-limb-l { animation: limb-l 0.3s infinite ease-in-out; }
        .animate-limb-r { animation: limb-r 0.3s infinite ease-in-out; }
        .animate-geo-streak { animation: geo-streak linear infinite; }
        .animate-geo-box { animation: geo-box 1.5s linear infinite; }
      `}</style>
    </div>
  );
};

export default Fast3DRobot;
