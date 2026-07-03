export default function SecondOpinionPage() {
  return (
    <div className="max-w-3xl mx-auto px-6 py-24 w-full">
      <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-zinc-900 mb-4">
        Get a Second Opinion
      </h1>
      <p className="text-lg text-zinc-500 mb-12">
        Unsure about a diagnosis or proposed treatment plan? Upload your digital X-rays and reports for a secure, expert review by Dr. Sharma.
      </p>

      <form className="bg-white p-8 sm:p-10 rounded-3xl border border-zinc-100 shadow-[0_8px_30px_rgb(0,0,0,0.04)]">
        <div className="space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-zinc-700 mb-2">First Name</label>
              <input type="text" className="w-full px-4 py-3 rounded-xl bg-zinc-50 border border-zinc-200 focus:outline-none focus:ring-2 focus:ring-zinc-900 transition-all" />
            </div>
            <div>
              <label className="block text-sm font-medium text-zinc-700 mb-2">Last Name</label>
              <input type="text" className="w-full px-4 py-3 rounded-xl bg-zinc-50 border border-zinc-200 focus:outline-none focus:ring-2 focus:ring-zinc-900 transition-all" />
            </div>
          </div>
          
          <div>
            <label className="block text-sm font-medium text-zinc-700 mb-2">Email Address</label>
            <input type="email" className="w-full px-4 py-3 rounded-xl bg-zinc-50 border border-zinc-200 focus:outline-none focus:ring-2 focus:ring-zinc-900 transition-all" />
          </div>

          <div>
            <label className="block text-sm font-medium text-zinc-700 mb-2">Upload X-Rays / Reports (Optional)</label>
            <div className="w-full px-4 py-8 rounded-xl bg-zinc-50 border border-dashed border-zinc-300 text-center text-sm text-zinc-500">
              Drag and drop files here, or click to browse.
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-zinc-700 mb-2">Briefly describe your concern</label>
            <textarea rows="4" className="w-full px-4 py-3 rounded-xl bg-zinc-50 border border-zinc-200 focus:outline-none focus:ring-2 focus:ring-zinc-900 transition-all"></textarea>
          </div>

          <button type="button" className="w-full bg-zinc-900 text-white font-medium py-4 rounded-xl hover:bg-zinc-800 transition-colors">
            Submit for Review
          </button>
        </div>
      </form>
    </div>
  );
}