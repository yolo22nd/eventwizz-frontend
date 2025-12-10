import React, { useEffect, useState, useContext } from "react";
import AuthContext from '../context/AuthContext';
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";
import Header from "../components/Header";
import LocationOnIcon from "@mui/icons-material/LocationOn";
import AccessTimeIcon from "@mui/icons-material/AccessTime";
import FiberManualRecordIcon from "@mui/icons-material/FiberManualRecord";
import KeyboardArrowRightIcon from "@mui/icons-material/KeyboardArrowRight";
import AddIcon from "@mui/icons-material/Add";
import RemoveRedEyeIcon from "@mui/icons-material/RemoveRedEye";
import CalendarMonthIcon from '@mui/icons-material/CalendarMonth';

function Committee() {
  const [render, setRender] = useState(false);
  const [loading, setLoading] = useState(false);
  const [currentEvent, setCurrentEvent] = useState({});
  const [name, setName] = useState("");
  const [type, setType] = useState("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [desc, setDesc] = useState("");
  const [img, setImg] = useState("");
  const navigate = useNavigate();

  const { user } = useContext(AuthContext);

  const [isPopupOpen, setIsPopupOpen] = useState(false);
  const [isPopupOpen2, setIsPopupOpen2] = useState(false);

  const handlePopupOpen = () => setIsPopupOpen(true);
  const handlePopupClose = () => setIsPopupOpen(false);
  const handlePopupOpen2 = () => setIsPopupOpen2(true);
  const handlePopupClose2 = () => setIsPopupOpen2(false);

  function handleProgress(e) {
    setCurrentEvent(e);
    handlePopupOpen2();
  }

  const createEvent = async () => {
    try {
      setLoading(true);
      navigate('/venue', { state: {name: name, type: type, date: date, time: time, desc: desc, image: img, committee: user.name } } );
      setLoading(false);
      setRender(false);
      setRender(true);
      handlePopupClose();
      setTimeout(() => {
        getEventData();
      }, 300)
    } catch (error) {
      console.error(error)
    }
  }

  function handleSubmit(e) {
    e.preventDefault();
    createEvent();
  }

  let [committeeEventData, setCommitteeEventData] = useState([]);
  let [pendingEventData, setPendingEventData] = useState([]);
  let [approvedEventData, setApprovedEventData] = useState([]);
  let [rejectedEventData, setRejectedEventData] = useState([]);

  // Data fetching logic (unchanged)
  const getEventData = async () => {
    try {
      setCommitteeEventData([])
      let res = await axios.post('https://eventwizz-backend-student-f2dda0fmcuhycpaj.centralindia-01.azurewebsites.net/events/display/', { headers: { 'Content-Type': 'application/json' } });
      let eventData = await res.data;
      let dummyData = [];
      eventData.map((e) => {
        if (e.committee === user.username) {
          if(!dummyData.includes(e))
            dummyData.push(e);
        }
        setCommitteeEventData(dummyData)
      });
      if (committeeEventData != null) setRender(true);
    } catch (error) {
      console.error(error);
    }
  };
  
  const getApprovedEventData = async () => {
    try {
        let res = await axios.post('https://eventwizz-backend-student-f2dda0fmcuhycpaj.centralindia-01.azurewebsites.net/events/display/student/', { name: user.name }, { headers: { 'Content-Type': 'application/json' } });
        setApprovedEventData(res.data);
        if(res.data) setRender(true);
    } catch (error) {
        console.error(error);
    }
  };

  const getRejectedEventData = async () => {
      try {
          let res = await axios.post('https://eventwizz-backend-student-f2dda0fmcuhycpaj.centralindia-01.azurewebsites.net/events/display/student/rejected/', { name: user.name }, { headers: { 'Content-Type': 'application/json' } });
          setRejectedEventData(res.data);
          if(res.data) setRender(true);
      } catch (error) {
          console.error(error);
      }
  };

  const getPendingEventData = async () => {
      try {
          let res = await axios.post('https://eventwizz-backend-student-f2dda0fmcuhycpaj.centralindia-01.azurewebsites.net/booking/display/pending/', { name: user.name }, { headers: { 'Content-Type': 'application/json' } });
          setPendingEventData(res.data);
          if(res.data) setRender(true);
      } catch (error) {
          console.error(error);
      }
  };

  useEffect(() => {
      getApprovedEventData();
      getRejectedEventData();
      getPendingEventData();
  }, []);

  const EventCard = ({ event, statusColor }) => (
    <div className="w-full max-w-sm bg-slate-800/60 backdrop-blur-md rounded-2xl overflow-hidden border border-white/5 shadow-xl hover:shadow-2xl transition-all duration-300 hover:-translate-y-1 group">
      <div className="h-48 overflow-hidden relative">
        <img className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" src={event.image} alt={event.name} />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900 to-transparent opacity-80" />
      </div>
      <div className="px-6 py-4">
        <h3 className="font-bold text-xl mb-2 text-white truncate">{event.name}</h3>
        <p className="text-slate-400 text-sm line-clamp-2 min-h-[40px]">{event.desc}</p>
      </div>
      <div className="px-6 pt-2 pb-6">
        <div className="flex flex-col gap-2 mb-4">
          <div className="flex items-center text-slate-300 text-sm bg-slate-700/50 px-3 py-1.5 rounded-lg w-max">
            <LocationOnIcon fontSize="small" className="mr-2 text-cyan-400" />
            Room {event.venue}
          </div>
          <div className="flex items-center text-slate-300 text-sm bg-slate-700/50 px-3 py-1.5 rounded-lg w-max">
            <CalendarMonthIcon fontSize="small" className="mr-2 text-cyan-400" />
            {event.date} • {event.time}
          </div>
        </div>
        
        <div className="flex justify-between items-center pt-2 border-t border-white/10">
          <button
            onClick={() => handleProgress(event)}
            className="text-xs font-semibold text-cyan-400 hover:text-cyan-300 flex items-center transition-colors"
          >
            Check Status <KeyboardArrowRightIcon fontSize="small" />
          </button>
          
          {statusColor === 'green' && (
             <button className="bg-cyan-600/20 text-cyan-400 text-xs px-3 py-1.5 rounded-full hover:bg-cyan-600/30 transition-colors" onClick={() => navigate('/details',{ state: { name:event.name } })}>
               Details
             </button>
          )}
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-slate-900">
      <Header />
      <div className="pt-24 pb-12 px-4 sm:px-8">
        
        {/* Action Bar */}
        <div className="max-w-7xl mx-auto flex justify-between items-center mb-12 bg-slate-800/40 p-4 rounded-2xl backdrop-blur-sm border border-white/5">
          <h1 className="text-2xl font-bold text-white">Dashboard</h1>
          <div className="flex gap-4">
            <button
              className="flex items-center gap-2 bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-400 hover:to-emerald-500 text-white px-5 py-2.5 rounded-xl font-medium shadow-lg shadow-green-500/20 transition-all hover:-translate-y-0.5"
              onClick={() => handlePopupOpen()}
            >
              <AddIcon fontSize="small" /> New Event
            </button>
            <button className="flex items-center gap-2 bg-slate-700 hover:bg-slate-600 text-white px-5 py-2.5 rounded-xl font-medium transition-all">
              <RemoveRedEyeIcon fontSize="small" /> All Events
            </button>
          </div>
        </div>

        {/* Create Event Modal */}
        {isPopupOpen && (
          <div className="fixed inset-0 z-[200] flex items-center justify-center p-4 bg-slate-900/90 backdrop-blur-sm">
             <div className="bg-slate-800 rounded-3xl w-full max-w-2xl border border-white/10 shadow-2xl overflow-hidden animate-in fade-in zoom-in duration-200">
              {loading ? (
                <div className="p-12 text-center text-cyan-400 font-bold animate-pulse">Creating Event...</div>
              ) : (
                <div className="p-8">
                  <div className="flex justify-between items-center mb-6 border-b border-white/10 pb-4">
                    <h3 className="text-2xl font-bold text-white">Create New Event</h3>
                    <button onClick={handlePopupClose} className="text-slate-400 hover:text-white transition-colors text-2xl">&times;</button>
                  </div>
                  
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid grid-cols-2 gap-6">
                      <div>
                        <label className="block text-slate-400 text-sm font-medium mb-2">Event Name</label>
                        <input type="text" onChange={(e) => setName(e.target.value)} required className="w-full bg-slate-700/50 border border-slate-600 rounded-xl px-4 py-3 text-white focus:ring-2 focus:ring-cyan-500 focus:border-transparent outline-none transition-all" />
                      </div>
                      <div>
                        <label className="block text-slate-400 text-sm font-medium mb-2">Type</label>
                        <select onChange={(e) => setType(e.target.value)} required className="w-full bg-slate-700/50 border border-slate-600 rounded-xl px-4 py-3 text-white focus:ring-2 focus:ring-cyan-500 outline-none transition-all appearance-none">
                          <option value="Select" disabled selected>Select Type</option>
                          <option value="education">Education</option>
                          <option value="entertainment">Entertainment</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="block text-slate-400 text-sm font-medium mb-2">Description</label>
                      <textarea rows="3" onChange={(e) => setDesc(e.target.value)} required className="w-full bg-slate-700/50 border border-slate-600 rounded-xl px-4 py-3 text-white focus:ring-2 focus:ring-cyan-500 outline-none transition-all resize-none" />
                    </div>

                    <div className="grid grid-cols-2 gap-6">
                      <div>
                         <label className="block text-slate-400 text-sm font-medium mb-2">Date</label>
                         <input type="date" onChange={(e) => setDate(e.target.value)} required className="w-full bg-slate-700/50 border border-slate-600 rounded-xl px-4 py-3 text-white focus:ring-2 focus:ring-cyan-500 outline-none" />
                      </div>
                      <div>
                        <label className="block text-slate-400 text-sm font-medium mb-2">Time</label>
                        <input type="time" onChange={(e) => setTime(e.target.value)} required className="w-full bg-slate-700/50 border border-slate-600 rounded-xl px-4 py-3 text-white focus:ring-2 focus:ring-cyan-500 outline-none" />
                      </div>
                    </div>

                    <div>
                       <label className="block text-slate-400 text-sm font-medium mb-2">Cover Image URL</label>
                       <input type="text" placeholder="https://..." onChange={(e) => setImg(e.target.value)} required className="w-full bg-slate-700/50 border border-slate-600 rounded-xl px-4 py-3 text-white focus:ring-2 focus:ring-cyan-500 outline-none" />
                    </div>

                    <input
                      type="submit"
                      value="Proceed to Venue Selection"
                      className="w-full bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 text-white font-bold py-4 rounded-xl shadow-lg shadow-cyan-500/20 cursor-pointer transition-all mt-4"
                    />
                  </form>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Status Modal */}
        {isPopupOpen2 && (
          <div className="fixed inset-0 z-[200] flex items-center justify-center p-4 bg-slate-900/90 backdrop-blur-sm">
            <div className="bg-slate-800 rounded-3xl p-8 max-w-lg w-full border border-white/10 shadow-2xl relative">
              <button onClick={handlePopupClose2} className="absolute top-4 right-4 text-slate-400 hover:text-white text-xl">&times;</button>
              
              <h3 className="text-xl font-bold text-white mb-8 text-center">Approval Pipeline</h3>
              
              <div className="relative">
                <div className="absolute left-4 top-0 bottom-0 w-0.5 bg-slate-700"></div>
                
                <div className="space-y-8 relative">
                   {/* Step 1 */}
                   <div className="flex items-center gap-4">
                     <div className={`w-8 h-8 rounded-full flex items-center justify-center z-10 ${!currentEvent.is_pending ? 'bg-green-500 text-white' : 'bg-slate-600 text-slate-400'}`}>
                        <div className="w-3 h-3 bg-current rounded-full"></div>
                     </div>
                     <div>
                        <h4 className="text-white font-medium">Department Head</h4>
                        <span className="text-xs text-slate-500">{!currentEvent.is_pending ? "Approved" : "Pending"}</span>
                     </div>
                   </div>
                   {/* Step 2 */}
                   <div className="flex items-center gap-4">
                     <div className={`w-8 h-8 rounded-full flex items-center justify-center z-10 ${currentEvent.is_approved ? 'bg-green-500 text-white' : (currentEvent.is_pending ? 'bg-slate-600' : (currentEvent.is_approved === false ? 'bg-red-500' : 'bg-slate-600'))}`}>
                       <div className="w-3 h-3 bg-current rounded-full"></div>
                     </div>
                     <div>
                        <h4 className="text-white font-medium">Final Decision</h4>
                        <span className="text-xs text-slate-500">
                          {currentEvent.is_pending ? "Waiting..." : (currentEvent.is_approved ? "Approved" : "Rejected")}
                        </span>
                     </div>
                   </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Sections */}
        <div className="space-y-16 max-w-7xl mx-auto">
          <section>
             <div className="flex items-center gap-4 mb-8">
               <div className="w-2 h-8 bg-yellow-500 rounded-full"></div>
               <h2 className="text-3xl font-bold text-white">Pending Approval</h2>
             </div>
             <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
               {render && pendingEventData.map((e) => {
                 if(!(e.is_approved_pri && e.is_approved_dean && e.is_approved_hod && e.is_approved_mentor)){
                   return <EventCard key={e.id} event={e} statusColor="yellow" />;
                 }
               })}
             </div>
          </section>

          <section>
             <div className="flex items-center gap-4 mb-8">
               <div className="w-2 h-8 bg-green-500 rounded-full"></div>
               <h2 className="text-3xl font-bold text-white">Approved Events</h2>
             </div>
             <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
               {render && approvedEventData.map((e) => (
                  <EventCard key={e.id} event={e} statusColor="green" />
               ))}
             </div>
          </section>

          <section>
             <div className="flex items-center gap-4 mb-8">
               <div className="w-2 h-8 bg-red-500 rounded-full"></div>
               <h2 className="text-3xl font-bold text-white">Rejected Events</h2>
             </div>
             <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
               {render && rejectedEventData.map((e) => (
                  <EventCard key={e.id} event={e} statusColor="red" />
               ))}
             </div>
          </section>
        </div>
      </div>
    </div>
  );
}

export default Committee;