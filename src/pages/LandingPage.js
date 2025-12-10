import React from 'react';
import { Link } from 'react-router-dom';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import CalendarMonthIcon from '@mui/icons-material/CalendarMonth';
import GroupsIcon from '@mui/icons-material/Groups';
import SecurityIcon from '@mui/icons-material/Security';

const LandingPage = () => {
  return (
    <div className="min-h-screen bg-slate-900 text-white overflow-x-hidden selection:bg-cyan-500/30 font-sans">
        {/* Background Decorative Blobs */}
        <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden">
            <div className="absolute top-[-10%] left-[-10%] w-96 h-96 bg-purple-600/20 rounded-full blur-[128px]" />
            <div className="absolute top-[40%] right-[-10%] w-[30rem] h-[30rem] bg-cyan-500/10 rounded-full blur-[128px]" />
            <div className="absolute bottom-[-10%] left-[20%] w-96 h-96 bg-blue-600/20 rounded-full blur-[128px]" />
        </div>

        {/* Navbar */}
        <nav className="relative z-10 flex justify-between items-center px-6 py-6 max-w-7xl mx-auto">
            <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-cyan-400 to-blue-600 flex items-center justify-center shadow-lg shadow-cyan-500/20">
                    <span className="font-bold text-white text-xl">E</span>
                </div>
                <span className="text-xl font-bold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-white to-slate-400">
                    EventWizz
                </span>
            </div>
            <Link 
                to="/login" 
                className="px-6 py-2.5 rounded-full bg-slate-800/50 hover:bg-slate-700 border border-white/10 transition-all font-medium text-sm backdrop-blur-md hover:border-cyan-500/30"
            >
                Sign In
            </Link>
        </nav>

        {/* Hero Section */}
        <main className="relative z-10 pt-20 pb-32 px-6">
            <div className="max-w-5xl mx-auto text-center">
                <div className="inline-flex items-center gap-2 mb-8 px-4 py-2 rounded-full border border-cyan-500/30 bg-cyan-500/10 text-cyan-400 text-sm font-medium animate-fade-in-up">
                    <span className="relative flex h-2 w-2">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan-500"></span>
                    </span>
                    Live Campus Event Management
                </div>
                
                <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-8 leading-tight">
                    Manage Campus Life <br />
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600">
                        Like a Wizard
                    </span>
                </h1>
                
                <p className="text-lg md:text-xl text-slate-400 mb-12 max-w-2xl mx-auto leading-relaxed">
                    The all-in-one platform for Students, Faculty, and Committees to organize, approve, and participate in events seamlessly.
                </p>
                
                <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                    <Link 
                        to="/login" 
                        className="group relative px-8 py-4 bg-white text-slate-900 rounded-full font-bold text-lg shadow-xl shadow-cyan-500/10 hover:shadow-cyan-500/20 hover:scale-105 transition-all flex items-center gap-2"
                    >
                        Get Started
                        <ArrowForwardIcon className="group-hover:translate-x-1 transition-transform text-blue-600" />
                    </Link>
                    <Link 
                        to="/login" 
                        className="px-8 py-4 rounded-full bg-slate-800/50 hover:bg-slate-800 border border-slate-700 font-medium text-lg transition-all backdrop-blur-sm"
                    >
                        Explore Events
                    </Link>
                </div>
            </div>

            {/* Feature Grid */}
            <div className="max-w-7xl mx-auto mt-32 grid grid-cols-1 md:grid-cols-3 gap-8">
                {[
                    {
                        icon: <CalendarMonthIcon className="text-cyan-400" fontSize="large" />,
                        title: "Seamless Booking",
                        desc: "Committees can book venues and schedule events with a smart, conflict-free reservation system."
                    },
                    {
                        icon: <SecurityIcon className="text-purple-400" fontSize="large" />,
                        title: "Digital Approvals",
                        desc: "Faculty can review, approve, or reject event proposals instantly through a secure admin dashboard."
                    },
                    {
                        icon: <GroupsIcon className="text-emerald-400" fontSize="large" />,
                        title: "Student Hub",
                        desc: "Students get a centralized portal to discover upcoming events, register, and stay updated."
                    }
                ].map((feature, i) => (
                    <div key={i} className="group p-8 rounded-3xl bg-slate-800/30 border border-white/5 backdrop-blur-sm hover:bg-slate-800/50 hover:border-white/10 transition-all hover:-translate-y-1">
                        <div className="mb-6 p-4 rounded-2xl bg-slate-900 w-fit group-hover:scale-110 transition-transform">
                            {feature.icon}
                        </div>
                        <h3 className="text-xl font-bold mb-3 text-white">{feature.title}</h3>
                        <p className="text-slate-400 leading-relaxed text-sm">
                            {feature.desc}
                        </p>
                    </div>
                ))}
            </div>
        </main>

        {/* Simple Footer */}
        <footer className="relative z-10 border-t border-white/5 bg-slate-900/50 backdrop-blur-xl py-8 text-center">
            <p className="text-slate-500 text-sm">
                &copy; {new Date().getFullYear()} EventWizz. Designed for efficiency.
            </p>
        </footer>
    </div>
  );
};

export default LandingPage;