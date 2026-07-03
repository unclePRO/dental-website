import Link from 'next/link';

export default function Navbar() {
  const links = [
    { name: 'Clinic', href: '/clinic' },
    { name: 'Specialities', href: '/specialities' },
    { name: 'Gallery', href: '/gallery' },
    { name: 'Patient Corner', href: '/patient-corner' },
    { name: 'Second Opinion', href: '/second-opinion' },
    { name: 'Contact', href: '/contact' },
  ];

  return (
    <nav className="fixed top-0 w-full z-50 bg-gray-300 backdrop-blur-md border-b border-zinc-200/50 transition-all">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        {/* Brand */}
        <Link href="/" className="text-xl font-semibold tracking-tight text-zinc-900 shrink-0">
         Shree Shree <span className="font-light text-zinc-400">Dental Care</span>
        </Link>

        {/* Center Links (Hidden on mobile) */}
        <div className="hidden lg:flex items-center space-x-6 text-sm font-medium text-zinc-500">
          {links.map((link) => (
            <Link key={link.name} href={link.href} className="hover:text-zinc-900 transition-colors">
              {link.name}
            </Link>
          ))}
        </div>

        {/* Call to Action */}
        <Link 
          href="/book" 
          className="bg-zinc-900 text-white px-5 py-2 rounded-full text-sm font-medium hover:bg-zinc-800 transition-colors shrink-0"
        >
          Book
        </Link>
      </div>
    </nav>
  );
}