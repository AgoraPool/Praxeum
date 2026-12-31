import Std

set_option autoImplicit false

/-!
One indivisible good changes hands at a whole-number price. Each party
prefers a trade strictly on their own side of their reservation price.
The signed margins measure money relative to those thresholds. Adding
the margins is an accounting identity and does not add people's utilities.
-/
namespace Exchange

def buyerGain (buyer offer : Nat) : Int := (buyer : Int) - offer

def sellerGain (seller offer : Nat) : Int := (offer : Int) - seller

def mutualGain (buyer seller offer : Nat) : Prop :=
  0 < buyerGain buyer offer ∧ 0 < sellerGain seller offer

instance (buyer seller offer : Nat) : Decidable (mutualGain buyer seller offer) := by
  unfold mutualGain
  infer_instance

/-- At either endpoint one party is indifferent. Both margins must be positive. -/
theorem mutualGain_iff (buyer seller offer : Nat) :
    mutualGain buyer seller offer ↔ seller < offer ∧ offer < buyer := by
  unfold mutualGain buyerGain sellerGain
  omega

/-- The payment cancels when the two signed margins are added. -/
theorem gain_sum (buyer seller offer : Nat) :
    buyerGain buyer offer + sellerGain seller offer = (buyer : Int) - seller := by
  unfold buyerGain sellerGain
  omega

/-- A price one tick above the seller's threshold is the first possible deal. -/
theorem exists_mutualGain_iff (buyer seller : Nat) :
    (∃ offer, mutualGain buyer seller offer) ↔ seller + 1 < buyer := by
  constructor
  · rintro ⟨offer, h⟩
    obtain ⟨hs, hb⟩ := (mutualGain_iff buyer seller offer).mp h
    exact Nat.lt_of_le_of_lt hs hb
  · intro h
    exact ⟨seller + 1, (mutualGain_iff buyer seller _).mpr ⟨Nat.lt_succ_self _, h⟩⟩

end Exchange
