import Lean
set_option warningAsError true
namespace GeekToMe
/-- A total implementation using a decreasing fuel argument. -/
def euclidFuel : Nat → Nat → Nat → Nat
  | 0, a, _ => a
  | fuel + 1, a, b => if b = 0 then a else euclidFuel fuel b (a % b)

/-- With sufficient fuel, the remainder algorithm computes the gcd. -/
theorem euclid_fuel_correct (fuel a b : Nat) (h : b ≤ fuel) :
    euclidFuel fuel a b = Nat.gcd a b := by
  induction fuel generalizing a b with
  | zero =>
    have hb : b = 0 := by omega
    subst b
    simp [euclidFuel]
  | succ fuel ih =>
    by_cases hb : b = 0
    · subst b
      simp [euclidFuel]
    · have hlt : a % b < b := Nat.mod_lt a (Nat.pos_of_ne_zero hb)
      have hle : a % b ≤ fuel := by omega
      simp only [euclidFuel, if_neg hb]
      rw [ih b (a % b) hle]
      calc
        Nat.gcd b (a % b) = Nat.gcd (a % b) b := Nat.gcd_comm _ _
        _ = Nat.gcd b a := (Nat.gcd_rec b a).symm
        _ = Nat.gcd a b := Nat.gcd_comm _ _

def euclid (a b : Nat) : Nat := euclidFuel b a b

theorem euclid_correct (a b : Nat) : euclid a b = Nat.gcd a b :=
  euclid_fuel_correct b a b (Nat.le_refl b)

example : euclid 1071 462 = 21 := by decide
example : ∀ a b : Nat, euclid a b = Nat.gcd a b := euclid_correct
end GeekToMe
#check GeekToMe.euclid_correct
#print axioms GeekToMe.euclid_correct
