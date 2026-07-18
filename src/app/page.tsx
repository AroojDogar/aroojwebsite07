"use client";

import React, { useState } from "react";

interface Review {
  id: number;
  user: string;
  rating: number;
  comment: string;
}

interface Doctor {
  id: number;
  name: string;
  specialty: string;
  rating: string;
  reviewsCount: string;
  experience: string;
  fee: number;
  image: string;
  availableToday: boolean;
  description: string;
  reviews: Review[];
}

const DOCTORS_DATA: Doctor[] = [
  {
    id: 1,
    name: "Dr. Sarah Ahmed",
    specialty: "General Physician",
    rating: "4.9",
    reviewsCount: "120",
    experience: "8 Years",
    fee: 45,
    image: "👩‍⚕️",
    availableToday: true,
    description: "Specializes in family medicine, routine health checkups, and common seasonal illnesses.",
    reviews: [{ id: 1, user: "Alex Mercer", rating: 5, comment: "Extremely professional with diagnostics." }]
  },
  {
    id: 2,
    name: "Dr. Asif Khan",
    specialty: "Cardiologist",
    rating: "5.0",
    reviewsCount: "95",
    experience: "15 Years",
    fee: 90,
    image: "👨‍⚕️",
    availableToday: true,
    description: "Expert in heart health, managing blood pressure, cholesterol, and cardiovascular conditions.",
    reviews: [{ id: 1, user: "David Miller", rating: 5, comment: "The best choice for chronic heart care." }]
  },
  {
    id: 3,
    name: "Dr. Zainab Bilal",
    specialty: "Dermatologist",
    rating: "4.7",
    reviewsCount: "84",
    experience: "6 Years",
    fee: 60,
    image: "👩‍⚕️",
    availableToday: false,
    description: "Specialized care for skin allergies, hair fall control, acne treatments, and skin health.",
    reviews: [{ id: 1, user: "Jonathan Doe", rating: 4, comment: "Clear skin recovery plan provided." }]
  },
  {
    id: 4,
    name: "Dr. Bilal Mansoor",
    specialty: "Pediatrician",
    rating: "4.8",
    reviewsCount: "112",
    experience: "10 Years",
    fee: 55,
    image: "👨‍⚕️",
    availableToday: true,
    description: "Dedicated healthcare, vaccination monitoring, and growth tracking for infants and kids.",
    reviews: [{ id: 1, user: "Sara Malik", rating: 5, comment: "Super gentle and amazing behavior with infants." }]
  },
  {
    id: 5,
    name: "Dr. Clara Oswald",
    specialty: "Psychiatrist",
    rating: "4.9",
    reviewsCount: "140",
    experience: "12 Years",
    fee: 80,
    image: "👩‍⚕️",
    availableToday: true,
    description: "Providing mental health therapy, anxiety management, and cognitive behavioral counseling.",
    reviews: [{ id: 1, user: "Robert P.", rating: 5, comment: "Life-changing stress therapy sessions." }]
  },
  {
    id: 6,
    name: "Dr. Faisal Riaz",
    specialty: "Orthopedic",
    rating: "4.6",
    reviewsCount: "73",
    experience: "9 Years",
    fee: 70,
    image: "👨‍⚕️",
    availableToday: false,
    description: "Expertise in bone health, joint pain relief, muscle injuries, and fracture recovery solutions.",
    reviews: [{ id: 1, user: "Ken Masters", rating: 4, comment: "Excellent knee fracture treatment guidelines." }]
  }
];

const PRESET_SYMPTOMS = ["Fever", "Cough & Cold", "Heart Palpitations", "Skin Inflammation", "Anxiety & Stress", "Joint Pain"];

export default function TelehealthPortal() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedSpecialty, setSelectedSpecialty] = useState("All");
  const [selectedDoctor, setSelectedDoctor] = useState<Doctor | null>(null);
  const [bookingStep, setBookingStep] = useState<"list" | "details" | "success" | "livecall">("list");
  const [selectedTime, setSelectedTime] = useState("");
  const [selectedSymptoms, setSelectedSymptoms] = useState<string[]>([]);
  const [isMicOn, setIsMicOn] = useState(true);
  const [isCamOn, setIsCamOn] = useState(true);

  const toggleSymptom = (symptom: string) => {
    setSelectedSymptoms(prev => 
      prev.includes(symptom) ? prev.filter(s => s !== symptom) : [...prev, symptom]
    );
  };

  const filteredDoctors = DOCTORS_DATA.filter((doc) => {
    const matchesSearch = doc.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          doc.specialty.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesSpecialty = selectedSpecialty === "All" || doc.specialty === selectedSpecialty;
    return matchesSearch && matchesSpecialty;
  });

  const timeSlots = ["09:00 AM", "10:30 AM", "11:00 AM", "04:30 PM", "06:00 PM"];

  return (
    <div className="min-h-screen bg-slate-100 text-slate-800 font-sans selection:bg-teal-600 selection:text-white antialiased pb-16">
      
      {/* EMERGENCY HEADER */}
      <div className="bg-slate-900 text-slate-300 text-xs py-2 px-4 text-center font-medium border-b border-slate-800 tracking-wide">
        🚨 Emergency Care: For life-threatening emergencies, please dial <a href="tel:911" className="text-rose-400 font-bold underline ml-1">911</a> immediately.
      </div>

      {/* SYRINGE DESIGN NAVBAR */}
      <div className="max-w-7xl mx-auto px-4 pt-8 pb-4">
        <div className="flex items-center justify-center w-full max-w-5xl mx-auto drop-shadow-[0_10px_20px_rgba(15,23,42,0.08)]">
          
          {/* LEFT: THE NEEDLE */}
          <div className="flex items-center flex-shrink-0 relative">
            <div className="w-16 h-[3px] bg-gradient-to-r from-transparent via-slate-400 to-slate-300 rounded-l shadow-inner" />
            <div className="w-5 h-7 bg-gradient-to-b from-teal-200 via-teal-100 to-teal-300 rounded-l-md border-y border-l border-slate-300/80 shadow-sm" />
            <div className="w-4 h-11 bg-gradient-to-b from-slate-400 via-slate-300 to-slate-500 border-y border-l border-slate-400 z-10 rounded-sm" />
          </div>

          {/* CENTER: SYRINGE MAIN BARREL (WEBSITE HEADER CONTENTS) */}
          <header className="flex-1 bg-white/70 backdrop-blur-md h-16 border-y border-slate-300 flex items-center justify-between px-8 relative overflow-hidden">
            <div className="absolute inset-y-0 left-0 bg-gradient-to-r from-teal-500/10 via-sky-500/20 to-indigo-500/15 w-[65%] border-r-2 border-indigo-500/30 pointer-events-none select-none" />
            
            {/* Measurement Marks on Syringe */}
            <div className="absolute inset-x-0 top-0 h-2.5 flex justify-between px-12 opacity-60 select-none pointer-events-none text-[8px] font-mono text-slate-400 font-bold tracking-tighter">
              <span>| 0.5ml</span>
              <span>| 1.0ml</span>
              <span>| 1.5ml</span>
              <span>| 2.0ml</span>
              <span>| max</span>
            </div>

            <div className="flex items-center gap-2 cursor-pointer relative z-10" onClick={() => setBookingStep("list")}>
              <span className="text-slate-900 font-black tracking-tight text-xl bg-gradient-to-r from-teal-600 to-indigo-600 bg-clip-text text-transparent">
                HealthEaze
              </span>
            </div>

            <nav className="hidden md:flex items-center gap-8 text-xs font-bold text-slate-600 relative z-10 tracking-wide">
              <span className="hover:text-teal-600 cursor-pointer transition-colors" onClick={() => setBookingStep("list")}>Find Doctors</span>
              <span className="hover:text-teal-600 cursor-pointer transition-colors">My Appointments</span>
              <span className="hover:text-teal-600 cursor-pointer transition-colors">Medical Catalog</span>
            </nav>

            <div className="flex items-center gap-3 relative z-10">
              <span className="inline-flex items-center gap-1.5 text-[9px] uppercase font-bold tracking-wider bg-slate-100 text-slate-600 px-3 py-1 rounded-full border border-slate-200">
                <span className="w-1.5 h-1.5 rounded-full bg-teal-500 animate-pulse" />
                Verified Portal
              </span>
            </div>
          </header>

          {/* RIGHT: PLUNGER SHAFT & MECHANICAL GRIP */}
          <div className="flex items-center flex-shrink-0 relative">
            <div className="w-3.5 h-20 bg-gradient-to-b from-slate-300 via-slate-200 to-slate-400 border border-slate-400 rounded-sm shadow-sm z-10" />
            <div className="w-20 h-5 bg-gradient-to-b from-slate-200 via-slate-100 to-slate-300 border-y border-slate-300 shadow-inner flex items-center justify-center">
              <div className="w-full h-[1px] bg-slate-400" />
            </div>
            <div className="w-5 h-14 bg-gradient-to-b from-slate-400 via-slate-300 to-slate-500 border border-slate-500 rounded-r-xl shadow-md flex items-center justify-center cursor-pointer">
              <div className="w-2 h-8 bg-slate-600/30 rounded" />
            </div>
          </div>

        </div>
      </div>

      {/* MAIN CONTAINER */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        
        {/* VIEW 1: HOME PAGE & LISTING */}
        {bookingStep === "list" && (
          <div className="space-y-8">
            
            {/* Simple Clean Hero Banner */}
            <div className="bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900 rounded-3xl p-8 md:p-12 text-white shadow-xl relative overflow-hidden border border-slate-800">
              <div className="max-w-xl space-y-4 relative z-10">
                <span className="bg-teal-500/10 text-teal-400 text-[10px] font-bold px-3 py-1.5 rounded-full uppercase tracking-widest border border-teal-500/20">
                  Certified Telemedicine Platform
                </span>
                <h1 className="text-3xl md:text-5xl font-black leading-tight tracking-tight text-white">
                  Consult Professional Medical Specialists.
                </h1>
                <p className="text-slate-400 text-xs md:text-sm font-light leading-relaxed">
                  Book secure video appointments with experienced medical specialists from the comfort of your home.
                </p>
              </div>
            </div>

            {/* Filters Bar */}
            <div className="bg-white p-4 rounded-2xl shadow-sm border border-slate-200/80 flex flex-col lg:flex-row gap-4 items-center justify-between">
              <input
                type="text"
                placeholder="Search by doctor name or specialty..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full lg:w-96 pl-4 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none text-xs font-semibold"
              />

              <div className="flex gap-2 overflow-x-auto w-full lg:w-auto py-1 no-scrollbar">
                {["All", "General Physician", "Cardiologist", "Dermatologist", "Pediatrician", "Psychiatrist", "Orthopedic"].map((spec) => (
                  <button
                    key={spec}
                    onClick={() => setSelectedSpecialty(spec)}
                    className={`px-3.5 py-2 rounded-xl text-[11px] font-bold whitespace-nowrap transition-all ${
                      selectedSpecialty === spec
                        ? "bg-teal-600 text-white shadow-md shadow-teal-200"
                        : "bg-slate-50 text-slate-600 hover:bg-slate-100 border border-slate-200/60"
                    }`}
                  >
                    {spec}
                  </button>
                ))}
              </div>
            </div>

            {/* Doctor Cards */}
            <div>
              <h2 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-5">
                Available Physicians ({filteredDoctors.length})
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredDoctors.map((doctor) => (
                  <div 
                    key={doctor.id} 
                    className="bg-white border border-slate-200/80 rounded-2xl p-5 hover:shadow-lg hover:border-slate-300 transition-all flex flex-col justify-between group"
                  >
                    <div>
                      <div className="flex items-start gap-4">
                        <div className="w-12 h-12 bg-slate-50 rounded-xl flex items-center justify-center text-2xl border border-slate-100">
                          {doctor.image}
                        </div>
                        <div className="space-y-1">
                          <div className="flex items-center gap-2">
                            <h3 className="font-bold text-slate-900 text-sm group-hover:text-teal-600 transition-colors">
                              {doctor.name}
                            </h3>
                            {doctor.availableToday && (
                              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" title="Available Today" />
                            )}
                          </div>
                          <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">{doctor.specialty}</p>
                          <div className="text-[10px] text-amber-600 font-bold bg-amber-50 px-2 py-0.5 rounded-md w-fit">
                            ⭐ {doctor.rating}
                          </div>
                        </div>
                      </div>

                      {/* Simple Professional Doctor Description */}
                      <p className="mt-4 text-xs text-slate-600 leading-relaxed font-light min-h-[36px]">
                        {doctor.description}
                      </p>

                      <div className="grid grid-cols-2 gap-4 my-4 border-y border-slate-100 py-3 text-xs text-slate-500">
                        <div>
                          <span className="block text-slate-400 text-[10px]">Experience</span>
                          <span className="font-bold text-slate-800">{doctor.experience}</span>
                        </div>
                        <div>
                          <span className="block text-slate-400 text-[10px]">Session Fee</span>
                          <span className="font-bold text-slate-800">${doctor.fee}.00</span>
                        </div>
                      </div>
                    </div>

                    <button 
                      onClick={() => {
                        setSelectedDoctor(doctor);
                        setBookingStep("details");
                      }}
                      className="w-full py-3 bg-slate-900 text-white font-bold rounded-xl text-[10px] uppercase tracking-wider transition-all hover:bg-teal-600"
                    >
                      Book Appointment
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* VIEW 2: APPOINTMENT SCHEDULER */}
        {bookingStep === "details" && selectedDoctor && (
          <div className="max-w-4xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-6">
            
            <div className="lg:col-span-2 bg-white border border-slate-200 rounded-3xl p-6 shadow-sm space-y-6">
              <button onClick={() => setBookingStep("list")} className="text-[10px] uppercase tracking-wider text-slate-400 hover:text-teal-600 font-bold transition-colors">
                ← Return to Listing
              </button>

              <div className="flex items-center gap-4 border-b border-slate-100 pb-4">
                <div className="w-14 h-14 bg-slate-50 rounded-xl flex items-center justify-center text-3xl border">
                  {selectedDoctor.image}
                </div>
                <div>
                  <h2 className="text-lg font-bold text-slate-900">{selectedDoctor.name}</h2>
                  <p className="text-slate-500 text-xs uppercase font-bold tracking-wider">{selectedDoctor.specialty}</p>
                </div>
              </div>

              {/* Time Slots */}
              <div className="space-y-3">
                <h3 className="font-bold text-slate-900 text-xs uppercase tracking-wider text-slate-400">1. Select Available Time Slot</h3>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                  {timeSlots.map((slot) => (
                    <button
                      key={slot}
                      onClick={() => setSelectedTime(slot)}
                      className={`py-2.5 px-3 rounded-xl text-xs font-semibold transition-all border ${
                        selectedTime === slot ? "bg-teal-600 text-white border-teal-600 shadow-sm" : "bg-slate-50 border-slate-200 text-slate-600"
                      }`}
                    >
                      {slot}
                    </button>
                  ))}
                </div>
              </div>

              {/* Patient Symptoms Selection */}
              <div className="space-y-3">
                <h3 className="font-bold text-slate-900 text-xs uppercase tracking-wider text-slate-400">2. Select Your Current Symptoms</h3>
                <div className="flex flex-wrap gap-2">
                  {PRESET_SYMPTOMS.map((symptom) => {
                    const isSelected = selectedSymptoms.includes(symptom);
                    return (
                      <button
                        key={symptom}
                        type="button"
                        onClick={() => toggleSymptom(symptom)}
                        className={`px-3 py-1.5 rounded-xl text-xs transition-all border ${
                          isSelected ? "bg-teal-50 text-teal-700 border-teal-300 font-bold" : "bg-slate-50 text-slate-500 border-slate-200"
                        }`}
                      >
                        {isSelected ? `✓ ${symptom}` : `+ ${symptom}`}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* File Upload Area */}
              <div className="space-y-3">
                <h3 className="font-bold text-slate-900 text-xs uppercase tracking-wider text-slate-400">3. Upload Medical History Records (Optional)</h3>
                <div className="border-2 border-dashed border-slate-200 bg-slate-50 p-5 rounded-xl text-center cursor-pointer hover:border-teal-500 transition-colors">
                  <span className="block text-xs font-bold text-slate-700">Drop previous laboratory files or prescriptions</span>
                  <span className="block text-[9px] text-slate-400 mt-1">Accepts standard PDF or Image files up to 10MB</span>
                </div>
              </div>

              {/* Proceed Trigger */}
              <div className="pt-4 border-t border-slate-100">
                <button
                  disabled={!selectedTime}
                  onClick={() => setBookingStep("success")}
                  className={`w-full py-4 font-bold rounded-xl text-xs uppercase tracking-widest text-white transition-all ${
                    selectedTime ? "bg-teal-600 hover:bg-teal-700 shadow-md" : "bg-slate-300 cursor-not-allowed"
                  }`}
                >
                  Confirm and Finalize (${selectedDoctor.fee}.00)
                </button>
              </div>
            </div>

            {/* Reviews Section */}
            <div className="bg-white border border-slate-200 rounded-3xl p-5 shadow-sm space-y-4 h-fit">
              <h3 className="font-bold text-slate-900 text-sm uppercase tracking-wider text-slate-400">Patient Experiences</h3>
              <div className="space-y-3">
                {selectedDoctor.reviews.map((rev) => (
                  <div key={rev.id} className="p-3 bg-slate-50 rounded-xl border border-slate-100 space-y-1">
                    <div className="flex justify-between items-center text-[11px]">
                      <span className="font-bold text-slate-700">{rev.user}</span>
                      <span className="text-amber-500">★ {rev.rating}.0</span>
                    </div>
                    <p className="text-xs text-slate-500 leading-normal font-light">"{rev.comment}"</p>
                  </div>
                ))}
              </div>
            </div>

          </div>
        )}

        {/* VIEW 3: SUCCESS CONFIRMATION */}
        {bookingStep === "success" && selectedDoctor && (
          <div className="max-w-md mx-auto bg-white border border-slate-200 rounded-3xl p-8 shadow-md text-center space-y-6">
            <div className="w-12 h-12 bg-teal-50 text-teal-600 rounded-full flex items-center justify-center text-xl mx-auto shadow-inner">
              ✓
            </div>
            <div className="space-y-1">
              <h2 className="text-xl font-black text-slate-900 uppercase tracking-tight">Appointment Confirmed</h2>
              <p className="text-slate-400 text-xs">Your personal digital consultation room is ready.</p>
            </div>

            <div className="bg-slate-50 rounded-xl p-4 text-left text-xs space-y-2.5 border">
              <p className="text-slate-500">Assigned Consultant: <span className="font-bold text-slate-800 float-right">{selectedDoctor.name}</span></p>
              <p className="text-slate-500">Scheduled Time: <span className="font-bold text-teal-600 float-right">{selectedTime} (Today)</span></p>
            </div>

            <button
              onClick={() => setBookingStep("livecall")}
              className="w-full py-3.5 bg-gradient-to-r from-teal-600 to-indigo-600 text-white font-bold text-xs uppercase tracking-widest rounded-xl shadow-md transition-opacity hover:opacity-95"
            >
              Enter Consultation Room
            </button>
          </div>
        )}

        {/* VIEW 4: LIVE SECURE VIDEO CONSULTATION ROOM */}
        {bookingStep === "livecall" && selectedDoctor && (
          <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-4 bg-slate-950 rounded-3xl overflow-hidden shadow-2xl border border-slate-800">
            
            <div className="lg:col-span-3 flex flex-col justify-between relative bg-slate-900 h-[480px]">
              
              <div className="absolute top-0 left-0 right-0 bg-gradient-to-b from-slate-950/90 to-transparent px-6 py-4 text-white flex items-center justify-between text-[10px] z-20">
                <div className="flex items-center gap-2 font-bold text-rose-500 uppercase tracking-widest">
                  <span className="w-2 h-2 bg-rose-600 rounded-full animate-ping" />
                  Live Call Active
                </div>
                <div className="text-slate-300">
                  Doctor: <span className="text-teal-400 font-bold">{selectedDoctor.name}</span>
                </div>
              </div>

              {/* Main Simulated Video Feed */}
              <div className="flex-1 flex items-center justify-center">
                {isCamOn ? (
                  <div className="text-center space-y-3">
                    <div className="text-[6rem] bg-slate-800/40 w-32 h-32 rounded-full flex items-center justify-center mx-auto shadow-2xl animate-pulse">
                      {selectedDoctor.image}
                    </div>
                    <p className="text-slate-400 font-bold text-xs uppercase tracking-wider">{selectedDoctor.name} is speaking...</p>
                  </div>
                ) : (
                  <p className="text-slate-500 text-xs uppercase tracking-widest">Doctor feed hidden</p>
                )}

                {/* Patient Frame Preview */}
                <div className="absolute bottom-6 right-6 w-24 h-32 bg-slate-950 rounded-xl border border-slate-800 shadow-2xl flex flex-col items-center justify-center overflow-hidden">
                  <div className="text-2xl">👤</div>
                  <span className="text-[9px] text-slate-500 mt-2 font-bold uppercase tracking-wider">You</span>
                </div>
              </div>

              {/* Hardware Toggles Bar */}
              <div className="bg-slate-950 border-t border-slate-900 p-4 flex items-center justify-between relative z-20">
                <div className="flex gap-2">
                  <button onClick={() => setIsMicOn(!isMicOn)} className={`px-3 py-2 rounded-xl text-[10px] font-bold uppercase tracking-wider ${isMicOn ? 'bg-slate-800 text-slate-300' : 'bg-rose-600 text-white'}`}>
                    {isMicOn ? "Mute Mic" : "Unmute Mic"}
                  </button>
                  <button onClick={() => setIsCamOn(!isCamOn)} className={`px-3 py-2 rounded-xl text-[10px] font-bold uppercase tracking-wider ${isCamOn ? 'bg-slate-800 text-slate-300' : 'bg-rose-600 text-white'}`}>
                    {isCamOn ? "Stop Video" : "Start Video"}
                  </button>
                </div>

                <button 
                  onClick={() => {
                    setBookingStep("list");
                    setSelectedDoctor(null);
                    setSelectedTime("");
                    setSelectedSymptoms([]);
                  }}
                  className="px-5 py-2 bg-rose-600 text-white text-[10px] font-bold uppercase tracking-widest rounded-xl shadow-lg"
                >
                  End Session 📞
                </button>
              </div>
            </div>

            {/* Sidebar Notes Tracker */}
            <div className="bg-slate-950 border-t lg:border-t-0 lg:border-l border-slate-800 flex flex-col justify-between h-[480px]">
              <div className="p-4 border-b border-slate-900">
                <h3 className="text-white font-bold text-xs uppercase tracking-wider">Doctor Notes & Timeline</h3>
              </div>
              
              <div className="flex-1 p-4 overflow-y-auto space-y-3 text-[10px] no-scrollbar">
                <div className="bg-slate-900 border border-slate-800/80 p-2.5 rounded-xl text-slate-300">
                  <span className="block font-bold text-teal-400 mb-0.5 uppercase tracking-wide">Security Channel</span>
                  Session encrypted end-to-end successfully.
                </div>
                <div className="bg-slate-900 p-2.5 rounded-xl text-slate-300 self-start">
                  <span className="block font-bold text-indigo-400 mb-0.5">{selectedDoctor.name}</span>
                  Hello. I am reviewing your health details. Let's start the live medical consultation.
                </div>
              </div>

              <div className="p-3 border-t border-slate-900">
                <input type="text" disabled placeholder="Chat logs connected..." className="w-full bg-slate-900 border border-slate-800 rounded-xl p-2 text-xs text-slate-500 cursor-not-allowed" />
              </div>
            </div>

          </div>
        )}

      </main>
    </div>
  );
}