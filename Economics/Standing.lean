import Std

set_option autoImplicit false

/-! Legal and ethical tests are conditional rules. The predicates do not
establish who ought to have authority, legal title or moral standing. -/
namespace Standing

/-- Only one lane reaches the home. A permanent easement can replace
ad hoc permission. The external veto is a distinct constraint. -/
def privateRoute (invite permit easement : Bool) := invite && (permit || easement)
def entry (invite permit easement veto : Bool) :=
  privateRoute invite permit easement && !veto

theorem route_veto (i p e v : Bool) :
    privateRoute i p e = true ∧ entry i p e v = false ↔
    i = true ∧ (p = true ∨ e = true) ∧ v = true := by
  cases i <;> cases p <;> cases e <;> cases v <;> decide

theorem route_easement (p : Bool) : entry true p true false = true := by
  cases p <;> rfl

/-- A risk-neutral model of monetary deterrence. Recovery and the award
are in tens of crowns, p in tenths. The illicit gain is 100 crowns. -/
def expected (p award available : Int) := p * min award available

theorem remedy_threshold (p award available : Int) (hp : 0 ≤ p) :
    100 ≤ expected p award available ↔ 100 ≤ p * award ∧ 100 ≤ p * available := by
  unfold expected
  by_cases h : award ≤ available
  · rw [Int.min_eq_left h]
    have := Int.mul_le_mul_of_nonneg_left h hp
    omega
  · have hl : available ≤ award := by omega
    rw [Int.min_eq_right hl]
    have := Int.mul_le_mul_of_nonneg_left hl hp
    omega

theorem remedy_ceiling (p award available more : Int)
    (h : available ≤ award) (hm : 0 ≤ more) :
    expected p (award + more) available = expected p award available := by
  unfold expected
  rw [Int.min_eq_right (by omega : available ≤ award + more), Int.min_eq_right h]

/-- A replacement invoice is always presented. A separate service warranty
covers a later failure. The narrow deception rule requires nonperformance,
knowledge of falsity and reliance, with all other elements assumed. -/
def deception (installed knowing reliance : Bool) :=
  !installed && knowing && reliance

theorem invoice_test (i k r : Bool) :
    deception i k r = true ↔ i = false ∧ k = true ∧ r = true := by
  simp [deception, and_assoc]

theorem invoice_independent (failed : Bool) :
    ∃ i k r : Bool, deception i k r ≠ failed := by
  cases failed
  · exact ⟨false, true, true, by decide⟩
  · exact ⟨true, false, false, by decide⟩

/-- Equal exposures. Before counts of the chosen outcome were 50 and
40. The untreated change can differ by an unknown signed deviation. -/
def untreated (control deviation : Int) := 50 + (control - 40) + deviation
def effect (observed control deviation : Int) := observed - untreated control deviation

theorem trend_sign (observed control deviation : Int) :
    effect observed control deviation < 0 ↔
      (observed - 50) - (control - 40) < deviation := by
  unfold effect untreated
  omega

theorem trend_ambiguity (observed control bound : Int) :
    effect observed control bound < 0 ∧ 0 < effect observed control (-bound) ↔
      -bound < effect observed control 0 ∧ effect observed control 0 < bound := by
  unfold effect untreated
  omega

/-- Three distinct proposed grounds for protection. A ground and the
ability to bear duties need not apply to the same individuals. -/
def hybrid (sentient agent human : Bool) := sentient || agent || human

theorem standing_separation (s a h : Bool) :
    hybrid s a h = true ∧ a = false ↔
      (s = true ∨ h = true) ∧ a = false := by
  cases a <;> simp [hybrid]

theorem standing_counterexample :
    ¬ (∀ s a h : Bool, hybrid s a h = true → a = true) := by
  intro rule
  have contra := rule true false false rfl
  contradiction

/-- Sen's profile. Scores for nobody, Ada and Ben reading must differ.
The three switches impose N > A, B > N and A > B respectively. -/
def admissible (ada ben unanimous : Bool) (n a b : Nat) : Bool :=
  (!ada || decide (a < n)) && (!ben || decide (n < b)) && (!unanimous || decide (b < a))

def orders : List (Nat × Nat × Nat) :=
  [(3,2,1), (3,1,2), (2,3,1), (1,3,2), (2,1,3), (1,2,3)]

def accepted (ada ben unanimous : Bool) : Nat :=
  (orders.filter fun (n,a,b) => admissible ada ben unanimous n a b).length

theorem liberty_cycle (n a b : Nat) : admissible true true true n a b = false := by
  simp [admissible]
  omega

theorem liberty_orders (x y z : Bool) :
    accepted x y z = 0 ↔ x = true ∧ y = true ∧ z = true := by
  cases x <;> cases y <;> cases z <;> decide

theorem liberty_relax :
    accepted false true true = 1 ∧ accepted true false true = 1 ∧
    accepted true true false = 1 := by decide

end Standing
