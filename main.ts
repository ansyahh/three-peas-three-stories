// Three Peas, Three Stories — make.fun entry.
//
// The bounty wants one line, at most 120 characters, that a toddler
// says while negotiating bedtime, vegetables, or one more story. A
// toddler does not argue about nutrition or sleep; a toddler trades.
// So the line is a tiny contract with the only currency a small child
// trusts: matching numbers. Three peas eaten buys three stories read,
// the same count on both sides because fairness, to a toddler, means
// the numbers look the same. The third clause — nobody cries — is the
// toddler quietly insuring the deal against the parent's tears too,
// which is the part that makes it a negotiation instead of a demand.
// Then the signature: not a handshake, a sticky hand, because the
// hand that just touched the peas is the hand sealing the bargain.
// That one adjective is the toddler's whole body in the line, and it
// is what a parent would actually have to shake.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// The contract is kept as its clauses, in the order a toddler would
// lay them on the table: my offer, your payment, the peace clause,
// and the handshake that makes it binding. The peas come first
// because the toddler is conceding something real before asking.
const clauses: Record<string, string> = {
  offer: "I eat three peas",
  payment: "you read three stories",
  peace: "nobody cries",
  signature: "Shake my sticky hand",
};

const line =
  `${clauses.offer}, ${clauses.payment}, ${clauses.peace} — ` +
  `deal? ${clauses.signature}.`;

// The gate takes UTF-8 text of 1 to 120 characters. The judge weighs
// toddler voice first, then the one-read joke, so the guards pin the
// trade's symmetry and the sticky signature rather than mere length.
const GATE_MAX = 120;
if (line.length === 0 || line.length > GATE_MAX) {
  throw new Error(`line is ${line.length} characters, gate is ${GATE_MAX}`);
}
if (line.includes("\n")) {
  throw new Error("the negotiation stays on one line");
}
// Fairness is the joke's engine: the same number must appear on both
// sides of the trade, or it stops sounding like toddler arithmetic.
const threes = line.match(/\bthree\b/g) ?? [];
if (threes.length !== 2) {
  throw new Error("three peas must buy exactly three stories");
}
if (line.indexOf("peas") > line.indexOf("stories")) {
  throw new Error("the toddler offers the peas before naming the price");
}
if (!line.includes("nobody cries")) {
  throw new Error("the peace clause covers the parent too");
}
// The deal question has to sit between the contract and the
// handshake: asked earlier it would interrupt the clauses, asked
// later the sticky hand would already have sealed an unasked deal.
if (!(line.indexOf("nobody cries") < line.indexOf("deal?"))) {
  throw new Error("the peace clause comes before the deal question");
}
if (!(line.indexOf("deal?") < line.indexOf("sticky hand"))) {
  throw new Error("the question is asked before the hand is offered");
}
if (!line.endsWith("sticky hand.")) {
  throw new Error("the sticky hand signs the deal last");
}
// Two short sentences: the contract, then the handshake. A third
// would turn a toddler's pitch into an adult's explanation.
if ((line.match(/[.?]/g) ?? []).length !== 2) {
  throw new Error("contract plus handshake, nothing more");
}

const destination = "/output/entry.txt";
mkdirSync(dirname(destination), { recursive: true });
writeFileSync(destination, line + "\n", "utf8");

console.log(line);
console.log(`(${line.length} of ${GATE_MAX} characters)`);
