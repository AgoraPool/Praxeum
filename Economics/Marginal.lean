import Std

set_option autoImplicit false

/-!
One interchangeable unit serves one use. For q + 1 units, uses 0 to q
are served. Losing one unit permits reassignment, so the owner can
give up the lowest-priority served use. Scores represent order alone.
-/
namespace Marginal

def mu (score : Nat → Nat) : Nat → Nat
  | 0 => score 0
  | i + 1 => min (mu score i) (score (i + 1))

/-- The marginal score is actually attained, and losing any other
served use would sacrifice a weakly higher priority. -/
theorem least_served (score : Nat → Nat) (i : Nat) :
    (∃ j, j ≤ i ∧ mu score i = score j) ∧
    (∀ j, j ≤ i → mu score i ≤ score j) := by
  induction i with
  | zero =>
    exact ⟨⟨0, Nat.le_refl _, rfl⟩, fun j h => by simp [Nat.eq_zero_of_le_zero h, mu]⟩
  | succ i ih =>
    obtain ⟨⟨k, hk, hval⟩, hall⟩ := ih
    rw [mu]
    constructor
    · by_cases h : mu score i ≤ score (i + 1)
      · exact ⟨k, Nat.le_succ_of_le hk, (Nat.min_eq_left h).trans hval⟩
      · exact ⟨i + 1, Nat.le_refl _, Nat.min_eq_right (by omega)⟩
    · intro j hj
      by_cases h : j = i + 1
      · rw [h]
        exact Nat.min_le_right _ _
      · exact Nat.le_trans (Nat.min_le_left _ _) (hall j (by omega))

/-- Extending the set of served uses cannot raise its minimum. -/
theorem diminishing (score : Nat → Nat) (i : Nat) :
    mu score (i + 1) ≤ mu score i := by
  rw [mu]
  exact Nat.min_le_left _ _

/-- A strict drop occurs precisely when the extra use ranks below
every use already served. -/
theorem strict_iff (score : Nat → Nat) (i : Nat) :
    mu score (i + 1) < mu score i ↔
    ∀ j, j ≤ i → score (i + 1) < score j := by
  obtain ⟨⟨k, hk, hval⟩, hall⟩ := least_served score i
  rw [mu]
  constructor
  · intro h j hj
    have := hall j hj
    omega
  · intro h
    have := h k hk
    omega

end Marginal
