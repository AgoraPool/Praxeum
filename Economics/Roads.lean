import Std

set_option autoImplicit false

/-!
A one-shot assurance contract for a shared road. All parties know the
other pledges, including the sponsor's seed. Everyone may use the road.
The option is to pledge a fixed amount or pass. All pledges are collected
in full at the threshold. Below it they are returned without cost.
Any surplus is set aside and gives no extra benefit in this period.
-/
namespace Roads

/-- An escrow releases a given amount exactly when total promises suffice. -/
def release (cost total amount : Nat) : Nat :=
  if cost ≤ total then amount else 0

/-- The household values a completed repair in dollars and pays its pledge. -/
def net (cost others value pledge : Nat) : Int :=
  (release cost (others + pledge) value : Int) - release cost (others + pledge) pledge

/-- The change in this household's payoff from pledging instead of passing. -/
def gain (cost others value pledge : Nat) : Int :=
  net cost others value pledge - net cost others value 0

/-- Even a valuable project collects nothing when this pledge cannot close the gap. -/
theorem refund_if_short (cost others value pledge : Nat)
    (short : others + pledge < cost) :
    release cost (others + pledge) (others + pledge) = 0 ∧
    release cost (others + pledge) pledge = 0 ∧
    gain cost others value pledge = 0 := by
  have alone : others < cost := by omega
  simp [gain, net, release, Nat.not_le.mpr short, Nat.not_le.mpr alone]

/-- A pledge helps its maker strictly exactly when it changes the outcome
and the value of the repair exceeds the payment. -/
theorem pivotal_gain (cost others value pledge : Nat) :
    0 < gain cost others value pledge ↔
    others < cost ∧ cost ≤ others + pledge ∧ pledge < value := by
  unfold gain net release
  split <;> split <;> omega

/-- Once others cover the cost, the household gets the same benefit either way.
Paying a positive pledge sacrifices exactly its amount. -/
theorem free_rider (cost others value pledge : Nat) (covered : cost ≤ others) :
    gain cost others value pledge = -(pledge : Int) := by
  have enough : cost ≤ others + pledge := by omega
  simp [gain, net, release, enough, covered]
  omega

/-- A larger seed cannot undo funding with the same household pledges.
This says nothing about changes in the pledges people choose to make. -/
theorem seed_monotone (cost households seed larger : Nat)
    (increase : seed ≤ larger) (covered : cost ≤ households + seed) :
    cost ≤ households + larger := by
  omega

/- Ten households decide simultaneously without a sponsor. All value the
repair at $150. Each can pledge $100 or pass. For a unilateral deviation,
hold the other nine choices fixed. Only the number of other signers matters. -/
def signGain (others : Nat) : Int := gain 800 (others * 100) 150 100

/-- At k signatures a signer faces k − 1 other signatures and a passer faces k.
Check each type only if present. No one can profit by switching actions. -/
def nash (k : Nat) : Prop :=
  k ≤ 10 ∧
  (0 < k → 0 ≤ signGain (k - 1)) ∧
  (k < 10 → signGain k ≤ 0)

/-- Every household would strictly lose by switching its own action. -/
def strictNash (k : Nat) : Prop :=
  k ≤ 10 ∧
  (0 < k → 0 < signGain (k - 1)) ∧
  (k < 10 → signGain k < 0)

private theorem incentive (others : Nat) :
    (0 < signGain others ↔ others = 7) ∧ (signGain others < 0 ↔ 8 ≤ others) := by
  unfold signGain gain net release
  split <;> split <;> omega

/-- With at most six signatures, even the next signature triggers a refund.
At seven a passer wants to join. Above eight a signer wants to withdraw. -/
theorem nash_iff (k : Nat) : nash k ↔ k ≤ 6 ∨ k = 8 := by
  have signer := incentive (k - 1)
  have passer := incentive k
  unfold nash
  omega

/-- With exactly eight signatures, every signer is pivotal and both passers
already receive the benefit. The identities of the eight signers can vary. -/
theorem strict_nash_iff (k : Nat) : strictNash k ↔ k = 8 := by
  have signer := incentive (k - 1)
  have passer := incentive k
  unfold strictNash
  omega

end Roads
