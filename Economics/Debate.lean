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

end Debate
