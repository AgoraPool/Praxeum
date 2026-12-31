import Std

set_option autoImplicit false

/-! Hypothetical comparisons. All money is in integer units, in a common
numeraire and at a common date unless the model explicitly prices carry.
No market-clearing or causal assumption follows from these accounts. -/
namespace Allocation

/-- A gold coin settles a 15 silver bill or can be sold, net of both costs. -/
def sale (bid fee trip : Int) := bid - fee - trip

theorem coin_band (bid fee trip : Int) :
    15 < sale bid fee trip ↔ 15 + fee + trip < bid := by
  unfold sale
  omega

theorem coin_friction (bid fee trip extra : Int) (h : 0 ≤ extra)
    (stop : sale bid fee trip ≤ 15) : sale bid (fee + extra) trip ≤ 15 := by
  unfold sale at *
  omega

/-- In real units, an early buyer saves an amount but then incurs
a higher unhedged input cost. A later debtor gains from debt erosion. -/
def early (saving cost : Int) := saving - cost

theorem timing_reversal (saving cost relief : Int) :
    early saving cost < relief ↔ saving < cost + relief := by
  unfold early
  omega

theorem timing_both (saving cost relief : Int) (hc : cost < saving)
    (hr : saving < cost + relief) : 0 < early saving cost ∧ early saving cost < relief := by
  unfold early
  omega

/-- Each lot has ten units at harvest. The outlay is 40 plus 5 carrying cost. -/
def delivered (lots loss : Int) := lots * (10 - loss)
def receipts (lots loss price : Int) := delivered lots loss * price
def outlay (lots : Int) := lots * 45

theorem carry_threshold (lots loss price : Int) (hl : 0 < lots) :
    outlay lots < receipts lots loss price ↔ 45 < (10 - loss) * price := by
  unfold receipts delivered outlay
  rw [Int.mul_assoc]
  exact ⟨fun h => Int.lt_of_mul_lt_mul_left h (by omega), fun h => Int.mul_lt_mul_of_pos_left h hl⟩

theorem carry_supply (lots loss price : Int) (hl : 0 < lots) (hp : 0 ≤ price)
    (profit : outlay lots < receipts lots loss price) : 0 < delivered lots loss := by
  apply Classical.byContradiction
  intro h
  have a := Int.mul_nonpos_of_nonpos_of_nonneg (Int.le_of_not_gt h) hp
  unfold outlay receipts at profit
  omega

theorem carry_unprofitable : delivered 2 1 = 18 ∧ receipts 2 1 4 < outlay 2 := by decide

/-- Ten plots initially withdraw ten units apiece. Additional plots all
use the improved technology. Return flows are held fixed. -/
def draw (extra saved : Int) := (10 + extra) * (10 - saved)
def balance (extra saved recharge : Int) := recharge - draw extra saved

theorem water_rebound (extra saved recharge : Int) :
    balance extra saved recharge < recharge - 100 ↔
      10 * saved < extra * (10 - saved) := by
  unfold balance draw
  rw [Int.add_mul, Int.mul_sub]
  omega

theorem water_deficit (extra saved recharge : Int) :
    balance extra saved recharge < 0 ↔ recharge < draw extra saved := by
  unfold balance
  omega

/-- Yield is already discounted. A transferable share of s tenths can be
sold today. Yield is entered in tens of currency units. -/
def premium (share yieldTens : Int) := share * yieldTens

theorem horizon_wedge (share yieldTens cost : Int) :
    premium share yieldTens < cost ∧ cost ≤ 10 * yieldTens ↔
      0 < cost - premium share yieldTens ∧
      cost - premium share yieldTens ≤ (10 - share) * yieldTens := by
  unfold premium
  rw [Int.sub_mul]
  omega

theorem horizon_resale (yieldTens cost : Int) :
    cost ≤ premium 10 yieldTens ↔ cost ≤ 10 * yieldTens := by rfl

/-- Gross learning rents and spillovers are discounted. Support has a
real resource cost of three beyond the start-up loss. Transfers cancel. -/
def privateReturn (rents loss : Int) := rents - loss
def supported (rents outside loss : Int) := rents + outside - loss - 3

theorem learning_window (rents outside loss : Int) :
    privateReturn rents loss < 0 ∧ 0 < supported rents outside loss ↔
    0 < loss - rents ∧ loss - rents < outside - 3 := by
  unfold privateReturn supported
  omega

theorem learning_limit (rents outside loss : Int) (h : outside ≤ 3) :
    supported rents outside loss ≤ privateReturn rents loss := by
  unfold privateReturn supported
  omega

end Allocation
