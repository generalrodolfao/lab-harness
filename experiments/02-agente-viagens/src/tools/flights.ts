/**
 * flights.search — seam mock | api
 * Contrato: specs/001-travel-agent-mock/contracts/flights.json
 * Mock: data/mocks/flights.json | API futura: opencode GET /flights
 */
import fs from "fs";
import path from "path";

type Price = { base: number; taxes: number; total: number };
export type FlightOffer = {
  id: string; airline: string; flightNo: string;
  origin: string; destination: string;
  departAt: string; arriveAt: string;
  durationMin: number; stops: number;
  price: Price; baggage: string; cabin: string; refundable: boolean;
};

const IATA_ALLOW = ["GRU","LIS","MIA","SCL","CGH","SDU","GIG","BSB","POA","REC"];
const MOCK_PATH = path.join(__dirname, "../../data/mocks/flights.json");

function loadMock(): FlightOffer[] {
  return JSON.parse(fs.readFileSync(MOCK_PATH, "utf-8"));
}

export function validate(input: any): string | null {
  if (!IATA_ALLOW.includes(input.origin)) return `unknown IATA origin: ${input.origin}`;
  if (!IATA_ALLOW.includes(input.destination)) return `unknown IATA destination: ${input.destination}`;
  const d = new Date(input.departAt);
  if (isNaN(d.getTime())) return "invalid departAt";
  if (d.getTime() < Date.now() - 86400000) return "date in past";
  if (input.returnAt && new Date(input.returnAt) <= d) return "returnAt must be after departAt";
  return null;
}

export async function flightsSearch(input: {
  origin: string; destination: string; departAt: string; returnAt?: string; adults?: number; cabin?: string; maxPrice?: number;
}, mode: "mock"|"api" = "mock"): Promise<{offers: FlightOffer[], error?: string}> {
  const err = validate(input);
  if (err) return { offers: [], error: err };

  if (mode === "api") {
    // seam futura — mesmo contrato, hoje ainda mock para não quebrar
    // implementar: fetch(`${apiBase}/flights?origin=${...}`)
    return flightsSearch(input, "mock");
  }

  const all = loadMock();
  let filtered = all.filter(o => o.origin === input.origin && o.destination === input.destination);
  // cabin filter
  if (input.cabin) filtered = filtered.filter(o => o.cabin === input.cabin);
  // maxPrice filter kept but still returns above-budget flagged elsewhere
  filtered = filtered.sort((a,b) => a.price.total - b.price.total).slice(0,3);
  return { offers: filtered };
}

// Cordis plugin registration (DeepSeek Harness)
// ctx.tools.register('flights.search', flightsSearch) — chamado em src/agent/plugin.ts
