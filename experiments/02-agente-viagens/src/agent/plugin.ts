/**
 * Cordis plugin — registra tools no DeepSeek Harness
 * dsh carrega este arquivo como plugin via cordis.patch.yaml se adicionado
 * Para v1, é importado manualmente pelo agente headless.
 */
import { flightsSearch } from "../tools/flights";
import { hotelsSearch } from "../tools/hotels";
import { itineraryBuild } from "../tools/itinerary";
import fs from "fs"; import path from "path";

const config = fs.readFileSync(path.join(__dirname, "../../config.yaml"),"utf-8");
const mode: "mock"|"api" = config.includes("mode: api") ? "api" : "mock";

export const tools = {
  "flights.search": (input:any) => flightsSearch(input, mode),
  "hotels.search": (input:any) => hotelsSearch(input),
  "itinerary.build": (input:any) => itineraryBuild(input),
};

// DeepSeek Harness Cordis hook (Everything is a plugin)
export function register(ctx:any) {
  for (const [name, fn] of Object.entries(tools)) {
    ctx.tools.register(name, fn);
  }
}
