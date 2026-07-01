import { writeFileSync } from "node:fs";
import { buildCountryResearchStatus, buildFlatResearchQueue } from "../../lib/country-research";

const queue = buildFlatResearchQueue();
const countryQueue = buildCountryResearchStatus();

writeFileSync("research-source-queue.json", JSON.stringify(queue, null, 2));
writeFileSync("research-source-queue-by-country.json", JSON.stringify(countryQueue, null, 2));
console.log(`Wrote research-source-queue.json with ${queue.length} colleges.`);
console.log(`Wrote research-source-queue-by-country.json with ${countryQueue.length} country groups.`);
