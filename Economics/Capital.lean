import Std

set_option autoImplicit false

/-!
Discount a fixed future amount by a constant annual premium r percent.
Values are exact fractions. Only the display rounds down to cents.
-/
namespace Capital

/-- Numerator of the present value in whole currency units. -/
def num (amount t : Nat) : Nat := amount * 100 ^ t

/-- Denominator of the present value after t years. -/
def den (r t : Nat) : Nat := (100 + r) ^ t

theorem den_pos (r t : Nat) : 0 < den r t :=
  Nat.pow_pos (by omega)

def cents (amount r t : Nat) : Nat := 100 * num amount t / den r t

/-- Positive denominators allow exact comparison by cross multiplication. -/
theorem presentValue_strict (amount r t u : Nat)
    (ha : 0 < amount) (hr : 0 < r) (ht : t < u) :
    num amount u * den r t < num amount t * den r u := by
  obtain ⟨k, rfl⟩ := Nat.exists_eq_add_of_le (Nat.le_of_lt ht)
  have growth : 100 ^ k < (100 + r) ^ k :=
    Nat.pow_lt_pow_left (by omega) (by omega)
  have common : 0 < num amount t * den r t :=
    Nat.mul_pos (Nat.mul_pos ha (Nat.pow_pos (by decide))) (den_pos r t)
  calc
    num amount (t + k) * den r t
        = num amount t * den r t * 100 ^ k := by
          unfold num
          rw [Nat.pow_add]
          ac_rfl
    _ < num amount t * den r t * (100 + r) ^ k :=
          Nat.mul_lt_mul_of_pos_left growth common
    _ = num amount t * den r (t + k) := by
          unfold den
          rw [Nat.pow_add, Nat.mul_assoc]

/-- Discarding fractional cents can turn a strict decrease into a tie. -/
theorem cents_nonincreasing (amount r t u : Nat)
    (ha : 0 < amount) (hr : 0 < r) (ht : t < u) :
    cents amount r u ≤ cents amount r t := by
  have h := presentValue_strict amount r t u ha hr ht
  apply (Nat.le_div_iff_mul_le (den_pos r t)).mpr
  apply Nat.le_of_mul_le_mul_right _ (den_pos r u)
  calc
    cents amount r u * den r t * den r u
        = cents amount r u * den r u * den r t := by ac_rfl
    _ ≤ 100 * num amount u * den r t :=
          Nat.mul_le_mul_right _ (Nat.div_mul_le_self _ _)
    _ ≤ 100 * num amount t * den r u := by
          rw [Nat.mul_assoc, Nat.mul_assoc]
          exact Nat.mul_le_mul_left _ (Nat.le_of_lt h)

/-- Cross-multiplying shows that the exact fraction equals the face amount. -/
theorem zero_premium_exact (amount t : Nat) :
    num amount t = amount * den 0 t := by
  simp [num, den]

/-- With a zero premium, the cents display is independent of the payment date. -/
theorem zero_premium (amount t : Nat) : cents amount 0 t = 100 * amount := by
  have pos : 0 < 100 ^ t := Nat.pow_pos (by decide)
  unfold cents num den
  rw [← Nat.mul_assoc, Nat.add_zero, Nat.mul_div_cancel _ pos]

end Capital
