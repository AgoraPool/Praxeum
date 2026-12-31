import Std

set_option autoImplicit false

/-!
Each result isolates one claim about dated payments, reserves, or relative
prices. Amounts use natural numbers in the smallest accounting unit. Sums
on opposite sides of an inequality avoid truncating a negative net payoff.
-/
namespace Money

/-- An equal loan and deposit increase leaves the bank's book equity intact.
    Both book balances refer to the instant before withdrawals or defaults. -/
theorem deposit_creation (assets debts equity loan : Nat)
    (balanced : assets = debts + equity) :
    assets + loan = (debts + loan) + equity := by omega

/-- A seller exports one gold coin only if the foreign bid in silver exceeds
    the domestic parity plus shipment cost. This compares the two net receipts. -/
theorem export_threshold (bid parity freight : Nat) :
    parity < bid - freight ↔ parity + freight < bid := by omega

/-- After a cash withdrawal that can be honored, the uncovered face value
    of remaining deposits is unchanged, assuming no offsetting transaction. -/
theorem withdrawal_gap (claims cash paid : Nat) (liquid : paid ≤ cash) :
    (claims - paid) - (cash - paid) = claims - cash := by omega

/-- Every demand up to total claims can be paid from the vault iff all
    claims are covered. This excludes borrowing and sales of other assets. -/
theorem vault_coverage (cash claims : Nat) :
    (∀ demand : Nat, demand ≤ claims → demand ≤ cash) ↔ claims ≤ cash := by
  constructor
  · intro h
    exact h claims (Nat.le_refl _)
  · intro h demand allowed
    exact Nat.le_trans allowed h

/-- Pooling balances offsets unmatched interbank payments. At least one
    direction clears to zero under bilateral net settlement. -/
theorem clearing (outgoing incoming : Nat) :
    outgoing - incoming = 0 ∨ incoming - outgoing = 0 := by omega

/-- Which joint runs can a common reserve facility pay if either bank's
    surplus is transferable instantly and without cost? -/
theorem pooling (a b x y : Nat) :
    x + y ≤ a + b ↔ ∃ r s : Nat, r + s = a + b ∧ x ≤ r ∧ y ≤ s := by
  constructor
  · intro enough
    exact ⟨x, a + b - x, by omega, by omega, by omega⟩
  · rintro ⟨r, s, h, hx, hy⟩
    omega

/-- Selling a fixed nominal claim for real goods at a higher price buys
    strictly less in exact fractions. The comparison uses cross products. -/
theorem nominal_loss (claim oldPrice newPrice : Nat)
    (positive : 0 < claim) (base : 0 < oldPrice) (rise : oldPrice < newPrice) :
    0 < newPrice ∧ claim * oldPrice < claim * newPrice := by
  exact ⟨Nat.lt_trans base rise, Nat.mul_lt_mul_of_pos_left rise positive⟩

/-- Two parties owe fixed nominal amounts to each other. Which side
    gains from a higher price level depends on the larger nominal exposure.
    Compare the decline in debts with the decline in assets, after scaling
    both by the product of the old and new positive price levels. -/
theorem debtor_gain (debts assets oldPrice newPrice : Nat)
    (rise : oldPrice < newPrice) :
    assets * (newPrice - oldPrice) < debts * (newPrice - oldPrice) ↔ assets < debts := by
  have pos : 0 < newPrice - oldPrice := by omega
  constructor
  · intro h
    apply Nat.lt_of_not_ge
    intro h'
    exact (Nat.not_lt_of_ge (Nat.mul_le_mul_right _ h')) h
  · exact fun h => Nat.mul_lt_mul_of_pos_right h pos

/-- In a two-good basket, common changes in unit prices have opposite
    effects on expenditure. The basket grows dearer iff its rent increase
    outweighs its fuel savings. -/
theorem basket (rent fuel rentRise fuelFall homes litres : Nat) :
    rent * homes + (fuel + fuelFall) * litres <
        (rent + rentRise) * homes + fuel * litres ↔
    fuelFall * litres < rentRise * homes := by
  simp only [Nat.add_mul]
  omega

/-- Rescaling both income and all prices by the same positive factor
    preserves the affordable set, for every whole-number bundle. -/
theorem unit_change (income price quantity factor : Nat) (pos : 0 < factor) :
    (factor * price) * quantity ≤ factor * income ↔ price * quantity ≤ income := by
  rw [Nat.mul_assoc]
  exact ⟨fun h => Nat.le_of_mul_le_mul_left h pos, Nat.mul_le_mul_left _⟩

/-- For a fixed rent each year and constant discount factor, a perpetuity
    valued at V satisfies 100 * rent = rate * V. Positive rate makes this
    valuation unique whenever an integer solution exists. -/
theorem rent_unique (rent rate v w : Nat) (pos : 0 < rate)
    (a : rate * v = 100 * rent) (b : rate * w = 100 * rent) : v = w := by
  exact Nat.eq_of_mul_eq_mul_left pos (a.trans b.symm)

/-- With full reinvestment, a promised nominal gross factor splits
    into the real return and inflation only with the interaction term. -/
theorem gross_return (real inflation : Nat) :
    (100 + real) * (100 + inflation) =
      10000 + 100 * real + 100 * inflation + real * inflation := by
  simp only [Nat.add_mul, Nat.mul_add, Nat.mul_comm real 100]
  omega

/-- Compare A paying 100 now and 168 in two years with B paying 260 at
    year one. Gross factors in tenths convert all receipts into final units.
    The ranking reverses twice as the annual interest rate rises. -/
def terminalA (gross : Nat) := gross * gross + 168
def terminalB (gross : Nat) := 26 * gross

/-- A wins at 10 and 50 percent, B at 30 percent. -/
theorem technique_reversal :
    terminalB 11 < terminalA 11 ∧ terminalA 13 < terminalB 13 ∧
    terminalB 15 < terminalA 15 := by decide

/-- A fixed cost paid for storage and a physical loss both enter the
    break-even test. Prices are per unit and spoilage cannot exceed stock. -/
theorem carry_cost (stock loss now later fee : Nat) (h : loss ≤ stock) :
    stock * now + fee < (stock - loss) * later ↔
    stock * now + fee + loss * later < stock * later := by
  have account : (stock - loss) * later + loss * later = stock * later := by
    rw [← Nat.add_mul, Nat.sub_add_cancel h]
  omega

/-- At fixed supply, one more unit carried into winter removes exactly
    one unit from summer sales. Only the surviving stock reaches winter. -/
theorem storage_balance (harvest carry loss : Nat)
    (available : carry ≤ harvest) (spoiled : loss ≤ carry) :
    (harvest - carry) + (carry - loss) + loss = harvest := by omega

/-- With one flat rate applied to the whole base, a cut from 40 to 30
    percent funds itself iff the base grows by at least one third. -/
theorem tax_cut (before after : Nat) :
    40 * before ≤ 30 * after ↔ 4 * before ≤ 3 * after := by omega

/-- In a closed stock account, real investment must cover depreciation
    just to preserve the installed stock. -/
theorem replacement (initial worn built : Nat) (h : worn ≤ initial) :
    initial ≤ (initial - worn) + built ↔ worn ≤ built := by omega

/-- Given an input budget, public and private projects fit simultaneously
    iff the public use fits what the private use leaves unoccupied. -/
theorem spare_capacity (capacity privateUse publicUse : Nat)
    (feasible : privateUse ≤ capacity) :
    privateUse + publicUse ≤ capacity ↔ publicUse ≤ capacity - privateUse := by omega

/-- A lender with priority receives the smaller of the debt and proceeds.
    The residual owner obtains the rest, with no outside guarantee. -/
theorem seniority (proceeds face : Nat) :
    min proceeds face + (proceeds - face) = proceeds := by omega

/-- For two consecutive production stages whose work cannot overlap,
    the first stage must finish within the time left by the second. -/
theorem deadline (first second available : Nat) (h : second ≤ available) :
    first + second ≤ available ↔ first ≤ available - second := by omega

/-- Paying in stages is feasible when each earlier payment can be retained
    at no loss. Receiving the same amount early adds the option of consuming
    some now. Strict preference for this option is a separate premise. -/
theorem early_options (endowment later : Nat) (h : later ≤ endowment) :
    ∃ now : Nat, now + later = endowment := by exact ⟨endowment - later, by omega⟩

end Money
