import fs from "fs"; import path from "path";
export type HotelOffer = { id:string; name:string; city:string; nights:number; nightly:number; total:number; rating:number; breakfast:boolean };
const MOCK = path.join(__dirname, "../../data/mocks/hotels.json");
export async function hotelsSearch(input: {city:string; nights:number}): Promise<{offers: HotelOffer[]}> {
  const all: HotelOffer[] = JSON.parse(fs.readFileSync(MOCK,"utf-8"));
  const filtered = all.filter(h => h.city === input.city.toUpperCase()).slice(0,3)
    .map(h => ({...h, nights: input.nights, total: h.nightly * input.nights}));
  return { offers: filtered };
}
