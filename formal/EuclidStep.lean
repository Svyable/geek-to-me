import Lean
set_option warningAsError true
namespace GeekToMe
theorem euclid_step (a b : Nat) (h : 0 < b) :
    Nat.gcd a b = Nat.gcd b (a % b) ∧ a % b < b := by
  constructor
  · calc
      Nat.gcd a b = Nat.gcd b a := Nat.gcd_comm a b
      _ = Nat.gcd (a % b) b := Nat.gcd_rec b a
      _ = Nat.gcd b (a % b) := Nat.gcd_comm (a % b) b
  · exact Nat.mod_lt a h
example : ∀ a b : Nat, 0 < b → Nat.gcd a b = Nat.gcd b (a % b) ∧ a % b < b :=
  euclid_step
end GeekToMe
#check GeekToMe.euclid_step
#print axioms GeekToMe.euclid_step
