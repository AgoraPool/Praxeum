import Std

set_option autoImplicit false

/-!
Each statement is conditional on the small accounting model beside it.
Prices, demands and feasible alternatives are stipulated. None of the
statements estimates behavioral responses or compares personal welfare.
-/
namespace Markets

/-- A repair takes priority over planned production. Idle hours are interchangeable
with already occupied hours. Repairs cannot use more than the whole workforce. -/
theorem repair_displacement (planned idle repair : Nat) (fits : repair ≤ planned + idle) :
    let remaining := min planned (planned + idle - repair)
    planned - remaining = repair - idle ∧
    (remaining = planned ↔ repair ≤ idle) ∧
    remaining + repair = planned + min idle repair := by
  dsimp
  omega

/-- Two producers each need one indivisible lot. They bid up to receipts
less other outlays. A higher receipt alone need not win the lot. -/
theorem derived_bids (a b costA costB : Nat) (viableA : costA ≤ a) (viableB : costB ≤ b) :
    (b - costB < a - costA ↔ b + costA < a + costB) ∧
    (∀ p : Nat, costA + p ≤ a ↔ p ≤ a - costA) := by
  constructor
  · omega
  · intro p
    omega

/-- Each unit takes five hours in a general shop. A specialized line needs
a setup and two hours per unit. Count only strictly cheaper production. -/
theorem specialist_threshold (setup volume : Nat) :
    setup + 2 * volume < 5 * volume ↔ setup / 3 < volume := by
  omega

/-- A poorer person pays a fee to cut the richer person’s income.
The first comparison uses income alone. The second subtracts the income
gap from own income, with a weight of one. -/
theorem destructive_transfer (poor rich fee cut : Nat)
    (canPay : fee ≤ poor) (keepsOrder : poor + cut ≤ rich) :
    poor - fee ≤ poor ∧ poor - fee ≤ rich - cut ∧
    (((poor : Int) - fee - ((rich : Int) - cut - ((poor : Int) - fee))) >
      (poor : Int) - ((rich : Int) - poor) ↔ 2 * fee < cut) := by
  omega

/-- Two sources sell a physically identical aid package. A restricted
grant buys fewer complete packages exactly when the dearer quote exceeds
the budget at the unrestricted quantity. Quantities are indivisible. -/
theorem tied_packages (budget openPrice tiedPrice : Nat) (ht : 0 < tiedPrice) :
    budget / tiedPrice < budget / openPrice ↔ budget < (budget / openPrice) * tiedPrice := by
  exact Nat.div_lt_iff_lt_mul ht

/-- A pioneer incurs a fixed training loss. Benefits accrue to the pioneer
and to other workshops. With sums in present dollars, characterize when
the pioneer loses but their combined saving exceeds the loss. -/
theorem learning_gap (loss retained shared : Nat) :
    retained < loss ∧ loss < retained + shared ↔
      0 < loss - retained ∧ loss - retained < shared := by
  omega

/-- Domestic unit costs in hours are (2 cloth, 1 wine), foreign costs
(6 cloth, 2 wine). Home supplies cloth and receives wine. Both parties
compare with producing the same bundle locally and pay their own freight.
A strict improvement for both must be feasible in whole units of wine. -/
theorem comparative_advantage (cloth homeFreight foreignFreight : Nat) :
    (∃ wine : Nat, 2 * cloth + homeFreight < wine ∧
        2 * wine + foreignFreight < 6 * cloth) ↔
      2 * homeFreight + foreignFreight + 2 < 2 * cloth := by
  constructor
  · rintro ⟨wine, hHome, hForeign⟩
    omega
  · intro h
    exact ⟨2 * cloth + homeFreight + 1, by omega, by omega⟩

/-- Equal capital advanced, equal surplus per unit of wages and one turnover.
Each surplus equals the sector's wage bill. Splitting pooled surplus equally
preserves the total but disagrees with each local surplus if wages differ.
Use doubled amounts to allow half units. -/
theorem pooled_profit (wageA wageB : Nat) (different : wageA < wageB) :
    let twiceProfit := wageA + wageB
    2 * wageA < twiceProfit ∧ twiceProfit < 2 * wageB ∧
      twiceProfit + twiceProfit = 2 * wageA + 2 * wageB := by
  dsimp
  omega

/-- Each of two applicants adds value v and requires at least a or b.
A single posted wage applies to both. The cheapest feasible wage for
one worker is max a floor and for both is max b floor. -/
def one (v a floor : Nat) : Int := (v : Int) - max a floor
def both (v b floor : Nat) : Int := 2 * (v : Int) - 2 * (max b floor : Nat)

/-- Initially a single worker uniquely maximizes profit. At a floor equal
to the higher reservation wage, two uniquely maximize. Above value neither
hire pays. Choosing no hires earns zero throughout. -/
theorem hiring_reversal (v a b high : Nat) (order : a < b) (pays : b < v)
    (costly : v + a < 2 * b) (tooHigh : v < high) :
    (0 < one v a 0 ∧ both v b 0 < one v a 0) ∧
    (0 < both v b b ∧ one v a b < both v b b) ∧
    (one v a high < 0 ∧ both v b high < 0) := by
  unfold one both
  omega

/-- A shift earns gross pay, incurs travel costs and reduces a benefit.
The reduction is capped at the benefit on hand. -/
theorem benefit_cutoff (gross travel benefit clawback : Nat) :
    gross + (benefit - clawback) < travel + benefit ↔
      gross < travel + min benefit clawback := by
  omega

/-- For a fixed number
of imported units, split a specific duty between buyer and exporter.
Exporter concession is measured as the change from the old quote. -/
theorem tariff_incidence (units oldPrice newPrice duty : Nat)
    (concession : newPrice ≤ oldPrice) (passed : oldPrice ≤ newPrice + duty) :
    units * (newPrice + duty - oldPrice) + units * (oldPrice - newPrice) =
      units * duty := by
  rw [← Nat.mul_add]
  have h : (newPrice + duty - oldPrice) + (oldPrice - newPrice) = duty := by omega
  rw [h]

/-- At a given workplace a worker compares today's wage with a certain
future offer less search cost. The lump sum is kept under either choice.
A conditional payment alone reverses the strict ranking exactly in this band. -/
theorem search_incentive (now later cost lump benefit : Nat) :
    later + lump < now + cost + lump ∧
      now + cost + lump < later + benefit + lump ↔
      later < now + cost ∧ now + cost < later + benefit := by
  omega

/-- One hire adds value v. A rival must leave a worker strictly better off
after moving costs and retain strictly positive margin. Offers use whole units. -/
theorem poaching_offer (v wage move : Nat) :
    (∃ offer : Nat, wage + move < offer ∧ offer < v) ↔ wage + move + 1 < v := by
  constructor
  · rintro ⟨offer, worker, firm⟩
    omega
  · intro h
    exact ⟨wage + move + 1, by omega, h⟩

/-- A balanced plan supports retirees at fixed payments. Diverting a
contribution to personal accounts creates an equal funding gap at unchanged
numbers of contributors and beneficiaries. -/
theorem pension_transition (workers retirees payment diversion pension : Nat)
    (bounded : diversion ≤ payment) (balanced : workers * payment = retirees * pension) :
    retirees * pension - workers * (payment - diversion) = workers * diversion := by
  rw [← balanced, Nat.mul_sub]
  have := Nat.mul_le_mul_left workers bounded
  omega

/-- A water utility has two households whose first use is essential and
whose later uses have lower bids. Under willingness-to-pay rationing alone,
serving the lower bid and excluding a higher one is impossible. -/
theorem priority_conflict (essential luxury : Nat) (rank : essential ≤ luxury) :
    ¬ ∃ quote : Nat, quote ≤ essential ∧ luxury < quote := by
  omega

/-- Compare the cost of recycling with discarding plus sourcing fresh material.
All terms account for the same amount of recovered input. -/
theorem recycling_reversal (recycle discard virgin extraDamage : Nat)
    (privateChoice : discard + virgin < recycle) :
    recycle < discard + virgin + extraDamage ↔ recycle - (discard + virgin) < extraDamage := by
  omega

/-- A default contribution is partly offset by lower saving elsewhere.
If liquid saving cannot go below zero, the offset has an upper bound. -/
theorem automatic_saving (deposit liquid offset : Nat) (affordable : offset ≤ liquid) :
    (liquid < deposit + (liquid - offset) ↔ offset < deposit) ∧
      deposit - liquid ≤ deposit + (liquid - offset) - liquid := by
  omega

/-- A crew chooses between two destinations in two equally likely states.
Each letter is the catch revenue net of route costs. A signal reveals the
state before departure. Work with twice expected receipts to avoid division. -/
theorem information_value (a b c d : Int) :
    max (a + c) (b + d) ≤ max a b + max c d ∧
    (max (a + c) (b + d) < max a b + max c d ↔
      (a < b ∧ d < c) ∨ (b < a ∧ c < d)) := by
  omega

/-- Two ferry lines can hire one shared repair team costing fee. An agreement
needs a whole-unit cost allocation leaving both strictly better off than
their separate repair bills. Ticket sales and quality are fixed. -/
theorem shared_repairs (first second fee : Nat) (a : 0 < first) (b : 0 < second) :
    (∃ x y : Nat, x + y = fee ∧ x < first ∧ y < second) ↔ fee + 2 ≤ first + second := by
  constructor
  · rintro ⟨x, y, sum, oneBetter, twoBetter⟩
    omega
  · intro h
    exact ⟨min fee (first - 1), fee - min fee (first - 1), by omega, by omega, by omega⟩

/-- Five equal-probability repayment states. At the low quote safe and risky
borrowers apply in equal numbers. Safe borrowers repay in all five states.
Risky borrowers repay in four. Above the low quote only risky applicants
remain. Compare receipts per loan in tenths of a currency unit. -/
theorem credit_selection (low high : Nat) (higher : low < high) :
    (8 * high < 5 * low + 4 * low ↔ 8 * (high - low) < low) ∧
    (5 * low + 4 * low < 8 * high ↔ low < 8 * (high - low)) := by
  omega

/-- Cooks and drivers can work only within their occupation. There are as
many jobs as applicants in total. The number without a match after all
possible hires equals the absolute discrepancy in just the cooking market. -/
theorem occupation_gap (cooks drivers kitchens routes : Nat)
    (balanced : cooks + drivers = kitchens + routes) :
    cooks + drivers - (min cooks kitchens + min drivers routes) =
      (cooks - kitchens) + (kitchens - cooks) ∧
    (min cooks kitchens + min drivers routes = cooks + drivers ↔ cooks = kitchens) := by
  omega

/-- A person sells a claim to another resident for cash. Their balance
sheets contain no other items. The buyer then marks the claim at a new
market value. Separate the transfer price from the revaluation. -/
theorem transfer_wealth (cashA cashB price before after : Nat) (funded : price ≤ cashB) :
    let opening := cashA + before + cashB
    let closing := cashA + price + (cashB - price + after)
    (closing = opening ↔ before = after) ∧
    (opening < closing ↔ before < after) ∧ closing + before = opening + after := by
  dsimp
  omega

end Markets
