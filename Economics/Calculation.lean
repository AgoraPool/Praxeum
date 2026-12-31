import Std

set_option autoImplicit false

/-!
Eight interchangeable lots go to rail or bridges. A feasible rail quantity
x satisfies x ≤ c and x ≤ 8. Both schedules use the same accounting unit.
The market index is t. An assumed extra rail benefit of 4 * e per lot is
represented by evaluating the same score at t + e.
-/
namespace Calculation

/-- Lot indices start at zero. -/
def railBid (t i : Nat) : Int := 16 + 4 * (t : Int) - 2 * (i : Int)

def bridgeBid (i : Nat) : Int := 32 - 2 * (i : Int)

def total (bid : Nat → Int) : Nat → Int
  | 0 => 0
  | q + 1 => total bid q + bid q

def score (t x : Nat) : Int := total (railBid t) x + total bridgeBid (8 - x)

def best (t c : Nat) : Nat := min t (min c 8)

def gap (t c x : Nat) : Int := score t (best t c) - score t x

def quote (t c : Nat) : Nat := 16 + 2 * best t c

/-- One extra rail lot replaces the last bridge lot. -/
theorem marginal_change (t x : Nat) (h : x < 8) :
    score t (x + 1) - score t x = 4 * ((t : Int) - x) - 2 := by
  have remaining : 8 - x = (8 - (x + 1)) + 1 := by omega
  unfold score
  rw [remaining, total, total]
  unfold railBid bridgeBid
  omega

/-- Each step toward t raises the score by at least two, even at the last step. -/
theorem score_order (t x y : Nat) (hxy : x ≤ y) (hy : y ≤ 8) :
    (y ≤ t → score t x + 2 * ((y : Int) - x) ≤ score t y) ∧
    (t ≤ x → score t y + 2 * ((y : Int) - x) ≤ score t x) := by
  induction y with
  | zero =>
    have hx : x = 0 := by omega
    subst x
    omega
  | succ y ih =>
    by_cases same : x = y + 1
    · subst x
      omega
    obtain ⟨up, down⟩ := ih (by omega) (by omega)
    have step := marginal_change t y (by omega)
    constructor
    · intro h
      have prev := up (by omega)
      omega
    · intro h
      have prev := down h
      omega

theorem best_feasible (t c : Nat) : best t c ≤ c ∧ best t c ≤ 8 := by
  unfold best
  omega

/-- Every other feasible allocation has strictly lower value. -/
theorem unique_best (t c x : Nat) (hc : x ≤ c) (hs : x ≤ 8) (hne : x ≠ best t c) :
    score t x < score t (best t c) := by
  rcases Nat.lt_or_gt_of_ne hne with below | above
  · have gain := (score_order t x (best t c) (by omega) (best_feasible t c).2).1
      (Nat.min_le_left _ _)
    omega
  · have uncapped : t ≤ best t c := by
      unfold best at *
      omega
    have loss := (score_order t (best t c) x (by omega) hs).2 uncapped
    omega

theorem optimal (t c x : Nat) (hc : x ≤ c) (hs : x ≤ 8) :
    score t x ≤ score t (best t c) := by
  by_cases same : x = best t c
  · rw [same]
    exact Int.le_refl _
  exact Int.le_of_lt (unique_best t c x hc hs same)

/-- The planner receives exactly the same report in both states. With c = 8,
the optimum is 2 in one state and 6 in the other. Any common choice loses at
least eight points somewhere. This concerns only the stated information limit. -/
theorem indistinguishable_reports {Report : Type} (plan : Report → Nat) (report : Report)
    (h : plan report ≤ 8) :
    8 ≤ gap 2 8 (plan report) ∨ 8 ≤ gap 6 8 (plan report) := by
  rcases Nat.le_total (plan report) 4 with low | high
  · right
    have atFour : gap 6 8 4 = 8 := by decide
    have up := (score_order 6 (plan report) 4 low (by decide)).1 (by decide)
    unfold gap at *
    omega
  · left
    have atFour : gap 2 8 4 = 8 := by decide
    have down := (score_order 2 4 (plan report) high h).2 (by decide)
    unfold gap at *
    omega

/-- At the common quote every chosen lot covers its price. No unchosen
available lot bids more. A tied buyer can decline the extra lot. -/
theorem market_clears (t c : Nat) :
    (∀ i, i < best t c → (quote t c : Int) ≤ railBid t i) ∧
    (∀ i, best t c ≤ i → i < min c 8 → railBid t i ≤ (quote t c : Int)) ∧
    (∀ i, i < 8 - best t c → (quote t c : Int) ≤ bridgeBid i) ∧
    (∀ i, 8 - best t c ≤ i → i < 8 → bridgeBid i ≤ (quote t c : Int)) := by
  unfold quote best railBid bridgeBid
  refine ⟨?_, ?_, ?_, ?_⟩
  · intro i chosen
    omega
  · intro i unchosen available
    omega
  · intro i chosen
    omega
  · intro i unchosen available
    omega

end Calculation
