import React from 'react';
import {BrowserRouter, Routes, Route} from 'react-router-dom';
import Home from './templates/home';
import Dashboard from './templates/dashboard';
import Invoice from './templates/invoice';
import Login from './templates/login';
import Register from './templates/register';
import Trailapi from './templates/trail_api';
import GenerateInvoice from './templates/generate_invoice';
import MessageBox from './components/messagebox';
function App() {
  return (
    <div>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path='/login' element={<Login />} />
          <Route path='/register' element={<Register />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/invoice" element={<Invoice />} />
          <Route path="/trail_api" element={<Trailapi />} />
          <Route path="/generate_invoice" element={<GenerateInvoice />} />
          <Route path="/messagebox" element={<MessageBox />} />
        </Routes>
      </BrowserRouter>     
    </div>
  );
}

export default App;
