"use client";

import { useMemo, useState } from "react";
import agencies from "@/data/travelAgencies.json";
import type { TravelAgency } from "@/types/travelAgency";

const cityOptions = [
  { label: "All Cities", value: "all" },
  { label: "Mumbai", value: "Mumbai" },
  { label: "Gurgaon", value: "Gurgaon" },
];

const visaOptions: Array<{ label: string; value: TravelAgency["visa_service"] | "all" }> = [
  { label: "All Visa Services", value: "all" },
  { label: "Visa", value: "Visa" },
  { label: "eVisa", value: "eVisa" },
  { label: "Visa & eVisa", value: "Both" },
  { label: "No Signal Yet", value: "Unknown" },
];

const visaBadgeStyles: Record<TravelAgency["visa_service"], string> = {
  Visa: "bg-blue-100 text-blue-800 dark:bg-blue-900/40 dark:text-blue-200",
  eVisa: "bg-purple-100 text-purple-800 dark:bg-purple-900/40 dark:text-purple-200",
  Both: "bg-emerald-100 text-emerald-800 dark:bg-emerald-900/40 dark:text-emerald-200",
  Unknown: "bg-slate-100 text-slate-600 dark:bg-slate-900/40 dark:text-slate-200",
};

const dataset = agencies as TravelAgency[];

export function AgencyTable() {
  const [cityFilter, setCityFilter] = useState<string>("all");
  const [visaFilter, setVisaFilter] = useState<typeof visaOptions[number]["value"]>("all");
  const [searchTerm, setSearchTerm] = useState<string>("");

  const filteredAgencies = useMemo(() => {
    const term = searchTerm.trim().toLowerCase();
    return dataset.filter((agency) => {
      const matchesCity = cityFilter === "all" || agency.city === cityFilter;
      const matchesVisa = visaFilter === "all" || agency.visa_service === visaFilter;
      const matchesSearch =
        term.length === 0 ||
        [
          agency.name,
          agency.address,
          agency.emails.join(" "),
          agency.phones.join(" "),
        ]
          .join(" ")
          .toLowerCase()
          .includes(term);

      return matchesCity && matchesVisa && matchesSearch;
    });
  }, [cityFilter, visaFilter, searchTerm]);

  const aggregates = useMemo(() => {
    const total = dataset.length;
    const byCity = dataset.reduce<Record<string, number>>((acc, agency) => {
      acc[agency.city] = (acc[agency.city] ?? 0) + 1;
      return acc;
    }, {});
    const byVisa = dataset.reduce<Record<TravelAgency["visa_service"], number>>(
      (acc, agency) => {
        acc[agency.visa_service] = (acc[agency.visa_service] ?? 0) + 1;
        return acc;
      },
      { Visa: 0, eVisa: 0, Both: 0, Unknown: 0 }
    );

    return { total, byCity, byVisa };
  }, []);

  return (
    <section className="w-full">
      <header className="mb-8 space-y-4">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <p className="text-sm text-slate-600 dark:text-slate-400">
              Verified IATO-recognized agencies covering Mumbai and Gurgaon with full
              contact and visa-service signals. Use the filters or download the CSV for
              spreadsheet work.
            </p>
          </div>
          <a
            href="/data/travel_agencies.csv"
            download
            className="inline-flex items-center justify-center rounded-md bg-blue-600 px-4 py-2 text-sm font-medium text-white shadow transition hover:bg-blue-500"
          >
            Download CSV
          </a>
        </div>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-lg border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-700 dark:bg-slate-900">
            <p className="text-xs uppercase tracking-wide text-slate-500 dark:text-slate-400">Agencies</p>
            <p className="text-2xl font-semibold">{aggregates.total}</p>
          </div>
          {cityOptions
            .filter((option) => option.value !== "all")
            .map(({ label, value }) => (
              <div
                key={value}
                className="rounded-lg border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-700 dark:bg-slate-900"
              >
                <p className="text-xs uppercase tracking-wide text-slate-500 dark:text-slate-400">{label}</p>
                <p className="text-2xl font-semibold">{aggregates.byCity[value] ?? 0}</p>
              </div>
            ))}
          <div className="rounded-lg border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-700 dark:bg-slate-900">
            <p className="text-xs uppercase tracking-wide text-slate-500 dark:text-slate-400">Visa + eVisa</p>
            <p className="text-2xl font-semibold">{aggregates.byVisa.Both}</p>
          </div>
        </div>
      </header>

      <div className="mb-6 grid gap-4 lg:grid-cols-[1fr_repeat(2,_160px)]">
        <label className="flex flex-col gap-1 text-sm">
          <span className="font-medium text-slate-700 dark:text-slate-200">Search</span>
          <input
            type="search"
            value={searchTerm}
            onChange={(event) => setSearchTerm(event.target.value)}
            placeholder="Search by name, address, email or phone"
            className="rounded-md border border-slate-300 bg-white px-3 py-2 text-sm shadow-sm focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/30 dark:border-slate-700 dark:bg-slate-900"
          />
        </label>

        <label className="flex flex-col gap-1 text-sm">
          <span className="font-medium text-slate-700 dark:text-slate-200">City</span>
          <select
            value={cityFilter}
            onChange={(event) => setCityFilter(event.target.value)}
            className="rounded-md border border-slate-300 bg-white px-3 py-2 text-sm shadow-sm focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/30 dark:border-slate-700 dark:bg-slate-900"
          >
            {cityOptions.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </label>

        <label className="flex flex-col gap-1 text-sm">
          <span className="font-medium text-slate-700 dark:text-slate-200">Visa Capability</span>
          <select
            value={visaFilter}
            onChange={(event) =>
              setVisaFilter(event.target.value as typeof visaOptions[number]["value"])
            }
            className="rounded-md border border-slate-300 bg-white px-3 py-2 text-sm shadow-sm focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/30 dark:border-slate-700 dark:bg-slate-900"
          >
            {visaOptions.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </label>
      </div>

      <div className="overflow-x-auto rounded-lg border border-slate-200 shadow-sm dark:border-slate-800">
        <table className="min-w-full divide-y divide-slate-200 text-left text-sm dark:divide-slate-700">
          <thead className="bg-slate-50 dark:bg-slate-800/60">
            <tr className="text-xs uppercase tracking-wide text-slate-500 dark:text-slate-400">
              <th className="px-4 py-3">#</th>
              <th className="px-4 py-3">Agency</th>
              <th className="px-4 py-3">City</th>
              <th className="px-4 py-3">Address</th>
              <th className="px-4 py-3">Phones</th>
              <th className="px-4 py-3">Emails</th>
              <th className="px-4 py-3">Visa</th>
              <th className="px-4 py-3">Source</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200 bg-white dark:divide-slate-800 dark:bg-slate-900">
            {filteredAgencies.map((agency, index) => (
              <tr key={agency.name} className="align-top">
                <td className="px-4 py-3 text-xs text-slate-500 dark:text-slate-400">
                  {index + 1}
                </td>
                <td className="px-4 py-3 font-medium text-slate-900 dark:text-slate-100">
                  {agency.website ? (
                    <a
                      href={agency.website}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-blue-600 underline-offset-2 hover:underline dark:text-blue-400"
                    >
                      {agency.name}
                    </a>
                  ) : (
                    agency.name
                  )}
                </td>
                <td className="px-4 py-3 whitespace-nowrap">{agency.city}</td>
                <td className="px-4 py-3 min-w-[220px]">{agency.address}</td>
                <td className="px-4 py-3">
                  <ul className="space-y-1">
                    {agency.phones.map((phone) => (
                      <li key={phone}>
                        <a
                          href={`tel:${phone.replace(/[^+0-9]/g, "")}`}
                          className="text-blue-600 underline-offset-2 hover:underline dark:text-blue-400"
                        >
                          {phone}
                        </a>
                      </li>
                    ))}
                  </ul>
                </td>
                <td className="px-4 py-3">
                  <ul className="space-y-1">
                    {agency.emails.map((email) => (
                      <li key={email}>
                        <a
                          href={`mailto:${email}`}
                          className="text-blue-600 underline-offset-2 hover:underline dark:text-blue-400"
                        >
                          {email}
                        </a>
                      </li>
                    ))}
                  </ul>
                </td>
                <td className="px-4 py-3">
                  <span
                    className={`inline-flex items-center rounded-full px-2.5 py-1 text-xs font-semibold ${visaBadgeStyles[agency.visa_service]}`}
                  >
                    {agency.visa_service}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <a
                    href={agency.detail_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-blue-600 underline-offset-2 hover:underline dark:text-blue-400"
                  >
                    IATO Record
                  </a>
                </td>
              </tr>
            ))}
            {filteredAgencies.length === 0 && (
              <tr>
                <td colSpan={8} className="px-4 py-6 text-center text-sm text-slate-500 dark:text-slate-400">
                  No agencies match the current filters.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </section>
  );
}
