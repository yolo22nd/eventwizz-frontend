import { React, useEffect, useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import axios from "axios";
import "./Venue.css";

const Venue = () => {
  const [selectedValue, setSelectedValue] = useState("1");
  const [render, setRender] = useState(true);
  const [occupiedSeats, setOccupiedSeats] = useState([]);
  const [vacantSeat, setVacantSeat] = useState("");
  const [committeeEventData, setCommitteeEventData] = useState([]);

  const { state } = useLocation();
  const navigate = useNavigate();

  // Logic remains exactly the same
  const handleChange = (event) => {
    setSelectedValue(event.target.value);
    getVacancy();
  };

  const getVacancy = async () => {
    try {
      let res = await axios.post(
        "https://eventwizz-backend-student-f2dda0fmcuhycpaj.centralindia-01.azurewebsites.net/venue/available/",
        { date: state.date },
        { headers: { "Content-Type": "application/json" } }
      );
      let occupied = await res.data.unavailable_venues;
      setOccupiedSeats([]);
      setOccupiedSeats(occupied);
      setTimeout(() => {
        if(occupied[0] !== null){
          occupied.map((o) => {
            if(o.name !== "djs") {
              let el = document.getElementById(`${o.name}`);
              el?.classList.add("occupied");
              el?.classList.remove("vacant");
            }
          });
        }
      }, 300);
      if (occupiedSeats) {
        setRender(true);
      }
    } catch (error) {
      console.error(error);
    }
  };

  const getEventData = async () => {
    try {
      setCommitteeEventData([])
      let res = await axios.post('https://eventwizz-backend-student-f2dda0fmcuhycpaj.centralindia-01.azurewebsites.net/events/display/', { 
        date: state.date
      }, { 
        headers: { 'Content-Type': 'application/json' } 
      });
      let eventData = await res.data;
      let dummyData = [];
      eventData.map((e) => {
        if(!dummyData.includes(e))
          dummyData.push(e);
        setCommitteeEventData(dummyData)
      });
      if (committeeEventData == null) setRender(false);
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    getVacancy();
    getEventData();
  }, []);

  const handleSubmit = async () => {
    try {
      let res = await axios.post(
        "https://eventwizz-backend-student-f2dda0fmcuhycpaj.centralindia-01.azurewebsites.net/events/",
        {
          name: state.name,
          type: state.type,
          desc: state.desc,
          date: state.date,
          image: state.image,
          time: state.time,
          committee: state.committee,
          venue: vacantSeat,
        },
        { headers: { "Content-Type": "application/json" } }
      );
      navigate("/committee");
    } catch (error) {
      console.error(error);
    }
  };

  const handleClick = (event) => {
    // Keep logic identical
    const roomId = event.target.id;
    let rId = "";
    const roomElement = document.getElementById(roomId);
    if (roomId) {
      if (roomElement.classList.contains("vacant")) {
        setVacantSeat(roomId);
        for (let index = 1; index < 25; index++) {
          const el = document.getElementById(`${index}`);
          if (el && el.classList.contains("vacant") && index != roomId) {
            el.classList.remove("selected");
          }
        }
        if (roomElement.classList.contains("selected")) {
          roomElement.classList.remove("selected");
          rId = "";
        } else {
          roomElement.classList.add("selected");
          setVacantSeat(roomId);
        }
      } else {
        rId = "";
      }
    }
  };

  const RoomDiv = ({ id, colSpan, rowSpan, label }) => (
    <div
      className={`room-box vacant text-center transition-all duration-300 ${colSpan} ${rowSpan}`}
      id={id}
      onClick={handleClick}
    >
      <span className="pointer-events-none text-lg mb-1">{label}</span>
      <span className="pointer-events-none text-xs font-normal opacity-70">
        {committeeEventData ? committeeEventData.map((c) => {
          if(c.venue === id){
            return `${c.name}`
          }
        }) : ''}
      </span>
    </div>
  );

  return (
    <div className="min-h-screen bg-slate-900 text-white flex flex-col items-center pt-8">
      <h1 className="text-3xl font-bold mb-6 bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">Select Venue</h1>
      
      <div className="flex items-center gap-4 mb-8 bg-slate-800 p-2 rounded-xl border border-slate-700">
        <label htmlFor="floor" className="text-slate-300 pl-2 font-medium">Floor:</label>
        <select
          value={selectedValue}
          onChange={handleChange}
          className="bg-slate-700 text-white px-4 py-2 rounded-lg outline-none focus:ring-2 focus:ring-cyan-500 border border-slate-600"
        >
          <option value="1">Level 1</option>
          <option value="2">Level 2</option>
        </select>
      </div>

      <div className="bg-slate-800/50 p-8 rounded-3xl border border-white/5 shadow-2xl max-w-5xl w-full mx-4">
        {render && selectedValue === "1" ? (
          <div className="grid grid-cols-12 grid-rows-12 gap-3 h-[600px]">
            <RoomDiv id="1" label="Room 1" colSpan="col-span-2" rowSpan="row-span-3" />
            <RoomDiv id="2" label="Room 2" colSpan="col-span-3" rowSpan="row-span-3" />
            <RoomDiv id="3" label="Room 3" colSpan="" rowSpan="row-span-3" />
            <RoomDiv id="4" label="Room 4" colSpan="col-span-3" rowSpan="row-span-3" />
            <RoomDiv id="5" label="Room 5" colSpan="col-span-3" rowSpan="row-span-5" />
            <RoomDiv id="6" label="Room 6" colSpan="col-span-2" rowSpan="row-span-6" />

            {/* Empty spaces styled as walls/corridors */}
            <div className="bg-slate-900/50 rounded-lg col-span-2 row-span-6 border border-slate-700/30"></div>
            <div className="bg-slate-900/50 rounded-lg col-span-2 row-span-6 border border-slate-700/30"></div>

            <RoomDiv id="7" label="Room 7" colSpan="col-span-3" rowSpan="row-span-6" />
            <RoomDiv id="8" label="Room 8" colSpan="col-span-3" rowSpan="row-span-4" />

            <div className="bg-emerald-500/10 text-emerald-500 flex items-center justify-center font-bold rounded-lg col-span-2 row-span-3 border border-emerald-500/30">Entrance</div>
            <div className="bg-slate-900/50 rounded-lg row-span-3"></div>

            <RoomDiv id="9" label="Room 9" colSpan="col-span-2" rowSpan="row-span-3" />
            <RoomDiv id="10" label="Room 10" colSpan="col-span-2" rowSpan="row-span-3" />
            <RoomDiv id="11" label="Room 11" colSpan="col-span-2" rowSpan="row-span-3" />
            <RoomDiv id="12" label="Room 12" colSpan="col-span-3" rowSpan="row-span-3" />
          </div>
        ) : null}

        {render && selectedValue === "2" ? (
             <div className="grid grid-cols-12 grid-rows-12 gap-3 h-[600px]">
             {/* Floor 2 mapping following same pattern as original but with new component */}
             <RoomDiv id="13" label="Room 13" colSpan="col-span-2" rowSpan="row-span-3" />
             <RoomDiv id="14" label="Room 14" colSpan="col-span-3" rowSpan="row-span-3" />
             <RoomDiv id="15" label="Room 15" colSpan="" rowSpan="row-span-3" />
             <RoomDiv id="16" label="Room 16" colSpan="col-span-3" rowSpan="row-span-3" />
             <RoomDiv id="17" label="Room 17" colSpan="col-span-3" rowSpan="row-span-5" />
             <RoomDiv id="18" label="Room 18" colSpan="col-span-2" rowSpan="row-span-6" />
             
             <div className="bg-slate-900/50 rounded-lg col-span-2 row-span-6 border border-slate-700/30"></div>
             <div className="bg-slate-900/50 rounded-lg col-span-2 row-span-6 border border-slate-700/30"></div>

             <RoomDiv id="19" label="Room 19" colSpan="col-span-3" rowSpan="row-span-6" />
             <RoomDiv id="20" label="Room 20" colSpan="col-span-3" rowSpan="row-span-4" />

             <div className="bg-emerald-500/10 text-emerald-500 flex items-center justify-center font-bold rounded-lg col-span-2 row-span-3 border border-emerald-500/30">Entrance</div>
             <div className="bg-slate-900/50 rounded-lg row-span-3"></div>
             
             <RoomDiv id="21" label="Room 21" colSpan="col-span-2" rowSpan="row-span-3" />
             <RoomDiv id="22" label="Room 22" colSpan="col-span-2" rowSpan="row-span-3" />
             <RoomDiv id="23" label="Room 23" colSpan="col-span-2" rowSpan="row-span-3" />
             <RoomDiv id="24" label="Room 24" colSpan="col-span-3" rowSpan="row-span-3" />
           </div>
        ) : null}
      </div>

      <div className="fixed bottom-8 w-full max-w-5xl px-8 flex justify-between items-center bg-slate-800/90 backdrop-blur-md p-4 rounded-full border border-white/10 shadow-2xl">
        <div className="flex items-center gap-6">
          <div className="flex items-center gap-2">
             <div className="w-4 h-4 rounded bg-slate-700 border border-slate-600"></div>
             <span className="text-slate-300 text-sm">Occupied</span>
          </div>
          <div className="flex items-center gap-2">
             <div className="w-4 h-4 rounded bg-slate-800 border border-slate-600"></div>
             <span className="text-slate-300 text-sm">Vacant</span>
          </div>
          <div className="flex items-center gap-2">
             <div className="w-4 h-4 rounded bg-emerald-500 border border-emerald-400 shadow-[0_0_10px_rgba(16,185,129,0.5)]"></div>
             <span className="text-white text-sm font-bold">Selected</span>
          </div>
        </div>

        <button
          className="bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 text-white px-8 py-3 rounded-full font-bold shadow-lg shadow-cyan-500/30 hover:-translate-y-1 transition-all"
          onClick={handleSubmit}
        >
          Confirm Venue Selection
        </button>
      </div>
    </div>
  );
};

export default Venue;