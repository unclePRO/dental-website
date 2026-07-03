export default function PatientCornerPage() {
  const faqs = [
    { q: "What should I expect during my first visit?", a: "Your first visit includes a comprehensive examination, digital X-rays if necessary, and a detailed consultation to discuss your oral health goals." },
    { q: "Do you accept insurance?", a: "We provide detailed invoices that you can submit to your insurance provider for reimbursement. Please check with our front desk for specific network affiliations." },
    { q: "What is the post-op care for extractions?", a: "Bite softly on the gauze pad for 45 minutes, avoid rinsing vigorously, and stick to soft, cold foods for the first 24 hours." }
  ];

  return (
    <div className="max-w-4xl mx-auto px-6 py-24 w-full">
      <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-zinc-900 mb-6">
        Patient Corner
      </h1>
      <p className="text-lg text-zinc-500 mb-16">
        Resources, instructions, and frequently asked questions to ensure your treatment journey is smooth and informed.
      </p>

      <div className="space-y-12">
        <section>
          <h2 className="text-2xl font-semibold text-zinc-900 mb-6">Frequently Asked Questions</h2>
          <div className="space-y-6">
            {faqs.map((faq, idx) => (
              <div key={idx} className="pb-6 border-b border-zinc-100">
                <h4 className="text-lg font-medium text-zinc-900 mb-2">{faq.q}</h4>
                <p className="text-zinc-500 leading-relaxed">{faq.a}</p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}