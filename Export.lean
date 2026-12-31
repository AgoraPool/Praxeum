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

/-- In each road scenario compare passing with making the fixed pledge.
Include both sides of the threshold and the household's signed net benefit. -/
def roadScenario (cost ticket neighbors seed value : Nat) : Json :=
  let others := neighbors * ticket + seed
  let choices := [0, ticket].map fun pledge =>
    let total := others + pledge
    Json.mkObj [
      ("promised", toJson total),
      ("built", toJson (decide (cost ≤ total))),
      ("short", toJson (cost - total)),
      ("reserve", toJson (total - cost)),
      ("paid", toJson (Roads.release cost total pledge)),
      ("net", toJson (Roads.net cost others value pledge))]
  Json.mkObj [
    ("gain", toJson (Roads.gain cost others value ticket)),
    ("choices", toJson choices)]

def roadRows : Json :=
  let cost := 800
  let ticket := 100
  let seeds := (List.range 5).map (· * 100)
  let values := (List.range 13).map (· * 25)
  let rows := (List.range 10).map fun neighbors =>
    seeds.map fun seed =>
      values.map fun value => roadScenario cost ticket neighbors seed value
  -- The separate, simultaneous game has eleven possible counts including all ten.
  let equilibria := (List.range 11).map fun k =>
    letI : Decidable (Roads.nash k) := by unfold Roads.nash; infer_instance
    letI : Decidable (Roads.strictNash k) := by unfold Roads.strictNash; infer_instance
    (decide (Roads.nash k), decide (Roads.strictNash k))
  Json.mkObj [
    ("cost", toJson cost), ("ticket", toJson ticket),
    ("seeds", toJson seeds), ("values", toJson values), ("rows", toJson rows),
    ("equilibria", toJson equilibria)]

/-- Table indexed by extra renewals, withdrawals, then additions. -/
def housingRows : Json :=
  toJson ((List.range 21).map fun extra =>
    (List.range 11).map fun removed =>
      (List.range 31).map fun added =>
        [Housing.stock 100 added removed, 70 + extra,
          Housing.openings 100 70 extra added removed, removed + extra])

/-- Low payoff, high payoff minus five, probability in five-point steps.
The final two fields are in whole thousands. The first two use hundredths. -/
def choiceRows : Json :=
  toJson ((List.range 5).map fun lo =>
    (List.range 10).map fun j =>
      let hi := j + 5
      (List.range 21).map fun k =>
        let p := 5 * k
        [Ambiguity.expected lo hi p, Ambiguity.information lo hi p,
         Ambiguity.regret lo hi 4 4, Ambiguity.regret lo hi lo hi])

/-- Districts minus one, asset lots of ten and debt lots of six.
The implied transfer is signed. Post-transfer positions are exact. -/
def divisionRows : Json :=
  toJson ((List.range 11).map fun i =>
    (List.range 13).map fun j =>
      (List.range 13).map fun k =>
        let a := Int.ofNat (10 * j)
        let d := Int.ofNat (6 * k)
        let t := Division.payment (Int.ofNat (i + 1)) a d
        let x := Division.sideA a d
        let y := Division.sideB a d
        [x, y, t, x - t, y + t])

/-! The renderer reads both the control domains and the result rows from
this export. The final axis varies fastest. Monetary displays in tens are
converted here, so copied links use the same units as the controls. -/
def span (start : Int) (count : Nat) (step : Int := 1) : List Int :=
  (List.range count).map fun i => start + step * Int.ofNat i

def scenario (axes : List (List Int)) (rows : List (List Int)) : Json :=
  Json.mkObj [("axes", toJson axes), ("rows", toJson rows)]

def grid (xs ys zs : List Int) (f : Int → Int → Int → List Int) : Json :=
  scenario [xs,ys,zs] (xs.flatMap fun x => ys.flatMap fun y => zs.map fun z => f x y z)

def flag (b : Bool) : Int := if b then 1 else 0

def switches (f : Bool → Bool → Bool → Bool → List Int) : Json :=
  let bits := [false,true]
  scenario (List.replicate 4 [0,1]) (bits.flatMap fun a => bits.flatMap fun b =>
    bits.flatMap fun c => bits.map fun d => f a b c d)

open Allocation Bargaining Standing in
def investigations : Json :=
  let bit := [0,1]
  let tenths := span 0 11 10
  Json.mkObj [
    ("coin-sale", grid (span 13 9) (span 0 5) (span 0 5) fun bid fee trip =>
      [sale bid fee trip, 15, fee + trip]),
    ("first-receipt", grid (span 0 11) (span 0 11) (span 0 6) fun cost saving relief =>
      [early saving cost, relief, saving + relief - cost]),
    ("grain-carry", grid (span 2 9) (span 0 6) (span 0 11) fun price loss lots =>
      [receipts lots loss price, outlay lots, delivered lots loss]),
    ("basin-budget", grid (span 0 11) (span 0 7) (span 60 9 10) fun extra saved recharge =>
      [balance extra saved recharge, recharge - 100, draw extra saved]),
    ("orchard-sale", grid tenths (span 0 11 20) (span 20 9 10) fun share future cost =>
      [premium (share / 10) (future / 10), cost, future - cost]),
    ("learning-cost", grid (span 0 13) (span 0 13) (span 6 13) fun outside rents loss =>
      [supported rents outside loss, 0, privateReturn rents loss]),
    ("hiring-cost", grid (span 10 11) (span 1 6) (span 10 16) fun wage staff product =>
      [product, marginalBill wage staff, product - wage]),
    ("job-openings", grid (span 0 11) (span 0 11) (span 0 11 2) fun retained expansion cap =>
      [hires retained expansion cap, 10, jobs retained expansion cap]),
    ("wage-bargain", grid tenths tenths tenths fun share levy fallback =>
      [laborLoss (levy / 10) (fallback / 10) (share / 10), levy,
       ownerLoss (levy / 10) (fallback / 10) (share / 10)]),
    ("pension-gap", grid (span 0 11 2) (span 1 6) (span 0 9 5) fun diversion workers reserves =>
      [cash workers diversion reserves, 60, gap workers diversion reserves]),
    ("gallery-gifts", grid tenths tenths (span 0 9 5) fun grant displaced signal =>
      [resources (grant / 10) (displaced / 10) signal, 100,
       gifts (grant / 10) (displaced / 10) signal]),
    ("invited-route", switches fun i p e v =>
      [flag (p || e), flag (privateRoute i p e), flag (entry i p e v)]),
    ("award-limit", grid tenths (span 0 16 20) (span 0 16 20) fun p award assets =>
      [expected (p / 10) (award / 10) (assets / 10), 100, min award assets]),
    ("repair-invoice", switches fun i k r f =>
      [flag (!i), flag (deception i k r), flag f]),
    ("policy-trends", grid (span (-10) 21) (span 30 11 4) (span 20 11 4) fun delta treated control =>
      [treated, untreated control delta, effect treated control 0]),
    ("moral-patients", grid bit bit bit fun s a h =>
      [s, a, h, flag (hybrid (s == 1) (a == 1) (h == 1))]),
    ("reading-rights", grid bit bit bit fun x y z =>
      [Int.ofNat (accepted (x == 1) (y == 1) (z == 1))] ++
        orders.map fun (n,a,b) => flag (admissible (x == 1) (y == 1) (z == 1) n a b))
  ]


def main : IO Unit := do
  let data := Json.mkObj [
    ("investigations", investigations),
    ("examples", Json.mkObj [
      ("predation", toJson ((List.range 9).map Debate.recovery)),
      ("cartels", toJson ((List.range 100).map Debate.collusion)),
      ("charity", toJson ((List.range 151).map Debate.aid)),
      ("fire-service", toJson ((List.range 41).map Debate.dispatch)),
      ("welfare-comparisons", toJson ((List.range 6).map fun i => Debate.totals (i + 1))),
      ("insurance", toJson ((List.range 101).map Debate.pool))]),
    ("roads", roadRows),
    ("housing", housingRows),
    ("ambiguity", choiceRows),
    ("division", divisionRows),
    ("ecp", toJson economies),
    ("cycle", toJson cycleRows),
    ("goods", toJson ([Examples.water, Examples.grain, Examples.firewood].map useRows)),
    ("capital", toJson capitalRows),
    ("exchange", toJson exchangeRows),
    ("prices", toJson priceRows),
    ("ceiling", toJson ceilingRows)]
  IO.println data.compress
