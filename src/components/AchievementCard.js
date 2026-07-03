export default function AchievementCard({ title, description, year }) {
  return (
    <div className="group p-8 bg-white rounded-2xl border border-zinc-100 shadow-[0_2px_10px_-3px_rgba(0,0,0,0.05)] hover:shadow-[0_8px_30px_rgb(0,0,0,0.04)] transition-all duration-300 flex flex-col justify-between h-full">
      <div>
        <div className="text-xs font-semibold text-zinc-400 mb-3 tracking-widest uppercase">{year}</div>
        <h3 className="text-xl font-semibold text-zinc-900 tracking-tight mb-3 group-hover:text-blue-600 transition-colors duration-300">
          {title}
        </h3>
        <p className="text-zinc-500 text-sm leading-relaxed">
          {description}
        </p>
      </div>
    </div>
  );
}