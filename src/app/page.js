import Link from 'next/link';
import AchievementCard from '../components/AchievementCard';

export default function Home() {
  // Sample data to map over
  const achievements = [
    {
      year: "2023",
      title: "Fellowship in Implantology",
      description: "Awarded by the International Congress of Oral Implantologists for excellence in dental implant surgery."
    },
    {
      year: "2021",
      title: "Best Dental Clinic Award",
      description: "Recognized by the State Medical Board for maintaining the highest standards in patient care and hygiene."
    },
    {
      year: "2018",
      title: "Advanced Orthodontics Cert",
      description: "Completed specialized training in invisible aligners and modern orthodontic correction techniques."
    }
  ];

  return (
    <div className="flex flex-col items-center w-full">
      {/* Hero Section */}
      <section className="flex flex-col items-center justify-center min-h-[70vh] px-6 text-center w-full max-w-4xl mx-auto">
        <h1 className="text-5xl md:text-7xl font-bold tracking-tighter text-zinc-700 mb-6">
          Precision dentistry. <br className="hidden md:block"/>
          <span className="text-zinc-400">Exceptional care.</span>
        </h1>
        
        <p className="text-lg md:text-xl text-zinc-500 max-w-2xl mb-10 font-light leading-relaxed">
          Over 15 years of experience delivering advanced oral healthcare and transforming smiles with state-of-the-art technology.
        </p>

        <div className="flex items-center space-x-4">
          <Link 
            href="/book" 
            className="flex items-center bg-zinc-900 text-white px-8 py-3.5 rounded-full text-md font-medium hover:bg-zinc-800 transition-all hover:scale-105 shadow-md"
          >
            Book Appointment
          </Link>
        </div>
      </section>

      {/* Achievements Section */}
      <section className="w-full bg-white py-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="mb-12 md:mb-16">
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-zinc-900">
              Credentials & Recognition
            </h2>
            <p className="mt-4 text-zinc-500 text-lg">
              Committed to continuous education and clinical excellence.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {achievements.map((achievement, index) => (
              <AchievementCard 
                key={index}
                year={achievement.year}
                title={achievement.title}
                description={achievement.description}
              />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}