import Economics
import Lean.Data.Json

set_option autoImplicit false
open Lean

/-!
Generate every state of the simulator in Lean. All indices into the lists
below are zero-based. The view labels the first unit of a good as unit 1.
-/
def useRows (uses : Examples.Uses) : List (String × Nat) :=
  uses.zipIdx.map fun ((label, _), i) => (label, Marginal.mu (Examples.score uses) i)

def capitalRows : List (List Nat) :=
  (List.range 21).map fun r =>
    (List.range 11).map fun t => Capital.cents 100 r t

def exchangeRows : List (List (List (Int × Int × Bool))) :=
  (List.range 21).map fun b =>
    (List.range 21).map fun s =>
      (List.range 21).map fun p =>
        (Exchange.buyerGain b p, Exchange.sellerGain s p, decide (Exchange.mutualGain b s p))

def priceRows : List (List (List (Nat × Nat × Nat))) :=
  (List.range 21).map fun a =>
    (List.range 21).map fun b =>
      (List.range 21).map fun p =>
        (Prices.demand a p, Prices.demand b p, Prices.total a b p)

def ceilingRows : List (List (Nat × Nat × Nat × Nat)) :=
  (List.range 16).map fun e =>
    (List.range 21).map fun cap =>
      (Ceiling.demand e cap, Ceiling.supply cap, Ceiling.price e cap, Ceiling.shortage e cap)

/-- Each row gives the saving-based rate, quoted rate, sustainable count,
active count, exposed count, abandoned count, and cumulative starts.
The initial four savings lots and the twelve yields are scenario choices. -/
def quarter (credit saving later q : Nat) : List Nat :=
  let real := Cycle.backed 4 saving later q
  let supply := Cycle.funds 4 saving credit later q
  let live := Cycle.active 12 4 saving credit later q
  let supported := Cycle.financed 12 real
  [Cycle.rate 12 real, Cycle.rate 12 supply, supported, live,
   live - supported, Cycle.closed 12 4 saving credit later q,
   Cycle.started 12 4 saving credit q]

def cycleRows : List (List (List (List (List Nat)))) :=
  (List.range 9).map fun credit =>
    (List.range 9).map fun saving =>
      (List.range 9).map fun later =>
        (List.range 13).map fun q => quarter credit saving later q

/-- Economic calculation experiment. Each decision rule returns the number
of lots assigned to rail. The browser selects among the exported rules.
Scores cover every feasible split, including both endpoints. -/
def economy (t e c : Nat) : Json :=
  let scores := (List.range (c + 1)).map fun x =>
    [Calculation.score t x, Calculation.score (t + e) x, Calculation.gap (t + e) c x]
  let markets := [t, 4, t + e].map fun s =>
    let p := Calculation.quote s c
    [Calculation.best s c, p, Feedback.internal p c]
  let reports := [t + e, t].map fun s =>
    (List.range 5).map (Feedback.rounds s c)
  Json.mkObj [
    ("scores", toJson scores),
    ("best", toJson (Calculation.best (t + e) c)),
    ("quota", toJson (Feedback.quota c)),
    ("frozen", toJson (Feedback.internal 24 c)),
    ("markets", toJson markets),
    ("reports", toJson reports)]

def economies : List (List (List Json)) :=
  (List.range 9).map fun t =>
    (List.range 5).map fun e =>
      (List.range 9).map fun c => economy t e c

def main : IO Unit := do
  let data := Json.mkObj [
    ("ecp", toJson economies),
    ("cycle", toJson cycleRows),
    ("goods", toJson ([Examples.water, Examples.grain, Examples.firewood].map useRows)),
    ("capital", toJson capitalRows),
    ("exchange", toJson exchangeRows),
    ("prices", toJson priceRows),
    ("ceiling", toJson ceilingRows)]
  IO.println data.compress
