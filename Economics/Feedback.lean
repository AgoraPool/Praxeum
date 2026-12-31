import Economics.Calculation

set_option autoImplicit false

/-!
Signals and responses for one stock of eight lots. These are decision
rules, not historical reconstructions. The evaluator adds four dollars
per unit of e to the rail return. This is a chosen objective.
-/
namespace Feedback

open Calculation

/-- An equal quota with immediate rerouting when the rail works hit capacity. -/
def quota (c : Nat) : Nat := min 4 c

/-- A board asks whether one reassignment in either direction would help.
It observes feasibility and the signs of two local comparisons only. -/
def step (t c x : Nat) : Nat :=
  if x < min c 8 ∧ score t x < score t (x + 1) then x + 1
  else if 0 < x ∧ score t x < score t (x - 1) then x - 1
  else x

def rounds (t c : Nat) : Nat → Nat
  | 0 => quota c
  | n + 1 => step t c (rounds t c n)

/-- Correct local reports move the split one unit toward the global optimum
for this particular pair of diminishing schedules. -/
theorem local_direction (t c x : Nat) (hc : x ≤ c) (hx : x ≤ 8) :
    step t c x = if x < best t c then x + 1 else if best t c < x then x - 1 else x := by
  have up : x < min c 8 ∧ score t x < score t (x + 1) ↔ x < best t c := by
    unfold best
    by_cases h : x < 8
    · have hgain := marginal_change t x h
      omega
    · omega
  have down : 0 < x ∧ score t x < score t (x - 1) ↔ best t c < x := by
    unfold best
    by_cases h : 0 < x
    · have hgain := marginal_change t (x - 1) (by omega)
      rw [show x - 1 + 1 = x by omega] at hgain
      omega
    · omega
  simp only [step, up, down]

theorem improving (t c n : Nat) :
    score t (rounds t c n) ≤ score t (rounds t c (n + 1)) := by
  rw [rounds]
  unfold step
  split
  · omega
  · split <;> omega

/-- Starting at the feasible quota, four rounds suffice. The bound also
covers capacity zero, a binding cap, and reports above the last lot. -/
theorem distance_bound (t c n : Nat) :
    rounds t c n ≤ c ∧ rounds t c n ≤ 8 ∧
    rounds t c n ≤ best t c + (4 - n) ∧ best t c ≤ rounds t c n + (4 - n) := by
  induction n with
  | zero =>
    simp only [rounds, quota, best]
    omega
  | succ n ih =>
    have h := best_feasible t c
    rw [rounds, local_direction t c _ ih.1 ih.2.1]
    split
    · omega
    · split <;> omega

theorem convergence (t c n : Nat) (h : 4 ≤ n) :
    rounds t c n = best t c := by
  have d := distance_bound t c n
  omega

/-- External prices need not include the rail benefit. This exact condition
states when the private optimum misses the stipulated social objective. -/
theorem omitted_benefit (t e c : Nat) :
    0 < gap (t + e) c (best t c) ↔ 0 < e ∧ t < min c 8 := by
  have hb := best_feasible t c
  unfold gap
  by_cases h : best t c = best (t + e) c
  · rw [h]
    unfold best at h
    omega
  · have worse := unique_best (t + e) c (best t c) hb.1 hb.2 h
    unfold best at h
    omega

/-- Model an enterprise with a fixed stock and a public outside quote.
The bridge division gets lots with marginal returns strictly above p.
Rail takes the residual up to its cap. Any excess goes back to bridges. -/
def internal (p c : Nat) : Nat := min ((p - 16) / 2) (min c 8)

/-- For supported (even) quotes, the cutoff in the internal rule is exactly
the marginal comparison for every bridge lot before capacity rerouting. -/
theorem transfer_cutoff (k j : Nat) (hk : k ≤ 8) :
    (16 + 2 * k : Nat) < bridgeBid j ↔ j < 8 - k := by
  unfold bridgeBid
  omega

theorem external_quote (t c : Nat) : internal (quote t c) c = best t c := by
  unfold internal quote best
  omega

/-- At the old balanced quote the internal allocation reacts only to capacity. -/
theorem frozen_quote (c : Nat) : internal 24 c = quota c := by
  unfold internal quota
  omega

end Feedback
