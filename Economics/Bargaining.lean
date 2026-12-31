import Std

set_option autoImplicit false

/-! Accounting with a specified payment rule. The comparative statics
condition on the contracts, obligations and matching rules shown. -/
namespace Bargaining

/-- Each incumbent earns 10. Under uniform pay, matching a recruit's
reservation wage requires a simultaneous raise for every incumbent. -/
def marginalBill (wage staff : Int) := wage + staff * (wage - 10)

theorem vacancy_gap (product wage staff : Int) :
    wage < product ∧ product < marginalBill wage staff ↔
      0 < product - wage ∧ product - wage < staff * (wage - 10) := by
  unfold marginalBill
  omega

theorem vacancy_staff (wage staff : Int) :
    marginalBill wage (staff + 1) = marginalBill wage staff + (wage - 10) := by
  unfold marginalBill
  rw [Int.add_mul, Int.one_mul]
  omega

/-- Ten expected separations, some prevented by a new agreement.
New positions are in addition to replacement demand. -/
def hires (retained expansion cap : Int) := min cap (10 - retained + expansion)
def jobs (retained expansion cap : Int) := 90 + retained + hires retained expansion cap

theorem union_fewer_hires (retained expansion cap : Int) :
    hires retained expansion cap < 10 ∧ 100 < jobs retained expansion cap ↔
      10 - retained < cap ∧ 0 < expansion ∧ (cap < 10 ∨ expansion < retained) := by
  unfold jobs hires
  omega

theorem union_bottleneck (retained expansion cap : Int) :
    jobs retained expansion cap < 100 + expansion ↔ cap < 10 - retained + expansion := by
  unfold jobs hires
  omega

/-- The levy and decline in the fallback wage are entered in tens.
Workers take s tenths of the bargaining surplus. Pre-tax revenue is 200
and the worker's initial outside option is 100. -/
def laborLoss (levy fallback s : Int) := s * levy + (10 - s) * fallback
def ownerLoss (levy fallback s : Int) := 10 * levy - laborLoss levy fallback s

theorem tax_bargain (levy fallback s : Int) :
    (100 + s * 10) - ((100 - 10 * fallback) + s * (10 - levy + fallback)) =
      laborLoss levy fallback s := by
  unfold laborLoss
  rw [Int.mul_add, Int.mul_sub, Int.sub_mul]
  omega

theorem tax_overshift (levy fallback s : Int) (hs : s < 10) :
    10 * levy < laborLoss levy fallback s ↔ levy < fallback := by
  have pos : 0 < 10 - s := by omega
  have e : (10 - s) * levy < (10 - s) * fallback ↔ levy < fallback :=
    ⟨fun h => Int.lt_of_mul_lt_mul_left h (by omega), fun h => Int.mul_lt_mul_of_pos_left h pos⟩
  rw [Int.sub_mul (10 : Int) s levy] at e
  unfold laborLoss
  omega

theorem tax_split (levy fallback s : Int) :
    laborLoss levy fallback s + ownerLoss levy fallback s = 10 * levy := by
  unfold ownerLoss
  omega

/-- Current obligations are 60. Each worker contributes 20, of which
some amount is diverted to a new account. Reserves are a one-off draw. -/
def cash (workers divert reserves : Int) := workers * (20 - divert) + reserves
def gap (workers divert reserves : Int) := max 0 (60 - cash workers divert reserves)

theorem pension_buffer (workers divert reserves : Int) :
    gap workers divert reserves = 0 ↔
      workers * divert ≤ workers * 20 + reserves - 60 := by
  unfold gap cash
  rw [Int.mul_sub]
  omega

theorem pension_transition (workers divert reserves : Int)
    (hw : 0 ≤ workers) (hd : 0 ≤ divert) (short : cash workers 0 reserves ≤ 60) :
    gap workers divert reserves = gap workers 0 reserves + workers * divert := by
  have := Int.mul_nonneg hw hd
  unfold gap cash
  unfold cash at short
  rw [Int.mul_sub]
  omega

/-- A grant in tens replaces d tenths of its value in existing gifts.
Any newly attracted donations are accounted for separately. -/
def gifts (grant displaced signal : Int) := 100 - grant * displaced + signal
def resources (grant displaced signal : Int) := gifts grant displaced signal + 10 * grant

theorem art_crowding (grant displaced signal : Int) :
    gifts grant displaced signal < 100 ∧ 100 < resources grant displaced signal ↔
      signal < grant * displaced ∧ grant * displaced < signal + 10 * grant := by
  unfold resources gifts
  omega

theorem art_full_offset (grant : Int) : resources grant 10 0 = 100 := by
  unfold resources gifts
  omega

end Bargaining
