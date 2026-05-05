// // Jab admin login kar lega, to use ye screen dikhegi jahan website par aaya hua saara data ek table mein auto-fill hoga.
// import React, { useState } from "react";
// import { Database, RefreshCw, ExternalLink, UserCheck } from "lucide-react";

// const AdminDashboard = () => {
//   // Ye data aap Google Sheet API ya kisi service se fetch karenge
//   const [leads] = useState([
//     { id: 1, name: "Aryan Khan", email: "aryan@it.com", message: "Need Cloud Services", date: "May 02, 2026" },
//     { id: 2, name: "Sarah Malik", email: "sarah@boldvibe.com", message: "Inquiry for Web App", date: "May 01, 2026" },
//   ]);

//   return (
//     <div className="min-h-screen bg-gray-50 p-8 font-sans">
//       <div className="max-w-6xl mx-auto">
//         <div className="flex items-center justify-between mb-10">
//           <div>
//             <h2 className="text-3xl font-black text-gray-900 tracking-tight">Data <span className="text-blue-600">Console</span></h2>
//             <p className="text-gray-500 text-sm font-medium mt-1 uppercase tracking-widest text-[10px]">Real-time Website Submissions</p>
//           </div>
//           <button className="flex items-center gap-2 px-6 py-3 bg-white border border-gray-200 rounded-full font-bold text-sm text-gray-700 shadow-sm hover:shadow-md transition-all">
//             <RefreshCw size={16} className="text-blue-600" /> Refresh Data
//           </button>
//         </div>

//         {/* Data Card */}
//         <div className="bg-white border border-gray-200 rounded-[2.5rem] shadow-xl shadow-blue-900/5 overflow-hidden">
//           <div className="p-6 border-b border-gray-50 bg-gray-50/30 flex items-center gap-3">
//             <div className="p-2 bg-blue-600 rounded-xl text-white">
//               <Database size={20} />
//             </div>
//             <span className="font-bold text-gray-800">Recent Leads</span>
//           </div>

//           <div className="overflow-x-auto">
//             <table className="w-full text-left">
//               <thead>
//                 <tr className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] border-b border-gray-100">
//                   <th className="px-8 py-5">Client Info</th>
//                   <th className="px-8 py-5">Requirement</th>
//                   <th className="px-8 py-5">Date Received</th>
//                   <th className="px-8 py-5 text-right">Action</th>
//                 </tr>
//               </thead>
//               <tbody className="divide-y divide-gray-50">
//                 {leads.map((lead) => (
//                   <tr key={lead.id} className="hover:bg-blue-50/30 transition-colors">
//                     <td className="px-8 py-6">
//                       <div className="flex flex-col">
//                         <span className="font-bold text-gray-900">{lead.name}</span>
//                         <span className="text-xs text-gray-400 italic">{lead.email}</span>
//                       </div>
//                     </td>
//                     <td className="px-8 py-6 text-sm text-gray-600 font-medium">{lead.message}</td>
//                     <td className="px-8 py-6 text-sm text-gray-500 font-bold">{lead.date}</td>
//                     <td className="px-8 py-6 text-right">
//                       <button className="p-2 bg-gray-100 text-gray-400 rounded-lg hover:text-blue-600 hover:bg-blue-50 transition-all">
//                         <ExternalLink size={18} />
//                       </button>
//                     </td>
//                   </tr>
//                 ))}
//               </tbody>
//             </table>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default AdminDashboard

// import React, { useState, useEffect } from "react";
// import { Database, RefreshCw, ExternalLink, Mail, Clock, User } from "lucide-react";

// // TypeScript Interface: Isse 'property does not exist on type never' wala error khatam ho jayega
// interface Lead {
//   id?: string | number;
//   name?: string;
//   Name?: string; // Google Sheets headers case-sensitive ho sakte hain
//   email?: string;
//   Email?: string;
//   message?: string;
//   Message?: string;
//   date?: string;
//   Date?: string;
// }

// const AdminDashboard: React.FC = () => {
//   // Yahan <Lead[]> use kiya hai taaki TypeScript ko data samajh aaye
//   const [leads, setLeads] = useState<Lead[]>([]);
//   const [loading, setLoading] = useState<boolean>(true);

//   // 1. Apna SheetDB ya Sheety URL yahan dalein
//   const SHEET_API_URL = "https://sheetdb.io/api/v1/YOUR_API_ID"; 

//   const fetchLeads = async () => {
//     setLoading(true);
//     try {
//       const response = await fetch(SHEET_API_URL);
//       const data = await response.json();
      
//       // Agar data array hai to hi set karein
//       if (Array.isArray(data)) {
//         setLeads(data.reverse()); 
//       }
//     } catch (error) {
//       console.error("Error fetching data:", error);
//     } finally {
//       setLoading(false);
//     }
//   };

//   useEffect(() => {
//     fetchLeads();
//   }, []);

//   return (
//     <div className="min-h-screen bg-[#F8FAFC] p-4 md:p-10 font-sans text-slate-900">
//       <div className="max-w-7xl mx-auto">
        
//         {/* Header Section */}
//         <div className="flex flex-col md:flex-row md:items-center justify-between mb-10 gap-4">
//           <div>
//             <h2 className="text-4xl font-extrabold tracking-tight">
//               Lead <span className="text-blue-600">Central</span>
//             </h2>
//             <p className="text-slate-500 font-medium mt-2 flex items-center gap-2 text-sm">
//               <span className="relative flex h-2 w-2">
//                 <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
//                 <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
//               </span>
//               Live Database Monitoring
//             </p>
//           </div>
          
//           <button 
//             onClick={fetchLeads}
//             disabled={loading}
//             className="flex items-center justify-center gap-2 px-6 py-3 bg-white border border-slate-200 rounded-2xl font-bold text-sm shadow-sm hover:shadow-md active:scale-95 transition-all disabled:opacity-50"
//           >
//             <RefreshCw size={18} className={`${loading ? 'animate-spin' : ''} text-blue-600`} />
//             {loading ? "Syncing..." : "Sync Now"}
//           </button>
//         </div>

//         {/* Stats Card */}
//         <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
//             <div className="bg-white p-6 rounded-[2rem] border border-slate-100 shadow-sm">
//                 <p className="text-slate-500 text-[10px] font-black uppercase tracking-widest mb-1">Total Enquiries</p>
//                 <h3 className="text-3xl font-black text-slate-800">{leads.length}</h3>
//             </div>
//         </div>

//         {/* Data Table Card */}
//         <div className="bg-white border border-slate-200 rounded-[2.5rem] shadow-2xl shadow-blue-900/5 overflow-hidden">
//           <div className="p-6 border-b border-slate-50 bg-slate-50/50 flex items-center justify-between">
//             <div className="flex items-center gap-3">
//                 <div className="p-2.5 bg-blue-600 rounded-2xl text-white shadow-lg shadow-blue-200">
//                     <Database size={20} />
//                 </div>
//                 <span className="font-bold text-slate-800">Incoming Opportunities</span>
//             </div>
//           </div>

//           <div className="overflow-x-auto">
//             <table className="w-full text-left">
//               <thead>
//                 <tr className="text-[11px] font-black text-slate-400 uppercase tracking-[0.15em] border-b border-slate-100">
//                   <th className="px-8 py-6">Client Profile</th>
//                   <th className="px-8 py-6">Project Requirement</th>
//                   <th className="px-8 py-6">Timestamp</th>
//                   <th className="px-8 py-6 text-right">Actions</th>
//                 </tr>
//               </thead>
//               <tbody className="divide-y divide-slate-50">
//                 {loading ? (
//                     <tr>
//                         {/* Fixed colSpan error: numbers are passed in curly braces */}
//                         <td colSpan={4} className="py-20 text-center text-slate-400 font-medium">
//                             Gathering latest data...
//                         </td>
//                     </tr>
//                 ) : leads.length === 0 ? (
//                     <tr>
//                         <td colSpan={4} className="py-20 text-center text-slate-400 font-medium">
//                             No leads found yet.
//                         </td>
//                     </tr>
//                 ) : leads.map((lead, index) => (
//                   <tr key={index} className="hover:bg-blue-50/40 transition-colors group">
//                     <td className="px-8 py-6">
//                       <div className="flex items-center gap-4">
//                         <div className="h-10 w-10 rounded-full bg-gradient-to-tr from-slate-100 to-slate-200 flex items-center justify-center text-slate-500 group-hover:from-blue-100 group-hover:to-blue-200 transition-colors">
//                             <User size={18} />
//                         </div>
//                         <div className="flex flex-col">
//                           <span className="font-bold text-slate-900 leading-tight">
//                             {lead.Name || lead.name || "Unknown"}
//                           </span>
//                           <span className="text-xs text-slate-400 flex items-center gap-1 mt-1 font-medium">
//                             <Mail size={12} /> {lead.Email || lead.email || "No Email"}
//                           </span>
//                         </div>
//                       </div>
//                     </td>
//                     <td className="px-8 py-6">
//                         <div className="max-w-[300px]">
//                             <p className="text-sm text-slate-600 font-medium line-clamp-2 leading-relaxed">
//                                 {lead.Message || lead.message || "No message provided"}
//                             </p>
//                         </div>
//                     </td>
//                     <td className="px-8 py-6">
//                         <div className="flex flex-col">
//                             <span className="text-sm text-slate-700 font-bold flex items-center gap-1.5">
//                                 <Clock size={14} className="text-slate-300" />
//                                 {lead.Date || lead.date || "Just now"}
//                             </span>
//                         </div>
//                     </td>
//                     <td className="px-8 py-6 text-right">
//                       <div className="flex justify-end gap-2">
//                         <a 
//                             href={`mailto:${lead.Email || lead.email}`}
//                             className="p-2.5 bg-slate-50 text-slate-400 rounded-xl hover:text-blue-600 hover:bg-blue-100 hover:scale-110 transition-all"
//                         >
//                           <ExternalLink size={18} />
//                         </a>
//                       </div>
//                     </td>
//                   </tr>
//                 ))}
//               </tbody>
//             </table>
//           </div>
//         </div>

//         <p className="mt-8 text-center text-slate-400 text-[10px] font-bold uppercase tracking-[0.2em]">
//             &copy; 2026 Admin Console • Secured Data Stream
//         </p>
//       </div>
//     </div>
//   );
// };

// export default AdminDashboard;

import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Database, RefreshCw, Mail, User, GraduationCap, ExternalLink, Clock } from "lucide-react";

interface AdminDashboardProps {
  onLogout: () => void;
}

const AdminDashboard: React.FC<AdminDashboardProps> = ({ onLogout }) => {
  const [leads, setLeads] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  // Aapka live API URL jo aapne provide kiya hai
  const API_URL = "https://sheetdb.io/api/v1/ys9yd4orj28oy";

  const loadData = async () => {
    setLoading(true);
    try {
      const res = await fetch(API_URL);
      const data = await res.json();
      // Reverse kar rahe hain taaki nayi entries sabse upar dikhein
      setLeads(Array.isArray(data) ? data.reverse() : []);
    } catch (err) {
      console.error("Data load nahi ho paya:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  return (
    <div className="p-4 md:p-10 bg-[#F1F5F9] min-h-screen font-sans">
      <div className="max-w-7xl mx-auto">
        
        {/* Header Section */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-10 gap-4">
          <div>
            <h1 className="text-4xl font-black text-slate-900 tracking-tight">
              Lead<span className="text-blue-600">Master</span>
            </h1>
            <p className="text-slate-500 font-medium flex items-center gap-2 mt-1">
              <span className="h-2 w-2 bg-green-500 rounded-full animate-pulse"></span>
              Live Database: Services & Institute
            </p>
            <div className="flex items-center gap-4 mt-4">
              <Link
                to="/"
                className="text-sm font-semibold text-blue-600 hover:text-blue-800 transition"
              >
                ← Go to Website Home
              </Link>
              <button 
                onClick={onLogout}
                className="text-sm font-semibold text-red-600 hover:text-red-800 transition"
              >
                Logout
              </button>
            </div>
          </div>
          <button 
            onClick={loadData}
            disabled={loading}
            className="bg-white border border-slate-200 px-6 py-3 rounded-2xl font-bold text-sm shadow-sm hover:shadow-md active:scale-95 transition-all flex items-center gap-2 disabled:opacity-50"
          >
            <RefreshCw size={18} className={`${loading ? "animate-spin" : ""} text-blue-600`} />
            Sync Now
          </button>
        </div>

        {/* Data Table */}
        <div className="bg-white rounded-[2.5rem] shadow-2xl shadow-blue-900/5 border border-slate-100 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-100">
                  <th className="px-8 py-6 text-[11px] font-black uppercase tracking-widest text-slate-400">User Details</th>
                  <th className="px-8 py-6 text-[11px] font-black uppercase tracking-widest text-slate-400">Project / Course</th>
                  <th className="px-8 py-6 text-[11px] font-black uppercase tracking-widest text-slate-400">Type</th>
                  <th className="px-8 py-6 text-right text-[11px] font-black uppercase tracking-widest text-slate-400">Connect</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50">
                {loading ? (
                  <tr>
                    <td colSpan={4} className="py-24 text-center">
                      <div className="flex flex-col items-center gap-3">
                        <div className="h-10 w-10 border-4 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
                        <p className="text-slate-400 font-bold text-xs tracking-widest uppercase">Fetching Data...</p>
                      </div>
                    </td>
                  </tr>
                ) : leads.length === 0 ? (
                  <tr>
                    <td colSpan={4} className="py-24 text-center text-slate-400 font-medium">
                      No leads found in Google Sheets.
                    </td>
                  </tr>
                ) : leads.map((lead, i) => (
                  <tr key={i} className="hover:bg-blue-50/30 transition-all group">
                    <td className="px-8 py-6">
                      <div className="flex items-center gap-4">
                        <div className="w-10 h-10 bg-slate-100 rounded-full flex items-center justify-center text-slate-400 group-hover:bg-blue-100 group-hover:text-blue-600 transition-colors">
                          <User size={18} />
                        </div>
                        <div>
                          <p className="font-bold text-slate-900 leading-none">{lead.Name}</p>
                          <p className="text-xs text-slate-400 mt-1.5 flex items-center gap-1">
                            <Mail size={12} /> {lead.Email}
                          </p>
                        </div>
                      </div>
                    </td>
                    <td className="px-8 py-6">
                      {lead.Course ? (
                        <div className="flex items-center gap-2 text-sm font-bold text-blue-600">
                          <GraduationCap size={16} /> {lead.Course}
                        </div>
                      ) : (
                        <p className="text-sm text-slate-600 font-medium italic line-clamp-1">
                          "{lead.Message || "Project Details"}"
                        </p>
                      )}
                      <p className="text-[10px] text-slate-300 mt-1 flex items-center gap-1 font-bold">
                        <Clock size={10} /> {lead.Date || "N/A"}
                      </p>
                    </td>
                    <td className="px-8 py-6">
                      <span className={`text-[10px] font-black px-3 py-1 rounded-full border ${lead.Course ? 'bg-purple-50 text-purple-600 border-purple-100' : 'bg-blue-50 text-blue-600 border-blue-100'}`}>
                        {lead.Course ? 'INSTITUTE' : 'PROJECT'}
                      </span>
                    </td>
                    <td className="px-8 py-6 text-right">
                      <a 
                        href={`mailto:${lead.Email}`}
                        className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-slate-50 text-slate-400 hover:bg-blue-600 hover:text-white transition-all"
                      >
                        <ExternalLink size={18} />
                      </a>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;