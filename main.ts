import { mkdirSync, writeFileSync } from "node:fs";

// A machine would settle the borderline square immediately, without doubt.
// That blurry pole beside the signal leaves a person stuck between yes and no.
// Second-guessing that edge case is exactly what a script never bothers to do.
// Then nerves take over and the cursor lunges at entirely the wrong vehicle.
// That pause, that wobble, leaves a signature no automation would think to fake.
const line =
  "I failed this test twice: I couldn't decide whether the pole counts as the traffic light, then I panicked and clicked a bus.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
