import Lean
set_option warningAsError true
namespace GeekToMe
theorem euclid_gcd (a b d : Nat) :
    d ∣ Nat.gcd a b ↔ d ∣ a ∧ d ∣ b :=
  Nat.dvd_gcd_iff
example : ∀ a b d : Nat, d ∣ Nat.gcd a b ↔ d ∣ a ∧ d ∣ b :=
  euclid_gcd
end GeekToMe
#check GeekToMe.euclid_gcd
#print axioms GeekToMe.euclid_gcd
