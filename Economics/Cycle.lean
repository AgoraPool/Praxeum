import Std

set_option autoImplicit false

/-!
A finite project ladder, illustrating one Mises–Hayek refinancing channel.
There is one project for each integer annual yield in 1,...,n. Each needs
one rolling loan. A project starts iff its yield strictly exceeds the quote.
Projects with the highest yields get priority. Borrowers extrapolate the
boom rate. Every open project must requalify as loans roll over.

The quote schedule and rollover rule are premises. No theorem identifies
the natural rate in data or predicts output or employment.
-/
namespace Cycle

/-- Count actual qualifying yields, including none when the quote is too high. -/
def eligible (n quote : Nat) : List Nat :=
  ((List.range n).map Nat.succ).filter (fun y => quote < y)

theorem eligible_count (n quote : Nat) :
    (eligible n quote).length = n - quote := by
  induction n with
  | zero => simp [eligible]
  | succ n ih =>
    unfold eligible at *
    rw [List.range_succ, List.map_append, List.filter_append, List.length_append, ih]
    by_cases h : quote < n + 1
    · simp [h]
      omega
    · simp [h]
      omega

/-- Choose the lowest nonnegative integer quote that clears the funding
constraint. Unused funds are possible when every project qualifies. -/
def rate (n funds : Nat) := n - funds

def financed (n funds : Nat) := n - rate n funds

theorem market_clears (n funds : Nat) :
    (eligible n (rate n funds)).length = min n funds ∧
    ∀ q, q < rate n funds → funds < (eligible n q).length := by
  rw [eligible_count]
  unfold rate
  constructor
  · omega
  · intro q h
    rw [eligible_count]
    omega

/-- At the peak, b units are backed by saving and c are temporary credit. -/
def excess (n b c : Nat) := financed n (b + c) - financed n b

theorem rate_wedge (n b c : Nat) :
    rate n (b + c) ≤ rate n b ∧
    excess n b c = rate n b - rate n (b + c) ∧
    excess n b c = min c (n - b) := by
  unfold excess financed rate
  omega

/-- Exactly the projects in this yield interval qualify solely at the lower rate. -/
theorem marginal_project (n b c y : Nat) :
    (y ∈ eligible n (rate n (b + c)) ∧ y ∉ eligible n (rate n b)) ↔
      rate n (b + c) < y ∧ y ≤ rate n b := by
  have membership (q : Nat) :
      y ∈ eligible n q ↔ 0 < y ∧ y ≤ n ∧ q < y := by
    simp only [eligible, List.mem_filter, List.mem_map, List.mem_range, decide_eq_true_eq]
    constructor
    · rintro ⟨⟨j, hj, hjy⟩, h⟩
      omega
    · rintro ⟨hy, hn, h⟩
      exact ⟨⟨y - 1, by omega, by omega⟩, h⟩
  rw [membership, membership]
  unfold rate
  omega

/-- k units of new saving are available when temporary funding expires.
No new projects enter this cohort after the peak. -/
def survive (n b c k : Nat) := min (financed n (b + c)) (financed n (b + k))

def bust (n b c k : Nat) := financed n (b + c) - survive n b c k

theorem bust_size (n b c k : Nat) :
    bust n b c k = excess n b c - k := by
  unfold bust survive excess financed rate
  omega

theorem bust_iff (n b c k : Nat) :
    0 < bust n b c k ↔ k < c ∧ b + k < n := by
  rw [bust_size, (rate_wedge n b c).2.2]
  omega

/-- An equal expansion financed entirely by durable saving produces the
same boom quote, but it does not force any of these projects to close. -/
theorem savings_comparison (n b c : Nat) :
    rate n (b + c) = rate n ((b + c) + 0) ∧
    bust n (b + c) 0 0 = 0 ∧ bust n b c 0 = excess n b c := by
  rw [bust_size, bust_size]
  simp [excess]

/- Quarter path. Q0 is the baseline. Saving and credit enter in Q1–4.
The portfolio is unchanged in Q5–8. Credit is replaced by k units of
saving over Q9–12. Integer division rounds down to whole funding lots. -/
def phaseIn (q : Nat) := min q 4
def exitStep (q : Nat) := min (q - 8) 4

def backed (s a k q : Nat) :=
  s + a * phaseIn q / 4 + k * exitStep q / 4

def funds (s a c k q : Nat) :=
  s + a * phaseIn q / 4 +
    (c * (phaseIn q - exitStep q) + k * exitStep q) / 4

def started (n s a c q : Nat) := financed n (funds s a c 0 (min q 4))

def active (n s a c k q : Nat) :=
  min (started n s a c q) (financed n (funds s a c k q))

def closed (n s a c k q : Nat) := started n s a c q - active n s a c k q

theorem boom_endpoint (n s a c k : Nat) :
    active n s a c k 4 = financed n (s + a + c) ∧
    rate n (funds s a c k 4) = rate n (s + a + c) := by
  simp [active, started, funds, phaseIn, exitStep]

theorem rollover_endpoint (n s a c k : Nat) :
    closed n s a c k 12 = bust n (s + a) c k := by
  simp [closed, active, started, funds, phaseIn, exitStep, bust, survive, show min 12 4 = 4 by decide]

end Cycle
