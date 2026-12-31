import Std

set_option autoImplicit false

/-!
Twelve equally populated districts divide 120 monetary units of assets
and 72 of debt. Each district's proportional share of net assets is 4.
The split of assets and debt can differ. A signed transfer goes from A
to B when positive. Values are agreed, transferable and additive.
This is a stipulated division rule, not a theory of legitimate title.
-/
namespace Division

def sideA (assets debt : Int) : Int := assets - debt
def sideB (assets debt : Int) : Int := (120 - assets) - (72 - debt)
def quota (districts : Int) : Int := 4 * districts
def payment (districts assets debt : Int) : Int := sideA assets debt - quota districts

/-- An internal transfer cannot create net assets or discharge outside debt. -/
theorem conservation (assets debt transfer : Int) :
    (sideA assets debt - transfer) + (sideB assets debt + transfer) = 48 := by
  unfold sideA sideB
  omega

/-- One and only one net payment implements both proportional targets. -/
theorem unique_payment (districts assets debt transfer : Int) :
    (sideA assets debt - transfer = quota districts ∧
      sideB assets debt + transfer = quota (12 - districts)) ↔
      transfer = payment districts assets debt := by
  unfold payment quota sideA sideB
  omega

/-- Only net allocation matters for this rule. Equal additions to both
gross positions leave the payment unchanged. -/
theorem paired_shift (districts assets debt delta : Int) :
    payment districts (assets + delta) (debt + delta) = payment districts assets debt := by
  unfold payment sideA
  omega

/-- Swapping the labels reverses the direction of payment exactly. -/
theorem swap_sides (districts assets debt : Int) :
    payment (12 - districts) (120 - assets) (72 - debt) =
      -payment districts assets debt := by
  unfold payment quota sideA
  omega

/-- If each side can pay at most its own cash limit, a settlement exists
precisely when the required payment lies between the two bounds. -/
theorem cash_constraint (districts assets debt cashA cashB : Int) :
    (∃ t : Int, -cashB ≤ t ∧ t ≤ cashA ∧
      sideA assets debt - t = quota districts ∧
      sideB assets debt + t = quota (12 - districts)) ↔
    -cashB ≤ payment districts assets debt ∧ payment districts assets debt ≤ cashA := by
  constructor
  · rintro ⟨t, hB, hA, h⟩
    rw [(unique_payment districts assets debt t).mp h] at hB hA
    exact ⟨hB,hA⟩
  · rintro ⟨hB,hA⟩
    exact ⟨_,hB,hA,(unique_payment districts assets debt _).mpr rfl⟩

/-- One million of debt moved to A reduces its balancing payment by one. -/
theorem debt_shift (districts assets debt amount : Int) :
    payment districts assets (debt + amount) = payment districts assets debt - amount := by
  unfold payment sideA
  omega

end Division
