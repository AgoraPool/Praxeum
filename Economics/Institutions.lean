import Std

set_option autoImplicit false

namespace Institutions

/- A fixed annual bill is paid solely from one toll per paid crossing.
   The toll and the bill use the same whole currency unit. -/
def minCrossings (cost toll : Nat) : Nat := (cost + toll - 1) / toll

/-- For a positive toll, rounding the cost-to-toll ratio up gives the
exact threshold. Actual traffic is an input to the test. -/
theorem toll_break_even (cost toll crossings : Nat) (ht : 0 < toll) :
    cost ≤ crossings * toll ↔ minCrossings cost toll ≤ crossings := by
  unfold minCrossings
  rw [Nat.div_le_iff_le_mul ht]
  omega

/- Each design delivers the same service. Only beam and labor expenses
   differ. The two prices are per beam and per hour respectively. -/
def planA (steel labor : Nat) : Nat := 4 * steel + 3 * labor

def planB (steel labor : Nat) : Nat := 2 * steel + 5 * labor

/-- The two extra beams in A replace two hours of labor in B. -/
theorem bridge_comparison (steel labor : Nat) :
    (planA steel labor < planB steel labor ↔ steel < labor) ∧
    (planA steel labor = planB steel labor ↔ steel = labor) ∧
    (planB steel labor < planA steel labor ↔ labor < steel) := by
  unfold planA planB
  omega

/-- Holding the wage fixed, a rise across it reverses the cheaper design. -/
theorem bridge_reversal (low labor high : Nat) (hl : low < labor) (hh : labor < high) :
    planA low labor < planB low labor ∧ planB high labor < planA high labor := by
  exact ⟨(bridge_comparison low labor).1.mpr hl, (bridge_comparison high labor).2.2.mpr hh⟩

/- A two-person interpretation of the promise about commercial copying.
   These predicates describe a possible rule. They say nothing about
   additional obligations imposed by statute or any other source. -/
inductive Reader where
  | ben
  | listener

def accepted (person : Reader) : Prop := person = .ben

def restricted (person : Reader) : Prop := person ≠ .listener

/-- The signatory rule can be true with a real signatory even when
the universal exclusion rule is false. The listener is a witness. -/
theorem contract_counterexample :
    accepted .ben ∧ ¬ accepted .listener ∧
    (∀ person, accepted person → restricted person) ∧
    ¬ (∀ person, restricted person) := by
  refine ⟨rfl, ?_, ?_, ?_⟩
  · intro h
    cases h
  · intro person signed
    cases signed
    intro h
    cases h
  · intro everyone
    exact everyone .listener rfl

end Institutions
