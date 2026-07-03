import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="border-t border-zinc-200/50 bg-white py-12 mt-auto">
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center text-sm text-zinc-500">
        <p>© {new Date().getFullYear()} Dr. Sharma Dental Clinic. All rights reserved.</p>
        <div className="flex space-x-6 mt-4 md:mt-0">
          <Link href="/privacy" className="hover:text-zinc-900 transition-colors">Privacy Policy</Link>
          <Link href="/terms" className="hover:text-zinc-900 transition-colors">Terms of Service</Link>
        </div>
      </div>
    </footer>
  );
}