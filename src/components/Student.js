import React, { useState, useEffect, useContext } from 'react';
import slide1 from "../assets/slide1.jpg";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Header from './Header';
import CloseOutlinedIcon from '@mui/icons-material/CloseOutlined';
import NotificationsIcon from '@mui/icons-material/Notifications';
import CalendarMonthIcon from '@mui/icons-material/CalendarMonth';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import AccessTimeIcon from '@mui/icons-material/AccessTime';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

const Student = () => {
  const settings = {
    dots: true,
    infinite: true,
    speed: 800,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 4000,
    arrows: false,
  };

  const [isPopupOpen, setIsPopupOpen] = useState(false);
  const [render, setRender] = useState(false);
  const [events, setEvents] = useState([]);
  const [currentEvent, setCurrentEvent] = useState({});
  const navigate = useNavigate();

  const handlePopupOpen = (e) => {
    setCurrentEvent(e);
    setIsPopupOpen(true);
  };

  const handlePopupClose = () => {
    setIsPopupOpen(false);
  };

  const openbuy = (eventId) => {
    return navigate('/buy/' + eventId, { state: { eventId: eventId } });
  };

  const fetchData = async () => {
    try {
      let response = await axios.post('https://eventwizz-backend-student-f2dda0fmcuhycpaj.centralindia-01.azurewebsites.net/events/all/', { headers: { 'Content-Type': 'application/json' } });
      const data = response.data;
      setEvents(data);
      if (events) setRender(true);
    } catch (error) {
      console.error('Error fetching data:', error);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  return (
    <div className="bg-slate-900 min-h-screen">
      <Header />
      
      {/* Hero Section */}
      <div className='relative pt-24 pb-12 bg-gradient-to-b from-slate-900 to-indigo-950'>
        <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
          <h1 className='text-4xl md:text-6xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-500 mb-8'>
            Discover Events
          </h1>
          
          <div className='rounded-3xl overflow-hidden shadow-2xl border border-white/10'>
            <Slider {...settings}>
              {[slide1, "https://www.adobe.com/content/dam/www/us/en/events/overview-page/eventshub_evergreen_opengraph_1200x630_2x.jpg", "https://www.pcma.org/wp-content/uploads/2018/10/trillion-main.jpg"].map((img, idx) => (
                <div key={idx} className="relative h-[50vh] outline-none">
                   <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-transparent opacity-80" />
                  <img src={img} alt="" className='w-full h-full object-cover' />
                </div>
              ))}
            </Slider>
          </div>
        </div>
      </div>

      <div className='flex flex-col lg:flex-row max-w-7xl mx-auto px-4 gap-8 pb-12'>
        {/* Events Grid */}
        <div className='lg:w-3/4'>
          <div className='flex items-center gap-4 mb-8 border-b border-slate-700 pb-4'>
            <h2 className='text-3xl font-bold text-white'>Upcoming Events</h2>
            <div className='h-1 flex-grow bg-gradient-to-r from-cyan-500 to-transparent rounded-full'></div>
          </div>

          <div className='grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8'>
            {render && events.map((event, index) => (
              <div key={index} className='group bg-slate-800/40 backdrop-blur-sm rounded-2xl overflow-hidden border border-white/5 hover:border-cyan-500/50 transition-all duration-300 hover:shadow-xl hover:shadow-cyan-500/10 hover:-translate-y-2 flex flex-col'>
                <div className='h-48 overflow-hidden relative'>
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 to-transparent z-10" />
                  <img src={event.image} className='w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500' alt={event.name} />
                  <span className="absolute top-4 right-4 z-20 bg-cyan-500/90 text-white text-xs font-bold px-3 py-1 rounded-full backdrop-blur-sm shadow-lg">
                    {event.committee}
                  </span>
                </div>
                
                <div className="p-6 flex flex-col flex-grow">
                  <h3 className='text-xl font-bold text-white mb-2 line-clamp-1 group-hover:text-cyan-400 transition-colors'>{event.name}</h3>
                  <div className="flex items-center text-slate-400 text-sm mb-4">
                    <CalendarMonthIcon fontSize="small" className="mr-1 text-cyan-500" />
                    <span>{event.date}</span>
                  </div>
                  <button 
                    className='mt-auto w-full bg-slate-700 hover:bg-gradient-to-r hover:from-cyan-600 hover:to-blue-600 text-white font-medium py-2.5 rounded-xl transition-all duration-300 shadow-lg'
                    onClick={() => handlePopupOpen(event)}
                  >
                    View Details
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Notifications Sidebar */}
        <div className='lg:w-1/4'>
          <div className='bg-slate-800/40 backdrop-blur-md rounded-3xl p-6 border border-white/5 sticky top-24'>
            <div className='flex items-center gap-2 mb-6 text-white'>
              <div className="p-2 bg-red-500/20 rounded-lg text-red-500">
                <NotificationsIcon />
              </div>
              <h3 className='text-xl font-bold'>Updates</h3>
            </div>

            <div className='space-y-4'>
              {[1, 2, 3].map((_, i) => (
                <div key={i} className='p-4 rounded-xl bg-slate-700/30 hover:bg-slate-700/50 transition-colors border-l-4 border-red-500'>
                  <p className='text-slate-200 font-medium text-sm'>LOC 5.0 Hackathon coming soon!</p>
                  <p className='text-slate-500 text-xs mt-1'>2 hours ago</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Modern Modal */}
      {isPopupOpen && (
        <div className="fixed inset-0 z-[200] flex items-center justify-center p-4 bg-slate-900/90 backdrop-blur-sm">
          <div className="bg-slate-800 rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-y-auto border border-white/10 shadow-2xl relative animate-in fade-in zoom-in duration-300">
            <button 
              onClick={handlePopupClose} 
              className='absolute top-4 right-4 p-2 text-slate-400 hover:text-white bg-slate-700/50 rounded-full hover:bg-red-500 transition-colors'
            >
              <CloseOutlinedIcon />
            </button>
            
            <div className="h-48 relative">
              <img src={currentEvent.image} alt="" className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-800 to-transparent" />
            </div>

            <div className="p-8">
              <span className="text-cyan-400 text-sm font-bold tracking-wider uppercase mb-2 block">{currentEvent.committee}</span>
              <h2 className='text-3xl font-bold text-white mb-6'>{currentEvent.name}</h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                <div className="space-y-4">
                  <div className="flex items-start text-slate-300">
                    <CalendarMonthIcon className="mr-3 text-cyan-500" />
                    <div>
                      <span className="block text-xs text-slate-500 uppercase">Date</span>
                      <span className="font-medium">{currentEvent.date}</span>
                    </div>
                  </div>
                  <div className="flex items-start text-slate-300">
                    <AccessTimeIcon className="mr-3 text-cyan-500" />
                    <div>
                      <span className="block text-xs text-slate-500 uppercase">Time</span>
                      <span className="font-medium">{currentEvent.time}</span>
                    </div>
                  </div>
                  <div className="flex items-start text-slate-300">
                    <LocationOnIcon className="mr-3 text-cyan-500" />
                    <div>
                      <span className="block text-xs text-slate-500 uppercase">Venue</span>
                      <span className="font-medium">{currentEvent.venue}</span>
                    </div>
                  </div>
                </div>
                
                <div className="bg-slate-700/30 p-4 rounded-xl">
                  <span className="block text-xs text-slate-500 uppercase mb-2">Description</span>
                  <p className="text-slate-300 text-sm leading-relaxed">{currentEvent.desc}</p>
                </div>
              </div>

              <button 
                onClick={() => openbuy(currentEvent.id)} 
                className='w-full bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white font-bold py-4 rounded-xl shadow-lg shadow-cyan-500/20 transform hover:-translate-y-1 transition-all'
              >
                Register Now
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Student;