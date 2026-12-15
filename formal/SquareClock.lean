import Lean
set_option warningAsError true

namespace GeekToMe

/-- A finite, kernel-checked exhaustive arithmetic lemma for all residues modulo 12.
It is a lemma, not the public theorem: the next statement transfers it to every Nat. -/
private theorem finite_square_mod_twelve :
    ∀ r : Fin 12,
      (r.val * r.val) % 12 = 0 ∨
      (r.val * r.val) % 12 = 1 ∨
      (r.val * r.val) % 12 = 4 ∨
      (r.val * r.val) % 12 = 9 := by
  decide

/-- For every natural number (not just a sample), its square has one of four
residues modulo twelve. -/
theorem square_mod_twelve (n : Nat) :
    (n * n) % 12 = 0 ∨ (n * n) % 12 = 1 ∨
    (n * n) % 12 = 4 ∨ (n * n) % 12 = 9 := by
  have h := finite_square_mod_twelve
    ⟨n % 12, Nat.mod_lt n (by decide)⟩
  simpa only [Nat.mul_mod, Nat.mod_mod] using h

/-- Exact characterization: a natural number is a square residue mod 12
if and only if it is 0, 1, 4, or 9. Every allowed residue is realized. -/
theorem square_mod_twelve_iff (r : Nat) :
    (∃ n : Nat, (n * n) % 12 = r) ↔
      r = 0 ∨ r = 1 ∨ r = 4 ∨ r = 9 := by
  constructor
  · rintro ⟨n, hn⟩
    simpa only [hn] using square_mod_twelve n
  · intro hr
    rcases hr with h | h | h | h
    · subst r
      exact ⟨0, by decide⟩
    · subst r
      exact ⟨1, by decide⟩
    · subst r
      exact ⟨2, by decide⟩
    · subst r
      exact ⟨3, by decide⟩

/-- The picture's twelve-slot square clock has an exact six-step period
for every natural number, not merely the first twelve displayed values. -/
theorem square_mod_twelve_period_six (n : Nat) :
    ((n + 6) * (n + 6)) % 12 = (n * n) % 12 := by
  have h : (n + 6) * (n + 6) = n * n + 12 * (n + 3) := by
    simp only [Nat.add_mul, Nat.mul_add]
    omega
  rw [h]
  simp [Nat.add_mod, Nat.mul_mod]


/-- Modular arithmetic respects squaring at *any* modulus, including zero.
This is the generic bridge from a congruence of inputs to squares. -/
theorem square_mod_congruence (m a b : Nat)
    (h : a % m = b % m) : (a * a) % m = (b * b) % m := by
  calc
    (a * a) % m = ((a % m) * (a % m)) % m := Nat.mul_mod a a m
    _ = ((b % m) * (b % m)) % m := by simp only [h]
    _ = (b * b) % m := (Nat.mul_mod b b m).symm

/-- The exact gap between consecutive squares is odd, at every scale. -/
theorem consecutive_square_odd_gap (n : Nat) :
    (n + 1) * (n + 1) = n * n + (2 * n + 1) := by
  simp only [Nat.add_mul, Nat.mul_add]
  omega

/-- A multiple of six is a period, by ordinary induction on the
number of shifts. No stronger induction principle is needed. -/
private theorem square_mod_twelve_shift_six_mul (r k : Nat) :
    ((r + 6 * k) * (r + 6 * k)) % 12 = (r * r) % 12 := by
  induction k with
  | zero => simp
  | succ k ih =>
    have hstep : r + 6 * (k + 1) = (r + 6 * k) + 6 := by omega
    calc
      ((r + 6 * (k + 1)) * (r + 6 * (k + 1))) % 12 =
          (((r + 6 * k) + 6) * ((r + 6 * k) + 6)) % 12 := by rw [hstep]
      _ = ((r + 6 * k) * (r + 6 * k)) % 12 :=
        square_mod_twelve_period_six (r + 6 * k)
      _ = (r * r) % 12 := ih

/-- Stronger than the six-step shift theorem: the value is entirely
determined by the input modulo six, for every natural input. -/
theorem square_mod_twelve_mod_six (n : Nat) :
    (n * n) % 12 = ((n % 6) * (n % 6)) % 12 := by
  calc
    (n * n) % 12 =
        (((n % 6) + 6 * (n / 6)) *
         ((n % 6) + 6 * (n / 6))) % 12 := by
           simp only [Nat.mod_add_div]
    _ = ((n % 6) * (n % 6)) % 12 :=
      square_mod_twelve_shift_six_mul (n % 6) (n / 6)

/-- Exactly which of the six input classes yield each of the four
output residues. This enumerates the full fibers, not just the image. -/
private theorem finite_square_clock_fibers :
    ∀ r : Fin 6,
      (((r.val * r.val) % 12 = 0 ↔ r.val = 0) ∧
       ((r.val * r.val) % 12 = 1 ↔ r.val = 1 ∨ r.val = 5) ∧
       ((r.val * r.val) % 12 = 4 ↔ r.val = 2 ∨ r.val = 4) ∧
       ((r.val * r.val) % 12 = 9 ↔ r.val = 3)) := by
  decide

/-- Complete fibers of the square clock modulo twelve, with no size
restriction on n. In particular, zero occurs exactly on multiples of 6. -/
theorem square_mod_twelve_fibers (n : Nat) :
    (((n * n) % 12 = 0 ↔ n % 6 = 0) ∧
     ((n * n) % 12 = 1 ↔ n % 6 = 1 ∨ n % 6 = 5) ∧
     ((n * n) % 12 = 4 ↔ n % 6 = 2 ∨ n % 6 = 4) ∧
     ((n * n) % 12 = 9 ↔ n % 6 = 3)) := by
  have h := finite_square_clock_fibers
    ⟨n % 6, Nat.mod_lt n (by decide)⟩
  simpa only [← square_mod_twelve_mod_six n] using h

/-- A shift preserves every square residue iff the shift is divisible by
six. Thus six is the *least positive* period, not merely one period. -/
theorem square_mod_twelve_period_iff (k : Nat) :
    (∀ n : Nat, ((n + k) * (n + k)) % 12 = (n * n) % 12) ↔
      k % 6 = 0 := by
  constructor
  · intro h
    have hzero : (k * k) % 12 = 0 := by
      simpa using h 0
    exact (square_mod_twelve_fibers k).1.mp hzero
  · intro hk n
    have hnk : (n + k) % 6 = n % 6 := by
      simp [Nat.add_mod, hk]
    calc
      ((n + k) * (n + k)) % 12 =
          (((n + k) % 6) * ((n + k) % 6)) % 12 :=
        square_mod_twelve_mod_six (n + k)
      _ = ((n % 6) * (n % 6)) % 12 := by rw [hnk]
      _ = (n * n) % 12 := (square_mod_twelve_mod_six n).symm

/-- There cannot be a nonzero period shorter than six. -/
theorem square_mod_twelve_minimal_positive_period (k : Nat)
    (hk : 0 < k)
    (h : ∀ n : Nat,
      ((n + k) * (n + k)) % 12 = (n * n) % 12) :
    6 ≤ k := by
  have hm : k % 6 = 0 := (square_mod_twelve_period_iff k).mp h
  omega

-- Exact signature checks. None of these weaken the theorem statements.
example : ∀ n : Nat,
    (n * n) % 12 = 0 ∨ (n * n) % 12 = 1 ∨
    (n * n) % 12 = 4 ∨ (n * n) % 12 = 9 :=
  square_mod_twelve
example : ∀ r : Nat,
    (∃ n : Nat, (n * n) % 12 = r) ↔
      r = 0 ∨ r = 1 ∨ r = 4 ∨ r = 9 :=
  square_mod_twelve_iff
example : ∀ n : Nat,
    ((n + 6) * (n + 6)) % 12 = (n * n) % 12 :=
  square_mod_twelve_period_six

end GeekToMe

#check GeekToMe.square_mod_twelve
#check GeekToMe.square_mod_twelve_iff
#check GeekToMe.square_mod_twelve_period_six
#print axioms GeekToMe.square_mod_twelve
#print axioms GeekToMe.square_mod_twelve_iff
#print axioms GeekToMe.square_mod_twelve_period_six

#check GeekToMe.square_mod_congruence
#check GeekToMe.consecutive_square_odd_gap
#check GeekToMe.square_mod_twelve_mod_six
#check GeekToMe.square_mod_twelve_fibers
#check GeekToMe.square_mod_twelve_period_iff
#check GeekToMe.square_mod_twelve_minimal_positive_period
#print axioms GeekToMe.square_mod_congruence
#print axioms GeekToMe.consecutive_square_odd_gap
#print axioms GeekToMe.square_mod_twelve_mod_six
#print axioms GeekToMe.square_mod_twelve_fibers
#print axioms GeekToMe.square_mod_twelve_period_iff
#print axioms GeekToMe.square_mod_twelve_minimal_positive_period
