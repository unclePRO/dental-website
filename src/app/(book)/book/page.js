"use client";

import { useState } from 'react';
import { Calendar, Clock, CheckCircle2 } from 'lucide-react';
import Link from 'next/link';

// --- MOCK DATA ---
// Only these dates will appear in the dropdown. 
// "Exception days" (like July 8th here) are simply excluded from the array.
const mockAvailableSlots = [
  { 
    date: '2026-07-06', 
    label: 'Monday, July 6', 
    times: ['09:00 AM', '10:30 AM', '02:00 PM', '04:00 PM'] 
  },
  { 
    date: '2026-07-07', 
    label: 'Tuesday, July 7', 
    times: ['10:00 AM', '01:30 PM', '03:00 PM'] 
  },
  // July 8th is an exception/holiday, so it is omitted.
  { 
    date: '2026-07-09', 
    label: 'Thursday, July 9', 
    times: ['09:30 AM', '11:00 AM'] 
  },
  { 
    date: '2026-07-10', 
    label: 'Friday, July 10', 
    times: ['08:00 AM', '02:30 PM', '05:00 PM'] 
  }
];

export default function BookAppointmentPage() {
  // State Management
  const [selectedDate, setSelectedDate] = useState('');
  const [selectedTime, setSelectedTime] = useState('');
  const [formData, setFormData] = useState({ name: '', email: '', phone: '' });
  
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  // Derived state for the currently selected date's available times
  const availableTimes = mockAvailableSlots.find(slot => slot.date === selectedDate)?.times || [];

  // Handlers
  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    // --- MOCK DB REQUEST ---
    // Simulating a network request to Prisma/Backend
    await new Promise((resolve) => setTimeout(resolve, 1500));
    
    console.log("Saved to mock Prisma DB:", {
      date: selectedDate,
      time: selectedTime,
      patient: formData
    });

    setIsSubmitting(false);
    setShowSuccess(true);
  };

  return (
    <div className="max-w-2xl mx-auto px-6 py-24 w-full bg-white relative">
      
      <div className="mb-12">
        <h1 className="text-4xl font-bold tracking-tight text-zinc-900 mb-4">
          Book an Appointment
        </h1>
        <p className="text-zinc-500 text-lg">
          Select an available date and time below. Our team will review your request and send a confirmation shortly.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-10">
        
        {/* Step 1: Select Date */}
        <section>
          <label className="flex items-center text-sm font-semibold text-zinc-900 uppercase tracking-wider mb-4">
            <Calendar className="w-4 h-4 mr-2" />
            1. Select Date
          </label>
          <div className="relative">
            <select
              value={selectedDate}
              onChange={(e) => {
                setSelectedDate(e.target.value);
                setSelectedTime(''); // Reset time when date changes
              }}
              required
              className="w-full appearance-none bg-white border border-zinc-200 text-zinc-900 px-5 py-4 rounded-xl focus:outline-none focus:ring-2 focus:ring-zinc-900 transition-all cursor-pointer"
            >
              <option value="" disabled>Choose an available date...</option>
              {mockAvailableSlots.map((slot) => (
                <option key={slot.date} value={slot.date}>
                  {slot.label}
                </option>
              ))}
            </select>
            {/* Custom dropdown arrow for sleekness */}
            <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-5 text-zinc-500">
              <svg className="fill-current h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20">
                <path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z" />
              </svg>
            </div>
          </div>
        </section>

        {/* Step 2: Select Time (Only visible if a date is selected) */}
        {selectedDate && (
          <section className="animate-in fade-in slide-in-from-bottom-4 duration-500">
            <label className="flex items-center text-sm font-semibold text-zinc-900 uppercase tracking-wider mb-4">
              <Clock className="w-4 h-4 mr-2" />
              2. Select Time
            </label>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              {availableTimes.map((time) => (
                <button
                  key={time}
                  type="button"
                  onClick={() => setSelectedTime(time)}
                  className={`py-3 px-4 rounded-xl text-sm font-medium transition-all duration-200 border ${
                    selectedTime === time
                      ? 'bg-zinc-900 text-white border-zinc-900 shadow-md'
                      : 'bg-white text-zinc-600 border-zinc-200 hover:border-zinc-400 hover:bg-zinc-50'
                  }`}
                >
                  {time}
                </button>
              ))}
            </div>
          </section>
        )}

        {/* Step 3: Patient Details (Only visible if time is selected) */}
        {selectedTime && (
          <section className="animate-in fade-in slide-in-from-bottom-4 duration-500 space-y-5">
            <label className="flex items-center text-sm font-semibold text-zinc-900 uppercase tracking-wider mb-2">
              3. Patient Details
            </label>
            
            <div>
              <input
                type="text"
                name="name"
                placeholder="Full Name"
                value={formData.name}
                onChange={handleInputChange}
                required
                className="w-full bg-white border border-zinc-200 text-zinc-900 px-5 py-4 rounded-xl focus:outline-none focus:ring-2 focus:ring-zinc-900 transition-all placeholder:text-zinc-400"
              />
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <input
                type="email"
                name="email"
                placeholder="Email Address"
                value={formData.email}
                onChange={handleInputChange}
                required
                className="w-full bg-white border border-zinc-200 text-zinc-900 px-5 py-4 rounded-xl focus:outline-none focus:ring-2 focus:ring-zinc-900 transition-all placeholder:text-zinc-400"
              />
              <input
                type="tel"
                name="phone"
                placeholder="Phone Number"
                value={formData.phone}
                onChange={handleInputChange}
                required
                className="w-full bg-white border border-zinc-200 text-zinc-900 px-5 py-4 rounded-xl focus:outline-none focus:ring-2 focus:ring-zinc-900 transition-all placeholder:text-zinc-400"
              />
            </div>
          </section>
        )}

        {/* Submit Button */}
        <button
          type="submit"
          disabled={!selectedDate || !selectedTime || isSubmitting}
          className="w-full bg-zinc-900 text-white font-medium py-4 rounded-xl hover:bg-zinc-800 transition-all disabled:opacity-50 disabled:cursor-not-allowed mt-8"
        >
          {isSubmitting ? 'Confirming...' : 'Confirm Appointment'}
        </button>

      </form>

      {/* Success Modal Overlay */}
      {showSuccess && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-zinc-900/40 backdrop-blur-sm animate-in fade-in duration-300">
          <div className="bg-white rounded-3xl p-8 md:p-12 max-w-md w-full shadow-2xl flex flex-col items-center text-center animate-in zoom-in-95 duration-300">
            <div className="w-16 h-16 bg-green-50 rounded-full flex items-center justify-center mb-6">
              <CheckCircle2 className="w-8 h-8 text-green-600" />
            </div>
            <h2 className="text-2xl font-bold text-zinc-900 mb-2">Booking Sent!</h2>
            <p className="text-zinc-500 mb-8 leading-relaxed">
              Your request for <strong>{mockAvailableSlots.find(s => s.date === selectedDate)?.label}</strong> at <strong>{selectedTime}</strong> has been sent to Dr. Sharma. We will email you a confirmation shortly.
            </p>
            <Link 
              href="/"
              className="w-full bg-zinc-100 text-zinc-900 font-medium py-4 rounded-xl hover:bg-zinc-200 transition-colors"
            >
              Return Home
            </Link>
          </div>
        </div>
      )}
      
    </div>
  );
}