import './App.css'
import React from 'react';
import { BrowserRouter ,Routes, Route, } from 'react-router-dom'
import LandingPage from './pages/LandingPage'; // Import the new page
import Loginpage from "./pages/Loginpage";
import Createpage from "./pages/Createpage"
import Registerpage from "./pages/Registerpage"
import StudentRoutes from "./utils/StudentRoutes";
import FacultyRoutes from "./utils/FacultyRoutes";
import CommitteeRoutes from "./utils/CommitteeRoutes";
import Committee from "./pages/Committee";
import Buy from './components/Buy';
import DisplayRazorPay from './components/DisplayRazorPay';

import { AuthProvider } from './context/AuthContext';
import Faculty from './pages/Faculty';
import Student from './components/Student';
import Venue from './components/Venue';
import Form from './components/Form';
import DetailsPage from './pages/DetailsPage';


function App() {
  return (
    <div className="App">
      <BrowserRouter>
          <AuthProvider>  
            <Routes>
              {/* PUBLIC ROUTES */}
              <Route path='/' element={<LandingPage/>} /> {/* New Landing Page */}
              <Route path='/login' element={<Loginpage/>} />  
              <Route path='/register' element={<Registerpage/>} />
              <Route path="/form/:encoded_data"  element={<Form/>}/>

              {/* PROTECTED ROUTES */}
              <Route element={<StudentRoutes/>}>
                <Route path='/student' element={<Student/>}/>
                <Route exact path='/pay' element={<DisplayRazorPay/>}/>
                <Route path="/buy/:id"  element={<Buy/>}/>
              </Route>

              <Route element={<CommitteeRoutes/>}>
                <Route path="/create/:id"  element={<Createpage/>}/>
                <Route path='/committee' element={<Committee/>}/>
                <Route path='/venue' element={<Venue/>}/>
                <Route path="/details"  element={<DetailsPage/>}/>
              </Route>
              <Route element={<FacultyRoutes/>}>
                <Route path='/Faculty' element={<Faculty/>}/>
              </Route>
            </Routes>
          </AuthProvider>
      </BrowserRouter>
    </div>
  );
}

export default App;