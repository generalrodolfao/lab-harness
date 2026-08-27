import fs from "fs"; import path from "path";
export type ItineraryDay = { day:number; period:"manhã"|"tarde"|"noite"; attraction:string; durationMin:number; costEstimate:number; tip?:string };
const MOCK = path.join(__dirname, "../../data/mocks/itinerary.json");
export async function itineraryBuild(input: {destination:string; days:number}): Promise<{days: ItineraryDay[]}> {
  const all = JSON.parse(fs.readFileSync(MOCK,"utf-8"));
  const key = input.destination.toUpperCase();
  const base: ItineraryDay[] = all[key] || [];
  if (!base.length) return { days: [{day:1, period:"manhã", attraction:`Explorar ${input.destination} — roteiro sob demanda`, durationMin:180, costEstimate:50, tip:"Monte com agente: diga interesses"}]};
  return { days: base.filter(d => d.day <= input.days) };
}
