import Std

set_option autoImplicit false

/-!
Two users of one input observe a common price. Each user has a private
integer cutoff and a demand schedule with unit slope until demand hits zero.
This is a conditional comparative static. It assumes the price change and
does not model how the market discovers it.
-/
namespace Prices

/-- Natural subtraction implements max(0, v - p). -/
def demand (v p : Nat) : Nat := v - p

def total (a b p : Nat) : Nat := demand a p + demand b p

/-- A user can economize by at most their original input use. -/
theorem local_cut (v p q : Nat) (h : p ≤ q) :
    demand v q + min (q - p) (demand v p) = demand v p := by
  unfold demand
  omega

/-- The response to a higher price can be computed locally at either site. -/
theorem total_nonincreasing (a b p q : Nat) (h : p ≤ q) :
    total a b q ≤ total a b p := by
  have ha := local_cut a p q h
  have hb := local_cut b p q h
  unfold total
  omega

/-- Up to both cutoffs, every one-unit increase saves two units in total. -/
theorem aggregate_cut (a b p q : Nat) (h : p ≤ q) (ha : q ≤ a) (hb : q ≤ b) :
    total a b q + 2 * (q - p) = total a b p := by
  unfold total demand
  omega

end Prices
