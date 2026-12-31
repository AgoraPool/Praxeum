import Std

set_option autoImplicit false

/-!
Two possible orders for a workshop. Keeping existing capacity earns 4 in
either state. Expansion earns lo ≤ 4 ≤ hi. A prior p is measured out of 100.
Payoffs are money. No interpersonal comparison or utility weights are used.
-/
namespace Ambiguity

def expected (lo hi p : Nat) : Nat := p * hi + (100 - p) * lo

def informed (hi p : Nat) : Nat := p * hi + (100 - p) * 4

def information (lo hi p : Nat) : Nat := informed hi p - max 400 (expected lo hi p)

/-- Worst shortfall relative to the better decision after each state is seen. -/
def regret (lo hi x y : Nat) : Nat :=
  max (max 4 lo - x) (max 4 hi - y)

/-- Expand exactly when the weighted upside covers the weighted downside.
Equality permits both actions. This requires a specified prior. -/
theorem weighted_tradeoff (lo hi p : Nat) (hl : lo ≤ 4) (hh : 4 ≤ hi) (hp : p ≤ 100) :
    400 ≤ expected lo hi p ↔ (100 - p) * (4 - lo) ≤ p * (hi - 4) := by
  have a := Nat.mul_le_mul_left (100 - p) hl
  have b := Nat.mul_le_mul_left p hh
  unfold expected
  rw [Nat.mul_sub, Nat.mul_sub]
  omega

/-- Under maximin the safe project weakly wins, strictly when lo < 4. -/
theorem floor_comparison (lo hi : Nat) (hl : lo ≤ 4) (hh : 4 ≤ hi) :
    min lo hi ≤ 4 ∧ (min lo hi = 4 ↔ lo = 4) := by
  omega

/-- The two regrets reduce to the upside missed and the loss avoided. -/
theorem regrets (lo hi : Nat) (hl : lo ≤ 4) (hh : 4 ≤ hi) :
    regret lo hi 4 4 = hi - 4 ∧ regret lo hi lo hi = 4 - lo := by
  unfold regret
  omega

/-- Minimax regret weakly prefers expansion precisely when the payoffs
sum to at least twice the safe payoff. No probabilities enter this claim. -/
theorem minimax_choice (lo hi : Nat) (hl : lo ≤ 4) (hh : 4 ≤ hi) :
    regret lo hi lo hi ≤ regret lo hi 4 4 ↔ 8 ≤ lo + hi := by
  obtain ⟨a,b⟩ := regrets lo hi hl hh
  omega

/-- State-contingent choice never lowers expected receipts before its cost. -/
theorem information_bound (lo hi p : Nat) (hl : lo ≤ 4) (hh : 4 ≤ hi) (hp : p ≤ 100) :
    max 400 (expected lo hi p) ≤ informed hi p := by
  have a := Nat.mul_le_mul_left (100 - p) hl
  have b := Nat.mul_le_mul_left p hh
  unfold expected informed
  omega

/-- A perfect forecast pays for itself precisely up to this fee, expressed
in the same hundredths as the expected sums. -/
theorem fee_limit (lo hi p fee : Nat) (hl : lo ≤ 4) (hh : 4 ≤ hi) (hp : p ≤ 100) :
    max 400 (expected lo hi p) + fee ≤ informed hi p ↔ fee ≤ information lo hi p := by
  have h := information_bound lo hi p hl hh hp
  unfold information
  omega

/-- The three criteria can strictly disagree on the same pair of actions. -/
theorem disagreement :
    expected 1 10 20 < 400 ∧ min 1 10 < 4 ∧ regret 1 10 1 10 < regret 1 10 4 4 ∧
    400 < expected 1 10 60 := by
  decide

end Ambiguity
