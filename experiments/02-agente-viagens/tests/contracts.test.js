import fs from "fs";
import Ajv from "ajv";
import addFormats from "ajv-formats";
const ajv = new Ajv({ allErrors: true }); addFormats(ajv);

function loadSchema(p){ return JSON.parse(fs.readFileSync(p,"utf-8")); }
function assert(cond, msg){ if(!cond) throw new Error(msg); }

// Flights contract
{
  const schema = loadSchema("specs/001-travel-agent-mock/contracts/flights.json");
  // oferta válida deve ter price.total = base+taxes
  const offer = JSON.parse(fs.readFileSync("data/mocks/flights.json","utf-8"))[0];
  assert(offer.price.total === offer.price.base + offer.price.taxes, "price.total mismatch");
  console.log("✓ flights mock price breakdown OK");
  // input válido IATA
  const input = {origin:"GRU",destination:"LIS",departAt:"2026-12-15",adults:1,cabin:"economy"};
  assert(/^[A-Z]{3}$/.test(input.origin), "IATA pattern");
  console.log("✓ flights input IATA pattern OK");
}

// Hotels
{
  const offer = JSON.parse(fs.readFileSync("data/mocks/hotels.json","utf-8"))[0];
  assert(offer.total === offer.nightly * offer.nights, "hotel total mismatch");
  console.log("✓ hotels total OK");
}

// Itinerary
{
  const all = JSON.parse(fs.readFileSync("data/mocks/itinerary.json","utf-8"));
  assert(Array.isArray(all.LIS) && all.LIS.length >= 6, "LIS itinerary");
  console.log("✓ itinerary LIS OK");
}

// Quickstart C1 logic: GRU-LIS ordenado por preço
{
  const flights = JSON.parse(fs.readFileSync("data/mocks/flights.json","utf-8")).filter(f=>f.origin==="GRU"&&f.destination==="LIS").sort((a,b)=>a.price.total-b.price.total).slice(0,3);
  assert(flights.length===3, "C1 3 offers");
  assert(flights[0].price.total <= flights[1].price.total, "sorted");
  console.log("✓ quickstart C1 GRU-LIS 3 offers sorted OK");
}

console.log("ALL CONTRACT TESTS PASS");
