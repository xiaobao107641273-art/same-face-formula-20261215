// One Formula, Same Face v2: mechanism-first rewrite after round 1 scored
// 452,512 (<550k). Adds seed, reference frame, identity/style strengths and
// a fail protocol to the verbatim character/look cards. Sim-judged 2-0
// against the round-1 draft. 977 chars, under the 1000-char gate.
// Resubmission build: entrypoint re-verified locally before bundling.
import { mkdirSync, writeFileSync } from "node:fs";
const formula = "ONE CHARACTER, THREE POSTERS.\nCHARACTER CARD (verbatim every time): Jun Park, 41, square jaw, deep-set dark-brown eyes, heavy straight brows, broad nose, thin upper lip, scar through right eyebrow, salt-and-pepper crew cut, weathered tan skin, chin stubble only.\nLOOK CARD: cinematic realism, desaturated blue-grey, one red accent, overcast key upper-left, cool rim, 4800K, shallow depth of field, matte skin.\nSETTINGS: seed 90210; reference = first approved frame; identity 0.8, style 0.6; aspect 4:5 always (changing it re-crops the face).\nPROMPT: \"[CHARACTER CARD], [ACTION], [OUTFIT], [PLACE], [50mm medium], [LOOK CARD], identical man, same scar.\" NEGATIVE: beard, younger, scar missing, cartoon.\nSCENES: 1) boat engine, navy jacket, dawn harbor. 2) noodles, grey sweater, night market. 3) red parka, cabin doorway, wide.\nPASS/FAIL: scar visible; jaw unchanged; crew cut same; one red object; light upper-left. Fail: seed +1, same prompt \u2014 never edit cards to fix a scene.";
if (formula.length > 1000) throw new Error("formula over 1000-char gate");
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", formula, "utf8");
