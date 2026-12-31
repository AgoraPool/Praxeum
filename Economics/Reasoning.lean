import Std

set_option autoImplicit false

namespace Reasoning

/-- Two districts. Each has scores without and with a grant.
Only the first receives the grant. No spillovers. -/
structure World where
  firstOff : Nat
  firstOn : Nat
  secondOff : Nat
  secondOn : Nat

def observed (w : World) := (w.firstOn, w.secondOff)
def netEffect (w : World) : Int :=
  (w.firstOn : Int) + w.secondOn - w.firstOff - w.secondOff

/-- For every pair of positive observed scores there are nonnegative
counterfactual outcomes giving strictly opposite aggregate effects. -/
theorem missing_outcomes (x y : Nat) (hx : 0 < x) (hy : 0 < y) :
    ∃ a b : World, observed a = (x,y) ∧ observed b = (x,y) ∧
      0 < netEffect a ∧ netEffect b < 0 := by
  refine ⟨⟨0,x,y,y⟩, ⟨x,x,y,0⟩, rfl, rfl, ?_, ?_⟩ <;> unfold netEffect <;> simp_all

/-- Without a restriction relating future behavior to recorded cases,
even an exact history fits mutually inconsistent predictions. -/
theorem unseen_regime (history : Nat → Nat) (cutoff : Nat) :
    ∃ f g : Nat → Nat, (∀ t, t < cutoff → f t = history t ∧ g t = history t) ∧
      f cutoff ≠ g cutoff := by
  refine ⟨history, fun t => if t < cutoff then history t else history t + 1, ?_, ?_⟩
  · intro t h
    simp [h]
  · simp

/-- Savings go to the operator. A contractual penalty is a transfer.
External harm is a real loss. All three are in a chosen money metric.
The operator prefers a shortcut exactly when the saving exceeds the
penalty. The joint account loses exactly when harm exceeds the saving. -/
theorem hidden_quality (cost saving penalty harm : Nat) (feasible : saving ≤ cost) :
    (cost - saving + penalty < cost ∧ cost < cost - saving + harm) ↔
      penalty < saving ∧ saving < harm := by omega

/-- With freely transferable money and no other effects, a payment
leaving the loser whole and a strict gain after costs is feasible
exactly at this threshold. Actual payment is a separate premise. -/
theorem compensation_gap (gain loss expense : Nat) :
    (∃ transfer : Nat, loss ≤ transfer ∧ transfer + expense < gain) ↔
    loss + expense < gain := by
  constructor
  · rintro ⟨p,h,k⟩
    omega
  · intro h
    exact ⟨loss, Nat.le_refl _, h⟩

/-- A completed expenditure is common to the net payoffs from
finishing and abandoning. Salvage may differ from future resale value. -/
theorem sunk_cost (paid remaining resale salvage : Int) :
    salvage - paid < resale - remaining - paid ↔ remaining + salvage < resale := by omega

/-- There are three voters and three policies. Each policy triple gives the
scores assigned by the voters. The cyclic strict majorities hold even though
each voter compares ordinary integer scores. -/
def majority (a b : Nat × Nat × Nat) : Prop :=
  (b.1 < a.1 ∧ b.2.1 < a.2.1) ∨ (b.1 < a.1 ∧ b.2.2 < a.2.2) ∨
    (b.2.1 < a.2.1 ∧ b.2.2 < a.2.2)

theorem majority_cycle :
    ∃ a b c, majority a b ∧ majority b c ∧ majority c a := by
  refine ⟨(3,1,2), (2,3,1), (1,2,3), ?_⟩
  unfold majority
  decide

/-- Two legislators each get benefit b from their local project.
Each pays c for each project, including the other district's.
Both prefer the pair to nothing exactly when b exceeds twice c.
A third district facing both bills but no benefit still loses. -/
theorem vote_trade (b c : Nat) (hc : 0 < c) :
    (0 < (b : Int) - c - c ∧ (0 : Int) - c - c < 0) ↔ 2*c < b := by omega

/-- A service needs a threshold of identically sized unconditional
pledges. The largest number who can stay out while it succeeds is
bounded by the excess capacity of the full group. -/
theorem missing_pledges (members absent ticket cost : Nat) (h : absent ≤ members) :
    cost ≤ (members - absent) * ticket ↔ cost + absent * ticket ≤ members * ticket := by
  have he : (members - absent) * ticket + absent * ticket = members * ticket := by
    rw [← Nat.add_mul, Nat.sub_add_cancel h]
  omega

/-- The probability of a decisive vote is 1 in d. An individual values
the outcome at b and pays c for perfect information. The second account
also includes fixed expressive benefits e. All inputs are whole units. -/
theorem informed_vote (d b c e : Nat) (hd : 0 < d) :
    (b ≤ d*c ∧ d*c < b + d*e) ↔
    (b ≤ d*c ∧ d*c - b < d*e ∧ 0 < e) := by
  have h : 0 < d*e ↔ 0 < e := by
    constructor
    · intro he
      apply Classical.byContradiction
      intro hneg
      have hz : e = 0 := by omega
      simp [hz] at he
    · exact Nat.mul_pos hd
  omega

/-- Two insurers can each save b from immediate suppression. If one
provider must pay the entire dispatch cost c, neither has a strict
unilateral incentive although their combined saving covers the cost. -/
theorem dispatch_coordination (b c : Nat) :
    (b ≤ c ∧ ∃ x y : Nat, x ≤ b ∧ y ≤ b ∧ x + y = c) ↔
      b ≤ c ∧ c ≤ 2*b := by
  constructor
  · rintro ⟨h,x,y,hx,hy,hc⟩
    omega
  · rintro ⟨h,k⟩
    exact ⟨h, b, c - b, by omega⟩

/-- A driver changes sides at a boundary if one operator deviates.
The operator gains g from a local standard but loses k on each
of n journeys that must change. Only internalized costs enter. -/
theorem common_rule (gain journeys switching : Nat) :
    (∀ n, journeys ≤ n → gain ≤ n * switching) ↔ gain ≤ journeys * switching := by
  constructor
  · exact fun h => h journeys (Nat.le_refl _)
  · exact fun h _ hn => Nat.le_trans h (Nat.mul_le_mul_right switching hn)

/-- Two investments A and B have identical receipts apart from a
future benefit of B. Only a fraction k/d of that benefit is privately
saleable. Compare increments after multiplying by the positive d. -/
theorem resale_wedge (cost benefit k d : Nat) (hd : 0 < d) :
    (k * benefit < d * cost ∧ d * cost < d * benefit) ↔
      (k * benefit < d * cost ∧ cost < benefit) := by
  rw [Nat.mul_lt_mul_left hd]

/-- At a common price, sellers' reservation prices
bound the bids of buyers in opposite directions. A single price can
support exchange exactly when the two closed intervals overlap. -/
theorem common_quote (seller buyer nextSeller nextBuyer : Nat) :
    (∃ p : Nat, seller ≤ p ∧ p ≤ buyer ∧ p ≤ nextSeller ∧ nextBuyer ≤ p) ↔
      max seller nextBuyer ≤ min buyer nextSeller := by
  constructor
  · rintro ⟨p,h1,h2,h3,h4⟩
    omega
  · intro h
    exact ⟨max seller nextBuyer, by omega⟩

/-- If a two-input production technique needs l units of labor and
m of material, profitable use does not imply up-front feasibility. -/
theorem profitable_but_unfunded (labor materials : Nat) (h : 0 < labor + materials) :
    ∃ cash receipts : Nat, cash < labor + materials ∧ labor + materials < receipts := by
  exact ⟨0, labor + materials + 1, h, by omega⟩

/-- Error decomposition for a proxy measure. The recorded ranking can
reverse exactly when the advantage in measurement error beats the real gap. -/
theorem proxy_reversal (a b errorA errorB : Int) :
    b + errorB < a + errorA ↔ b - a < errorA - errorB := by omega

/-- Starting from an accepted fallback, a one-step departure that
preserves the fallback adds a choice without lowering the best
attainable score. If it destroys the fallback the conclusion need not hold. -/
theorem retained_exit (old trial : Nat) :
    old ≤ max old trial ∧ (max old trial = old ↔ trial ≤ old) ∧
      (trial < old → trial < max old trial) := by omega

/-- For two candidate arrangements with rectangular ranges of losses,
A has strictly lower loss under every combination exactly when its
upper bound is below B's lower bound. Correlated possibilities may
permit stronger conclusions than this rectangular uncertainty set. -/
theorem robust_comparison (a b c d : Nat) (h : a ≤ b) (k : c ≤ d) :
    (∀ x y : Nat, a ≤ x → x ≤ b → c ≤ y → y ≤ d → x < y) ↔ b < c := by
  constructor
  · intro f
    exact f b c h (Nat.le_refl _) (Nat.le_refl _) k
  · intro f x y h1 h2 h3 h4
    omega

/-- A productive stock loses wear each year and receives a replacement.
At constant rates a flat inventory requires replacement equal to wear.
Allowing negative stocks in the accounting identity avoids truncation. -/
def stock (start wear replacement : Int) : Nat → Int
  | 0 => start
  | t + 1 => stock start wear replacement t - wear + replacement

theorem capital_upkeep (start wear replacement : Int) :
    (∀ n, stock start wear replacement n = start) ↔ replacement = wear := by
  constructor
  · intro steady
    have h := steady 1
    simp [stock] at h
    omega
  · intro equal n
    induction n with
    | zero => rfl
    | succ n ih => rw [stock, ih]; omega

/-- Two participants who all prefer a shared convention
only when others use it. If each unilateral deviation costs x while
success would pay y, both uniform choices can resist unilateral changes. -/
def matching (x y : Nat) (me other : Bool) : Int :=
  if me then (if other then y else -(x : Int)) else 0

theorem coordination_trap (x y : Nat) (cost : 0 < x) (benefit : 0 < y) :
    matching x y true false < matching x y false false ∧
    matching x y false true < matching x y true true ∧
    matching x y false false < matching x y true true := by
  simp [matching, cost, benefit]

/-- A publicized forecast of a binary action cannot be correct in every
case if a particular recipient always chooses the opposite action. -/
theorem reflexive_forecast (respond : Bool → Bool)
    (contrary : ∀ predicted, respond predicted = !predicted) :
    ¬ ∃ p, respond p = p := by
  rintro ⟨p,h⟩
  rw [contrary] at h
  cases p <;> contradiction

end Reasoning
