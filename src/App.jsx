import React from 'react'
import { Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Home from './pages/Home'
import About from './pages/About'
import Services from './pages/Services'
import Packages from './pages/Packages'
import Projects from './pages/Projects'
import Locations from './pages/Locations'
import Contact from './pages/Contact'
import PartnerCollaboration from './pages/PartnerCollaboration'
import Book from './pages/Book'



export default function App() {
  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-b from-slate-900 to-slate-800 text-slate-50">
      <Navbar />
      
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/services" element={<Services />} />
          <Route path="/packages" element={<Packages />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/locations" element={<Locations />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/partners" element={<PartnerCollaboration />} />
          <Route path="/book" element={<Book />} />
        </Routes>
      
      <Footer />
    </div>
  )
}
