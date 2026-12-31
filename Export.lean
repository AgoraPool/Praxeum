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

def main : IO Unit := do
  let data := Json.mkObj [
    ("goods", toJson ([Examples.water, Examples.grain, Examples.firewood].map useRows)),
    ("capital", toJson capitalRows),
    ("exchange", toJson exchangeRows),
    ("prices", toJson priceRows),
    ("ceiling", toJson ceilingRows)]
  IO.println data.compress
