import React, { useEffect, useState, useContext } from "react";
import Header from "../components/Header";
import DoneIcon from "@mui/icons-material/Done";
import CloseIcon from "@mui/icons-material/Close";
import CloseOutlinedIcon from '@mui/icons-material/CloseOutlined';
import AuthContext from "../context/AuthContext";
import RemoveRedEyeIcon from "@mui/icons-material/RemoveRedEye";
import axios from 'axios';

function Faculty() {
  const [render, setRender] = useState(false);
  const [render2, setRender2] = useState(false);
  const [currentEvent, setCurrentEvent] = useState({});
  const [isPopupOpen, setIsPopupOpen] = useState(false);
  const [pendingEvents,setPendingEvents] = useState([]);
  const [previousEvents,setPreviousEvents] = useState([]);
  const {user} = useContext(AuthContext)

  const handlePopup = (e) => {
      setCurrentEvent(e);
      setIsPopupOpen(true);
  };

  const getPendingEvents = async () => {
    try {
        let res = await axios.post('https://eventwizz-backend-student-f2dda0fmcuhycpaj.centralindia-01.azurewebsites.net/events/display/student/pending/', { fac_id: user.fac_id }, { headers: { 'Content-Type': 'application/json' } });
        setPendingEvents(res.data.booking_list);
        if(res.data.booking_list) setRender(true);
      } catch (error) {
        console.error(error);
      }
  };
    
  const getPreviousEvents = async () => {
      try {
        let res = await axios.get('https://eventwizz-backend-student-f2dda0fmcuhycpaj.centralindia-01.azurewebsites.net/booking/display/', { headers: { 'Content-Type': 'application/json' } });
        setPreviousEvents(res.data);
        if(res.data) setRender2(true);
    } catch (error) {
        console.error(error);
    }
  };

  useEffect(() => {
    getPendingEvents();
    getPreviousEvents();
  }, []);

  async function approveAll() {
    let a = document.getElementById("approveAll").checked;
    if (a) {
        let b = window.confirm("Are you sure you want to approve all the pending requests?");
        if (b === true) {
            try {
                for (let ev of pendingEvents) {
                    await axios.post('https://eventwizz-backend-student-f2dda0fmcuhycpaj.centralindia-01.azurewebsites.net/approve/', {
                        fac_id: user.fac_id,
                        event_name: ev.name
                    }, { headers:{ 'Content-Type':'application/json' } });
                }
                alert("All requests accepted")
            } catch (e) { console.log(e); }
        } else {
            document.getElementById("approveAll").checked = false;
        }
    }
  }

  async function handleAccept(e) {
    await axios.post('https://eventwizz-backend-student-f2dda0fmcuhycpaj.centralindia-01.azurewebsites.net/approve/', {
        fac_id: user.fac_id,
        event_name: e.name
    }, { headers:{ 'Content-Type':'application/json' } })
    getPendingEvents()
    getPreviousEvents()
  }

  async function handleReject(e) {
    try {
        let pass = prompt("Enter password to proceed");
        let response = await axios.post('https://eventwizz-backend-student-f2dda0fmcuhycpaj.centralindia-01.azurewebsites.net/reject/', {
            fac_id: user.fac_id,
            event_name: e.name,
            password: pass
        }, { headers:{ 'Content-Type':'application/json' } });
        if (response.status === 200) {
            alert("Request Rejected");
        } else {
            alert("Wrong password. Request still pending");
        }
    } catch (error) { console.error(error); }
  }

  return (
    <div className="min-h-screen bg-slate-900 pb-20">
      <Header />
      <div className="pt-24 max-w-7xl mx-auto px-4 sm:px-8">
        
        {/* Pending Section */}
        <div className="flex justify-between items-end border-b border-slate-700 pb-4 mb-8">
           <h1 className="text-3xl font-bold text-white">Pending Requests</h1>
           <div className="flex items-center bg-slate-800 px-4 py-2 rounded-lg border border-slate-700">
            <input
              type="checkbox"
              id="approveAll"
              className="w-5 h-5 rounded border-gray-500 text-cyan-600 focus:ring-cyan-500 bg-gray-700"
              onClick={() => approveAll()}
            />
            <label htmlFor="approveAll" className="ml-3 text-slate-300 font-medium cursor-pointer">
              Approve All
            </label>
          </div>
        </div>

        <div className="grid gap-6">
          {render && pendingEvents.map((e) => (
             <div key={e.name} className="bg-slate-800/60 backdrop-blur-md rounded-2xl p-6 border border-white/5 flex flex-col md:flex-row gap-6 shadow-xl hover:shadow-2xl transition-all hover:border-cyan-500/30">
                <img src={e.image} alt="" className="w-full md:w-48 h-32 object-cover rounded-xl" />
                
                <div className="flex-grow">
                   <h2 className="text-2xl font-bold text-white mb-2">{e.name}</h2>
                   <div className="flex gap-6 text-slate-400 text-sm mb-4">
                      <span className="bg-slate-700/50 px-3 py-1 rounded-lg">Venue: {e.venue}</span>
                      <span className="bg-slate-700/50 px-3 py-1 rounded-lg">Date: {e.date}</span>
                   </div>
                   <button onClick={() => handlePopup(e)} className="text-cyan-400 hover:text-cyan-300 underline text-sm">
                     View Full Details
                   </button>
                </div>

                <div className="flex md:flex-col justify-center gap-4 min-w-[140px]">
                   <button 
                     onClick={() => handleAccept(e)}
                     className="flex items-center justify-center gap-2 bg-green-500/20 hover:bg-green-500 text-green-400 hover:text-white px-4 py-2 rounded-xl transition-all duration-300"
                   >
                     Accept <DoneIcon fontSize="small"/>
                   </button>
                   <button 
                     onClick={() => handleReject(e)}
                     className="flex items-center justify-center gap-2 bg-red-500/20 hover:bg-red-500 text-red-400 hover:text-white px-4 py-2 rounded-xl transition-all duration-300"
                   >
                     Reject <CloseIcon fontSize="small"/>
                   </button>
                </div>
             </div>
          ))}
          {pendingEvents.length === 0 && <div className="text-slate-500 text-center py-8">No pending requests.</div>}
        </div>

        {/* Previous Section */}
        <h1 className="text-3xl font-bold text-white mt-16 mb-8 border-b border-slate-700 pb-4">History</h1>
        <div className="grid gap-6 opacity-80 hover:opacity-100 transition-opacity">
          {render2 && previousEvents?.map((e) => (
             <div key={e.name} className="bg-slate-800/40 rounded-2xl p-6 border border-white/5 flex flex-col md:flex-row gap-6">
                <img src={e.image} alt="" className="w-full md:w-32 h-24 object-cover rounded-xl grayscale hover:grayscale-0 transition-all" />
                <div className="flex-grow flex items-center justify-between">
                   <div>
                      <h2 className="text-xl font-bold text-slate-300">{e.name}</h2>
                      <div className="text-slate-500 text-sm mt-1">{e.date} • Room {e.venue}</div>
                   </div>
                   
                   <div className="flex items-center gap-4">
                      {!e.is_approved ? (
                        <span className="flex items-center gap-1 text-green-500 bg-green-500/10 px-3 py-1 rounded-full text-sm font-medium">
                          Approved <DoneIcon fontSize="small"/>
                        </span>
                      ) : (
                         // Logic for rejected could be added here if backend supports it
                         <span className="text-slate-500 text-sm">Processed</span>
                      )}
                      <button onClick={() => handlePopup(e)} className="text-slate-400 hover:text-white">
                        <RemoveRedEyeIcon />
                      </button>
                   </div>
                </div>
             </div>
          ))}
        </div>
      </div>

      {/* Detail Modal */}
      {isPopupOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
          <div className="bg-slate-800 p-8 rounded-2xl max-w-lg w-full border border-white/10 relative">
            <button onClick={() => setIsPopupOpen(false)} className="absolute top-4 right-4 text-slate-400 hover:text-white"><CloseOutlinedIcon/></button>
            <h2 className='font-bold text-cyan-400 text-2xl mb-4'>{currentEvent.name}</h2>
            <div className="space-y-3 text-slate-300">
               <p><strong className="text-slate-500 uppercase text-xs">Committee:</strong> <br/> {currentEvent.committee}</p>
               <p><strong className="text-slate-500 uppercase text-xs">Description:</strong> <br/> {currentEvent.desc}</p>
               <div className="grid grid-cols-2 gap-4">
                  <p><strong className="text-slate-500 uppercase text-xs">Date:</strong> <br/> {currentEvent.date}</p>
                  <p><strong className="text-slate-500 uppercase text-xs">Time:</strong> <br/> {currentEvent.time}</p>
                  <p><strong className="text-slate-500 uppercase text-xs">Venue:</strong> <br/> {currentEvent.venue}</p>
               </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Faculty;