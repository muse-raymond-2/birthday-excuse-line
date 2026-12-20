const fs = require("node:fs");
// One-line excuse: over-planned surprise logistics collapse into the alibi.
const line = "I remembered so hard I booked the restaurant, hid the surprise cake at my neighbor's, and sent you a decoy text—then she left for Cancun and took my alibi with her.";
fs.mkdirSync("/output", { recursive: true });
fs.writeFileSync("/output/entry.txt", line);
console.log(line);
