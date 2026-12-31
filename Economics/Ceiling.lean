import Std

set_option autoImplicit false

/-!
A single market has linear supply and downward-sloping demand floored
at zero. Both schedules stay fixed. The posted price follows a binding
ceiling and otherwise stays at the market-clearing price.
-/
namespace Ceiling

def demand (e p : Nat) : Nat := 2 * e - p

def supply (p : Nat) : Nat := p

def price (e cap : Nat) : Nat := min e cap

def shortage (e cap : Nat) : Nat :=
  demand e (price e cap) - supply (price e cap)

/-- The parameter e is precisely the unique clearing price of the two schedules. -/
theorem clearing_price_iff (e p : Nat) :
    demand e p = supply p ↔ p = e := by
  unfold demand supply
  omega

/-- Each tick below equilibrium raises quantity demanded by one and cuts supply by one. -/
theorem binding_shortage (e cap : Nat) (h : cap < e) :
    shortage e cap = 2 * (e - cap) ∧ 0 < shortage e cap := by
  have posted : price e cap = cap := Nat.min_eq_right (Nat.le_of_lt h)
  unfold shortage
  rw [posted]
  unfold demand supply
  omega

/-- A ceiling at or above the clearing price leaves both sides in balance. -/
theorem nonbinding_clears (e cap : Nat) (h : e ≤ cap) :
    price e cap = e ∧ demand e (price e cap) = supply (price e cap) ∧
      shortage e cap = 0 := by
  have posted : price e cap = e := Nat.min_eq_left h
  have clears := (clearing_price_iff e (price e cap)).mpr posted
  refine ⟨posted, clears, ?_⟩
  unfold shortage
  rw [clears, Nat.sub_self]

end Ceiling
