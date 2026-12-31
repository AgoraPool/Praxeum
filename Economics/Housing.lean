import Std

set_option autoImplicit false

/-!
One letting period, one household per home. A fixed cohort renews in the
baseline. Extra renewals use units that otherwise could be let to newcomers.
Only homes outside the renewing cohort can leave the rental pool. New units
are ready by the letting date. No behavioral response is assumed.
-/
namespace Housing

def stock (units added removed : Nat) : Nat := units + added - removed

def openings (units renewed extra added removed : Nat) : Nat :=
  stock units added removed - (renewed + extra)

/-- Every remaining unit either houses a renewing household or is available. -/
theorem partition (units renewed extra added removed : Nat)
    (feasible : renewed + extra + removed ≤ units) :
    renewed + extra + openings units renewed extra added removed =
      stock units added removed := by
  unfold openings stock
  omega

/-- The accounting identity is valid without truncating a negative change to zero. -/
theorem flow_balance (units renewed extra added removed : Nat)
    (feasible : renewed + extra + removed ≤ units) :
    openings units renewed extra added removed + removed + extra =
      (units - renewed) + added := by
  unfold openings stock
  omega

/-- The number of openings is unchanged precisely at this construction threshold. -/
theorem break_even (units renewed extra added removed : Nat)
    (feasible : renewed + extra + removed ≤ units) :
    openings units renewed extra added removed = units - renewed ↔
      added = removed + extra := by
  have h := flow_balance units renewed extra added removed feasible
  omega

/-- More rental homes and fewer openings can occur together. -/
theorem more_stock_fewer_openings (units renewed extra added removed : Nat)
    (feasible : renewed + extra + removed ≤ units) :
    (units < stock units added removed ∧
      openings units renewed extra added removed < units - renewed) ↔
      removed < added ∧ added < removed + extra := by
  have h := flow_balance units renewed extra added removed feasible
  unfold stock
  omega

/-- The slider ranges keep the hypothetical block feasible even without new builds. -/
theorem controls_feasible (extra removed : Nat)
    (he : extra ≤ 20) (hr : removed ≤ 10) : 70 + extra + removed ≤ 100 := by
  omega

end Housing
