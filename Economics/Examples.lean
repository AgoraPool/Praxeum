import Economics.Marginal

set_option autoImplicit false

/-!
Illustrative rankings of ten uses for each good, attributed to one
hypothetical household. These examples are not historical measurements.
-/
namespace Examples

abbrev Uses := List (String × Nat)

def water : Uses := [
  ("drinking", 100), ("cooking", 74), ("washing", 54), ("laundry", 39),
  ("watering vegetables", 28), ("cleaning floors", 20), ("watering flowers", 14),
  ("washing the car", 10), ("filling a fountain", 7), ("sprinkling the lawn", 5)]

def grain : Uses := [
  ("bread", 100), ("porridge", 90), ("seed for planting", 78), ("feeding hens", 65),
  ("winter reserves", 53), ("feeding goats", 42), ("baking cakes", 32),
  ("brewing", 23), ("feeding wild birds", 15), ("crafts", 8)]

def firewood : Uses := [
  ("heating the home", 100), ("cooking", 85), ("heating water", 70),
  ("drying clothes", 60), ("warming the workshop", 60), ("smoking food", 45),
  ("heating a guest room", 30), ("baking", 30), ("a campfire", 15), ("decoration", 5)]

def score (uses : Uses) (i : Nat) : Nat := (uses[i]?.map Prod.snd).getD 0

def ranked (uses : Uses) : Bool :=
  (List.range uses.length).all fun i => Marginal.mu (score uses) i == score uses i

/-- All three examples allocate in weak priority order, including ties. -/
theorem examples_ranked : ranked water ∧ ranked grain ∧ ranked firewood := by decide

end Examples
