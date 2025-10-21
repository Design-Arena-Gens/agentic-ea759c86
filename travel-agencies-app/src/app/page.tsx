import { AgencyTable } from "@/components/AgencyTable";

export default function Home() {
  return (
    <div className="min-h-screen bg-slate-50 px-6 py-12 text-slate-900 dark:bg-slate-950 dark:text-slate-100">
      <div className="mx-auto flex max-w-6xl flex-col gap-10">
        <header className="space-y-3">
          <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
            Mumbai &amp; Gurgaon Travel Agencies Intelligence Deck
          </h1>
          <p className="max-w-3xl text-sm text-slate-600 dark:text-slate-400">
            Curated list of 50 Ministry-recognized operators with enriched contact
            data, visa handling profile, and source documentation. Filter, search, or
            export in seconds.
          </p>
        </header>
        <AgencyTable />
      </div>
    </div>
  );
}
