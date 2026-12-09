import { mkdirSync, writeFileSync } from "node:fs";

// The proof: only a human would fail the robot test this indecisively and then panic.
const line =
  "I failed this test twice: I couldn't decide whether the pole counts as the traffic light, then I panicked and clicked a bus.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
