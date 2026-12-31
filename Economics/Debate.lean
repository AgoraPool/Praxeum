import Std

set_option autoImplicit false

namespace Debate

/- Each pair compares two specified amounts. These examples do not infer
   empirical probabilities, welfare weights or any moral duty. -/

/-- Additional profit before re-entry versus the incremental sacrifice.
No interest, other feedback or profit after re-entry. -/
def recovery (quarters : Nat) : Nat × Nat := (30 * quarters, 120)

theorem recoupment (q : Nat) :
    (recovery q).2 ≤ (recovery q).1 ↔ 4 ≤ q := by
  unfold recovery
  omega

/-- Discounted average payoffs in cents with continuation weight p/100.
Honouring the agreement pays $6 each round. Undercutting pays $10 once,
then $2 per round if detected immediately and punished forever. -/
def collusion (p : Nat) : Nat × Nat :=
  (600, 10 * (100 - p) + 2 * p)

theorem patience (p : Nat) (valid : p < 100) :
    ((collusion p).1 < (collusion p).2 ↔ p < 50) ∧
    ((collusion p).1 = (collusion p).2 ↔ p = 50) ∧
    ((collusion p).2 < (collusion p).1 ↔ 50 < p) := by
  unfold collusion
  omega

/-- Net additional private dollars generated after a $100 withdrawal.
The pre-existing level of private gifts is held fixed across the comparison. -/
def aid (additional : Nat) : Nat × Nat := (additional, 100)

theorem replacement (base additional : Nat) :
    base + (aid additional).2 ≤ base + (aid additional).1 ↔ 100 ≤ additional := by
  unfold aid
  omega

/-- Premium revenue vs expected claims. 100 high-risk members expect $900
each and n lower-risk members expect $100 each. All pay $600. -/
def pool (n : Nat) : Nat × Nat :=
  (600 * (100 + n), 900 * 100 + 100 * n)

theorem enrollment (n : Nat) :
    (pool n).2 ≤ (pool n).1 ↔ 60 ≤ n := by
  unfold pool
  omega

/-- A district pays $90,000 for standby crews and $1,000 per unpaid call.
900 subscribers each pay $100 and a donor guarantees $20,000.
All other calls pay for their own variable costs. -/
def dispatch (unpaid : Nat) : Nat × Nat :=
  (90000 + 1000 * unpaid, 900 * 100 + 20000)

theorem dispatch_cover (unpaid : Nat) :
    (dispatch unpaid).1 ≤ (dispatch unpaid).2 ↔ unpaid ≤ 20 := by
  unfold dispatch
  omega

/-- Anna ranks A above B with scores (2, 0). Ben ranks B above A with
scores (0, 1). Scale only Ben's scores by a positive integer k.
The pair gives the resulting sum for A and the resulting sum for B. -/
def totals (k : Nat) : Nat × Nat := (2 + 0 * k, 0 + 1 * k)

theorem ranking_switch (k : Nat) (positive : 0 < k) :
    ((totals k).2 < (totals k).1 ↔ k = 1) ∧
    ((totals k).1 = (totals k).2 ↔ k = 2) ∧
    ((totals k).1 < (totals k).2 ↔ 2 < k) := by
  simp only [totals, Nat.one_mul, Nat.zero_mul, Nat.zero_add, Nat.add_zero]
  exact ⟨by omega, eq_comm, trivial⟩

/-- Two alternatives A and B have utility profiles (a, 0) and (0, b).
A rule reports true exactly when it ranks A strictly above B.
If changing Ben's unit preserves its choice, even just for positive
integer factors, the rule cannot agree with sums on every such profile.
No assumption about the correct ethical weights is made. -/
theorem ordinal_conflict (rule : Nat → Nat → Bool)
    (invariant : ∀ a b k : Nat, 0 < a → 0 < b → 0 < k →
      rule a (b * k) = rule a b) :
    ¬ (∀ a b : Nat, 0 < a → 0 < b → (rule a b = true ↔ b < a)) := by
  intro agrees
  have first : rule 2 1 = true := (agrees 2 1 (by decide) (by decide)).mpr (by decide)
  have same : rule 2 3 = rule 2 1 := invariant 2 1 3 (by decide) (by decide) (by decide)
  have impossible : 3 < 2 := (agrees 2 3 (by decide) (by decide)).mp (same.trans first)
  exact (by decide : ¬ 3 < 2) impossible

end Debate
