export default function ContactPage() {
  const contactInfo = {
    address: "123 Healthcare Boulevard, Medical District, City, 10001",
    phone: "+1 (555) 123-4567",
    email: "hello@drsharmadental.com",
    hours: [
      { day: "Monday - Friday", time: "9:00 AM - 7:00 PM" },
      { day: "Saturday", time: "9:00 AM - 2:00 PM" },
      { day: "Sunday", time: "Closed (Emergencies Only)" }
    ]
  };

  return (
    <div className="max-w-7xl mx-auto px-6 py-24 w-full flex flex-col md:flex-row gap-16">
      <div className="w-full md:w-1/2">
        <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-zinc-900 mb-6">
          Contact Us
        </h1>
        <p className="text-lg text-zinc-500 mb-12">
          We are here to assist you. Reach out to schedule an appointment or inquire about our services.
        </p>

        <div className="space-y-8">
          <div>
            <h3 className="text-sm font-semibold text-zinc-900 uppercase tracking-wider mb-2">Visit Us</h3>
            <p className="text-zinc-500">{contactInfo.address}</p>
          </div>
          
          <div>
            <h3 className="text-sm font-semibold text-zinc-900 uppercase tracking-wider mb-2">Contact</h3>
            <p className="text-zinc-500">{contactInfo.phone}</p>
            <p className="text-zinc-500">{contactInfo.email}</p>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-zinc-900 uppercase tracking-wider mb-2">Hours of Operation</h3>
            <ul className="space-y-1">
              {contactInfo.hours.map((h, idx) => (
                <li key={idx} className="flex justify-between max-w-sm text-zinc-500">
                  <span>{h.day}</span>
                  <span className="font-medium text-zinc-900">{h.time}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Map Placeholder */}
      <div className="w-full md:w-1/2">
        <div className="w-full h-96 md:h-full min-h-[400px] bg-zinc-100 rounded-3xl flex items-center justify-center text-zinc-400">
          [Google Maps Embed]
        </div>
      </div>
    </div>
  );
}