import LeadForm from '../components/LeadForm';

const markets = [
  { city: 'Fort Lauderdale, FL', service: 'Garage Door Repair', searches: '2,820/mo', score: 77 },
  { city: 'New Brunswick, NJ', service: 'AC Repair', searches: '1,300/mo', score: 82 },
  { city: 'Columbia, SC', service: 'Multiple home services', searches: 'High openings', score: 36 },
  { city: 'Charlotte, NC', service: 'Garage Door', searches: 'Strong', score: 84 },
];

export default function Home() {
  return (
    <main className="max-w-4xl mx-auto px-4 py-12">
      <h1 className="text-4xl font-bold mb-4">Need a Pro Fast? Demand is High, Supply is Low.</h1>
      <p className="text-lg mb-8 text-slate-700">
        In many US towns, garage door, HVAC, and roofing pros are booked solid for weeks. 
        We connect you with available local providers who can actually take the job.
      </p>

      <div className="grid md:grid-cols-2 gap-6 mb-12">
        {markets.map((m) => (
          <div key={m.city} className="bg-white p-6 rounded-lg shadow">
            <h2 className="font-semibold text-xl">{m.service}</h2>
            <p className="text-slate-600">{m.city}</p>
            <p className="mt-2 text-sm">~{m.searches} Google searches · Gap score {m.score}</p>
          </div>
        ))}
      </div>

      <section className="bg-white p-8 rounded-xl shadow-lg">
        <h2 className="text-2xl font-bold mb-4">Request Service (Free Quote)</h2>
        <LeadForm />
      </section>

      <p className="mt-12 text-sm text-slate-500">
        Built for markets where demand exceeds supply. Data credit: Town Demand. 
        Providers: join the network and get exclusive leads.
      </p>
    </main>
  );
}
