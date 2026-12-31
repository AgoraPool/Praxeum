import Std

set_option autoImplicit false

/-!
Small conditional arguments about incidence, authority and risk. Payoffs are in
the stated common units within each example. No moral or empirical premise is
inferred from the arithmetic.
-/
namespace Liberties

/-- Enough surplus to meet an emergency without cutting the keeper's reserve. -/
theorem surplus_rescue (stock reserve need : Nat) :
    (need ≤ stock ∧ reserve ≤ stock - need) ↔ reserve + need ≤ stock := by
  omega

/-- A common project has value v to the buyer and costs c to supply.
Two strictly interior prices benefit both sides but split the gain differently. -/
theorem contested_split (v c low high : Int)
    (a : c < low) (b : low < high) (d : high < v) :
    0 < low - c ∧ 0 < v - high ∧
    low - c < high - c ∧ v - high < v - low ∧
    low - c + (v - low) = high - c + (v - high) := by
  omega

/-- Underpaying a recruit changes who bears a fixed opportunity cost.
The saving and shortfall are both relative to the same voluntary wage. -/
theorem draft_incidence (civil wage stipend : Int) (underpaid : stipend < wage) :
    0 < wage - stipend ∧ (civil - stipend) - (civil - wage) = wage - stipend := by
  omega

/-- With one detection per ten attempts in expectation, even the maximum
collectible assessment fails to remove expected monetary gain below this bound. -/
theorem sanction_ceiling (gain assessment cap : Nat)
    (bound : assessment ≤ cap) (tooLow : cap < 10 * gain) :
    0 < 10 * gain - assessment := by
  omega

/-- A fixed cost to entering a rival labor market can absorb an apparent wage gap. -/
theorem entry_cost (product wage cost : Int) :
    (0 < product - wage - cost) ↔ wage + cost < product := by
  omega

/-- Two states generate the same public report. No classifier using only
that report can always identify the dishonest state and clear the honest one. -/
theorem hidden_action {Report : Type} (decision : Report → Bool)
    (honest dishonest : Report) (same : honest = dishonest) :
    ¬ (decision honest = false ∧ decision dishonest = true) := by
  intro verdicts
  have clean := verdicts.1
  rw [same, verdicts.2] at clean
  cases clean

/-- Along a route with no substitutes, one denial blocks an invitation. -/
theorem route_veto {Gate : Type} (permit : Gate → Prop) (g : Gate)
    (veto : ¬ permit g) : ¬ (∀ site, permit site) :=
  fun access => veto (access g)

/-- A fixed site levy cancels in a comparison of uses of an already retained
parcel. A levy on improvements can reverse the ranking. -/
theorem tax_margin (before after site improvement : Int) (benefit : before < after)
    (costly : after - before < improvement) :
    before - site < after - site ∧ after - site - improvement < before - site := by
  omega

/-- A buyer can wait until the competing offer appears while the worker
cannot pay a necessary bill, even when both may legally decline. -/
theorem waiting_threshold (cash bridge bill : Nat) (short : cash < bill) :
    (cash + bridge ≥ bill) ↔ (bridge ≥ bill - cash ∧ 0 < bridge) := by
  omega

/-- A drop from three currency units per purchase to two permits some
growth in purchases while still lowering aggregate outlay. -/
theorem spending_break_even (old extra : Nat) :
    (2 * (old + extra) < 3 * old) ↔ 2 * extra < old := by
  omega

/-- The debt left after collection differs when equally liable offenders
have unequal resources. No payment schedule is assumed. -/
theorem unpaid_balance (claim cash rich : Nat) (poor : cash < claim)
    (solvent : claim ≤ rich) : claim - rich = 0 ∧ 0 < claim - cash := by
  omega

/-- Symmetric requirements for local exit conflict with territorial finality
when a majority within the region is a minority in one district. -/
theorem nested_majorities (outerYes outerNo innerYes innerNo : Nat)
    (localVote : innerYes < innerNo)
    (margin : innerNo - innerYes < outerYes - outerNo) :
    outerNo + innerNo < outerYes + innerYes ∧ innerYes < innerNo := by
  omega

/-- For access policies, a method-specific change need not equal a change
in total incidents. The two categories must be disjoint and exhaustive. -/
theorem substitution_threshold (a b prevented displaced : Nat) (valid : prevented ≤ a) :
    a - prevented + (b + displaced) < a + b ↔ displaced < prevented := by
  omega

/-- A roster assigns one pool of medics to either of two simultaneous shifts.
Adequacy of the pool for each shift separately does not imply a joint assignment. -/
theorem double_booking (pool day night : Nat) (short : pool < day + night) :
    ¬ ∃ assigned : Nat, day ≤ assigned ∧ assigned ≤ pool ∧ night ≤ pool - assigned := by
  omega

/-- A rights violation confined to one essential gate denies a journey even
with an arbitrarily large number of compliant gates before it. -/
theorem last_gate (prior : Nat) :
    (∀ i : Nat, i < prior → i ≠ prior) ∧ ¬ (∀ i : Nat, i ≤ prior → i ≠ prior) := by
  exact ⟨fun _ h => Nat.ne_of_lt h, fun h => h prior (Nat.le_refl prior) rfl⟩

/-- Owner and applicant identify two possible persons. A name swap is
Boolean negation for both. In an emergency, the second rule widens access. -/
def strictTitle (owner applicant _emergency : Bool) : Bool := owner == applicant
def necessityTitle (owner applicant emergency : Bool) : Bool := owner == applicant || emergency

def symmetricRule (r : Bool → Bool → Bool → Bool) : Prop :=
  ∀ owner applicant emergency : Bool,
    r owner applicant emergency = r (!owner) (!applicant) emergency

/-- Two name-invariant rules agree outside emergencies but yield opposite
decisions for the other person's request in an emergency. -/
theorem emergency_exception :
    symmetricRule strictTitle ∧ symmetricRule necessityTitle ∧
    (∀ i j : Bool, strictTitle i j false = necessityTitle i j false) ∧
    strictTitle true false true ≠ necessityTitle true false true := by
  unfold symmetricRule
  decide

/-- Three possible social states in Sen's reading example. -/
inductive Reader where
  | nobody
  | ada
  | ben

/-- Personal decisions select nobody over Ada and Ben over nobody.
Unanimity selects Ada over Ben. A transitive irreflexive order is impossible. -/
theorem rights_cycle (above : Reader → Reader → Prop)
    (transitive : ∀ a b c, above a b → above b c → above a c)
    (irreflexive : ∀ a, ¬ above a a)
    (ada : above .nobody .ada) (ben : above .ben .nobody)
    (agreement : above .ada .ben) : False :=
  irreflexive .nobody (transitive _ _ _ (transitive _ _ _ ada agreement) ben)

/-- Authority to bear a duty and eligibility to benefit from it are
logically distinct predicates. Here a keeper alone can bear a duty. -/
inductive Party where
  | keeper
  | dependent

def capable (p : Party) : Prop := p = .keeper
def owesCare (p q : Party) : Prop := capable p ∧ q = .dependent

/-- This countermodel refutes a proposed implication, without assuming
that any actual animal possesses a specific legal right. -/
theorem dependent_claim :
    (∀ p q, owesCare p q → capable p) ∧
    ¬ (∀ p q, owesCare p q → capable q) := by
  refine ⟨fun _ _ h => h.1, ?_⟩
  intro all
  have wrong := all .keeper .dependent ⟨rfl, rfl⟩
  cases wrong

/-- Two families each gain b from one cleaning costing c. If one does it
and the other pays a whole-unit transfer, when can both strictly gain?
With zero outside payoffs, one unit must be left on each side. -/
theorem cleaning_transfer (b c : Nat) :
    (∃ transfer : Nat, c < b + transfer ∧ transfer < b) ↔
    c + 2 ≤ 2 * b := by
  constructor
  · rintro ⟨t, h, k⟩
    omega
  · intro h
    exact ⟨b - 1, by omega, by omega⟩

/-- Comparing two periods, reported harm may fall while hidden harm
rises. If the second-period hidden count is known only up to a cap,
this is the exact condition for a robust strict improvement. -/
theorem reporting_bound (oldReported oldHidden newReported cap : Nat) :
    (∀ h : Nat, h ≤ cap → newReported + h < oldReported + oldHidden) ↔
    newReported + cap < oldReported + oldHidden := by
  constructor
  · exact fun h => h cap (Nat.le_refl cap)
  · intro upper h allowed
    omega

/-- A monetary lottery has ten equally likely outcomes, one paying 60,
nine paying zero. Each ticket costs 10. Assign a fixed money-equivalent
enjoyment e and assume additive payoffs within the same person's choice. -/
def ticketSum (e : Int) : Int := (60 - 10 + e) + 9 * (0 - 10 + e)

theorem entertainment_threshold (e : Int) :
    (0 < ticketSum e ↔ 4 < e) ∧ (ticketSum e = 0 ↔ e = 4) := by
  unfold ticketSum
  omega

/-- In a subscription school each family would strictly prefer a
place at the posted fee to no place. Only signers get seats. A project
below threshold refunds everyone and leaves them indifferent. -/
def seatValue (threshold signed : Nat) : Nat := if threshold ≤ signed then 1 else 0

def enrollmentStable (population threshold signed : Nat) : Prop :=
  signed ≤ population ∧ (0 < signed → 0 ≤ seatValue threshold signed) ∧
  (signed < population → seatValue threshold (signed + 1) ≤ 0)

/-- A family outside the project can improve if signing secures a place.
All smaller stable counts are stalled coordination outcomes. -/
theorem school_stability (population threshold signed : Nat) (valid : signed ≤ population) :
    enrollmentStable population threshold signed ↔
    signed = population ∨ signed + 1 < threshold := by
  simp [enrollmentStable, seatValue]
  omega

/-- One farmer's extra pumping yields a private benefit of three and
imposes two units of cost on each of the two farmers, including the pumper. -/
def waterPay (own other : Nat) : Int :=
  3 * (own : Int) - 2 * ((own : Int) + other)

/-- Each farmer gains from a unilateral increase. If both raise use by
one unit, each loses relative to the starting profile. -/
theorem pumping_dilemma (a b : Nat) :
    waterPay a b < waterPay (a + 1) b ∧ waterPay b a < waterPay (b + 1) a ∧
    waterPay (a + 1) (b + 1) < waterPay a b ∧
    waterPay (b + 1) (a + 1) < waterPay b a := by
  unfold waterPay
  omega

/-- A measured loss decomposes into persuasion and obstruction with
no overlap. Only bounds on the persuasion part are known. -/
theorem loss_interval (total lower upper harm : Nat)
    (bounds : lower ≤ upper) (fits : upper ≤ total) :
    (∃ peaceful : Nat, lower ≤ peaceful ∧ peaceful ≤ upper ∧ total = peaceful + harm) ↔
    total - upper ≤ harm ∧ harm ≤ total - lower := by
  constructor
  · rintro ⟨p, h, k, e⟩
    omega
  · intro h
    exact ⟨total - harm, by omega, by omega, by omega⟩

/-- Distinct audiences under two overlapping announcements of sizes a and b.
The third option has a single audience of size c. -/
theorem audience_threshold (a b overlap c : Nat) (one : overlap ≤ a) (two : overlap ≤ b) :
    a ≤ a + b - overlap ∧ b ≤ a + b - overlap ∧
    ((c < a + b - overlap) ↔ c + overlap < a + b) := by
  omega

/-- Two tribunals choose whether to include a support duty. Both earn
a compatibility premium c for agreement. A positive d models a shared
intrinsic gain from omitting the duty. -/
def courtPay (c d : Nat) (duty other : Bool) : Nat :=
  (if duty = other then c else 0) + (if duty then 0 else d)

def strictStandard (c d : Nat) (duty : Bool) : Prop :=
  courtPay c d (!duty) duty < courtPay c d duty duty

/-- When compatibility matters more than the gain from omission,
both common standards resist a unilateral switch. -/
theorem rival_standards (c d : Nat) :
    (strictStandard c d true ∧ strictStandard c d false) ↔ d < c := by
  simp [strictStandard, courtPay]
  omega

end Liberties
