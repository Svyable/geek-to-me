import Lean
set_option warningAsError true
namespace GeekToMe
/-- Every proposed enumeration of infinite binary sequences misses a sequence. -/
theorem cantor_diagonal (f : Nat → Nat → Bool) :
    ∃ g : Nat → Bool, ∀ n : Nat, g ≠ f n := by
  refine ⟨fun n => !(f n n), ?_⟩
  intro n h
  have hn := congrFun h n
  change (!(f n n)) = f n n at hn
  cases hb : f n n <;> simp [hb] at hn

-- A separate statement check prevents accidental weakening.
example : ∀ f : Nat → Nat → Bool, ∃ g : Nat → Bool, ∀ n : Nat, g ≠ f n :=
  cantor_diagonal
end GeekToMe
#check GeekToMe.cantor_diagonal
#print axioms GeekToMe.cantor_diagonal
