import React, { useState } from 'react';

const ExamSolutions2412AdvM = () => {
  const [expandedQuestions, setExpandedQuestions] = useState({});
  const [activeSection, setActiveSection] = useState('section—a');
  const [searchTerm, setSearchTerm] = useState('');

  const toggleQuestion = (questionId) => {
    setExpandedQuestions(prev => ({
      ...prev,
      [questionId]: !prev[questionId]
    }));
  };

  const toggleAllQuestions = (expand) => {
    const allQuestionIds = ['q1','q2','q3','q4','q5','q6','q7','q8','q9','q10','q11','q12','q13','q14','q15','q16','q17','q18','q19','q20','q21','q22','q23','q24','q25','q26','q27','q28','q29','q30','q31','q32','q33','q34','q35','q36','q37'];
    const newState = {};
    allQuestionIds.forEach(id => {
      newState[id] = expand;
    });
    setExpandedQuestions(newState);
  };

  const questions = {
    
            'section—a': [
                
                {
                    id: 'q1',
                    passage: `In each of the following questions, four answers are provided, of which only one is correct. Choose the correct answer:`,
                    number: '1(a)',
                    text: `For two sets A and B, n(A) = 43, n(B) = 58 and n(A ∪ B) = 71, then n(A ∩ B) =?`,
                    answer: `n(A ∪ B) = n(A) + n(B) - n(A ∩ B)
71 = 43 + 58 - n(A ∩ B)
n(A ∩ B) = 43 + 58 - 71 = 30`,
                    marks: '1',
                    type: 'mcq'
                }
            ,
                {
                    id: 'q2',
                    
                    number: '1(b)',
                    text: `The value of \frac{(25)^3}{(125)^2} is`,
                    answer: `We can rewrite the expression as $\frac{(5^2)^3}{(5^3)^2}$. Using the property of exponents (a<sup>m</sup>)<sup>n</sup> = a<sup>mn</sup>, we get $\frac{5^6}{5^6} = 5^{6-6} = 5^0 = 1$.  Therefore, the value is 1.`,
                    marks: '1',
                    type: 'mcq'
                }
            ,
                {
                    id: 'q3',
                    
                    number: '1(c)',
                    text: `Find the G.C.D. (72 and 120).`,
                    answer: `The GCD of 72 and 120 is 24.  This can be found using the prime factorization method or the Euclidean algorithm.`,
                    marks: '1',
                    type: 'mcq'
                }
            ,
                {
                    id: 'q4',
                    
                    number: '1(d)',
                    text: `If a quadratic equation has a root 5 + 7i, then the equation is`,
                    answer: `If a quadratic equation with real coefficients has a root 5 + 7i, then its other root must be the conjugate 5 - 7i.  Therefore, the equation is (x - (5 + 7i))(x - (5 - 7i)) = 0, which simplifies to x² - 10x + 74 = 0.`,
                    marks: '1',
                    type: 'mcq'
                }
            ,
                {
                    id: 'q5',
                    
                    number: '1(e)',
                    text: `The value of logₐ(mᵖ) is`,
                    answer: `p logₐm`,
                    marks: '1',
                    type: 'mcq'
                }
            ,
                {
                    id: 'q6',
                    
                    number: '1(f)',
                    text: `If 100 < x < 1000, then`,
                    answer: `x represents a three-digit integer.`,
                    marks: '1',
                    type: 'mcq'
                }
            ,
                {
                    id: 'q7',
                    
                    number: '1(g)',
                    text: `If ⁷P₅ = 720, then the value of ⁷C₅ is`,
                    answer: `We know that ⁿPᵣ = n!/(n-r)! and ⁿCᵣ = n!/r!(n-r)!.  Since ⁷P₅ = 720, and ⁷P₅ = 7!/(7-5)! = 7!/2! = 7×6×5×4×3 = 2520, the given information is incorrect.  Assuming the question intended to state a different value for ⁷P₅,  the relationship between permutations and combinations is ⁿPᵣ = ⁿCᵣ × r!. Therefore, if the correct value of ⁷P₅ were known, we could find ⁷C₅ by dividing ⁷P₅ by 5!.`,
                    marks: '1',
                    type: 'mcq'
                }
            ,
                {
                    id: 'q8',
                    
                    number: '1(h)',
                    text: `The value of sin²210° + cos²30° - cot²45° is`,
                    answer: `sin²210° + cos²30° - cot²45° = sin²(180° + 30°) + cos²30° - cot²45° = (-sin30°)² + (√3/2)² - (1)² = (1/2)² + (3/4) - 1 = 1/4 + 3/4 - 1 = 0`,
                    marks: '1',
                    type: 'mcq'
                }
            ,
                {
                    id: 'q9',
                    
                    number: '1(i)',
                    text: `If the inclination of a line is 135°, then the slope of the line is`,
                    answer: `-1`,
                    marks: '1',
                    type: 'mcq'
                }
            ,
                {
                    id: 'q10',
                    
                    number: '1(j)',
                    text: `The gradient of the line joining the points (-3, 5) and (1, 1) is`,
                    answer: `-2`,
                    marks: '1',
                    type: 'mcq'
                }
            
            ]
        ,
            'section—b': [
                
                {
                    id: 'q11',
                    
                    number: '2',
                    text: `Express (√-2 - √-3)² in the form of a + ib.`,
                    answer: `We have (√-2 - √-3)².  We can rewrite this expression using the imaginary unit 'i', where i² = -1.  Thus, √-2 = √2i and √-3 = √3i.  Substituting, we get (√2i - √3i)² = (√2 - √3)²i². Since i² = -1, this simplifies to -(√2 - √3)² = -(2 - 2√6 + 3) = -(5 - 2√6) = -5 + 2√6. Therefore, the expression is in the form a + ib, where a = -5 and b = 2√6.`,
                    marks: '2',
                    type: 'short'
                }
            ,
                {
                    id: 'q12',
                    
                    number: '3',
                    text: `Find the amplitude of 1 + √3i.`,
                    answer: `Let z = 1 + √3i.  The amplitude (or modulus) of a complex number z = x + iy is given by |z| = √(x² + y²).  Therefore, the amplitude of 1 + √3i is √(1² + (√3)²) = √(1 + 3) = √4 = 2.`,
                    marks: '2',
                    type: 'short'
                }
            ,
                {
                    id: 'q13',
                    
                    number: '4',
                    text: `Find the value of k such that one root of 2x² - 5x + k = 0 is twice the other.`,
                    answer: `Let the roots of the quadratic equation 2x² - 5x + k = 0 be α and β.  According to the problem, one root is twice the other, so let α = 2β.  From the relationship between roots and coefficients of a quadratic equation (as per NCERT), we have: α + β = 5/2 and αβ = k/2. Substituting α = 2β into α + β = 5/2, we get 3β = 5/2, which gives β = 5/6.  Therefore, α = 2(5/6) = 5/3.  Now, substituting α and β into αβ = k/2, we get (5/3)(5/6) = k/2. Solving for k, we find k = 2(25/18) = 25/9.`,
                    marks: '2',
                    type: 'short'
                }
            ,
                {
                    id: 'q14',
                    
                    number: '5',
                    text: `How many words can be formed with the letters of the word “EQUATION”?`,
                    answer: `The word EQUATION has 8 letters with the letters E, U, A, T, I, O, N repeated once each.  Therefore, the number of words that can be formed is 8! = 8 × 7 × 6 × 5 × 4 × 3 × 2 × 1 = 40320.`,
                    marks: '2',
                    type: 'short'
                }
            ,
                {
                    id: 'q15',
                    
                    number: '6',
                    text: `Show that the two tangents drawn from an external point to a circle are equal.`,
                    answer: `Let P be an external point, and let PA and PB be the two tangents drawn from P to the circle with center O.  Join OA, OB, and OP.  In right-angled triangles OAP and OBP, OA = OB (radii) and OP is common.  Also, ∠OAP = ∠OBP = 90° (tangent is perpendicular to the radius at the point of contact). Therefore, by RHS congruence criterion, ΔOAP ≅ ΔOBP.  Hence, PA = PB (corresponding parts of congruent triangles are equal).  This proves that the lengths of the two tangents drawn from an external point to a circle are equal.`,
                    marks: '2',
                    type: 'short'
                }
            ,
                {
                    id: 'q16',
                    
                    number: '7',
                    text: `ABCD is a cyclic quadrilateral and PQ is a tangent at A to the circle circumscribing the quadrilateral. If BD is a diameter and ∠ABD = 30° and ∠BDC = 60°, then find ∠CBD.`,
                    answer: `In cyclic quadrilateral ABCD, ∠BAD + ∠BCD = 180° (opposite angles are supplementary).  Since BD is a diameter, ∠BAD = 90°. Therefore, ∠BCD = 90°. In ΔBCD, ∠CBD + ∠BCD + ∠BDC = 180°. Substituting the known values, ∠CBD + 90° + 60° = 180°, which gives ∠CBD = 30°.`,
                    marks: '2',
                    type: 'short'
                }
            ,
                {
                    id: 'q17',
                    
                    number: '8',
                    text: `Find the equation of the line whose y-intercept is -5 and is equally inclined to the axes.`,
                    answer: `A line equally inclined to the axes has a slope of either 1 or -1.  Since the y-intercept is -5, the equation of the line is either y = x - 5 or y = -x - 5.`,
                    marks: '2',
                    type: 'short'
                }
            ,
                {
                    id: 'q18',
                    
                    number: '9',
                    text: `A line intersects the x-axis and the y-axis respectively at (-3, 0) and (0, 4). Find the equation of the line.`,
                    answer: `The line passes through points (-3, 0) and (0, 4).  Using the two-point form of the equation of a line,  (y - y₁) = [(y₂ - y₁)/(x₂ - x₁)](x - x₁), we have: (y - 0) = [(4 - 0)/(0 - (-3))](x - (-3)). This simplifies to y = (4/3)(x + 3).  Therefore, the equation of the line is 4x - 3y + 12 = 0.`,
                    marks: '2',
                    type: 'short'
                }
            
            ]
        ,
            'section—c': [
                
                {
                    id: 'q19',
                    
                    number: '10',
                    text: `If A = {a, c, d}, B = {b, c, e}, C = {a, e, f}, then prove that A × (B - C) = A × B - A × C.`,
                    answer: `To prove A × (B - C) = A × B - A × C, we need to show that both sides represent the same set of ordered pairs.  First, let's find B - C: B - C = {b, c, e} - {a, e, f} = {b, c}.  Then, A × (B - C) = {a, c, d} × {b, c} = {(a, b), (a, c), (c, b), (c, c), (d, b), (d, c)}.

Next, let's find A × B and A × C: A × B = {a, c, d} × {b, c, e} = {(a, b), (a, c), (a, e), (c, b), (c, c), (c, e), (d, b), (d, c), (d, e)} and A × C = {a, c, d} × {a, e, f} = {(a, a), (a, e), (a, f), (c, a), (c, e), (c, f), (d, a), (d, e), (d, f)}.

Now, let's find A × B - A × C. This involves removing elements of A × C from A × B.  The elements present in both are {(a, e), (c, e), (d, e)}. Removing these from A × B gives {(a, b), (a, c), (c, b), (c, c), (d, b), (d, c)}.

Since A × (B - C) = {(a, b), (a, c), (c, b), (c, c), (d, b), (d, c)} and A × B - A × C = {(a, b), (a, c), (c, b), (c, c), (d, b), (d, c)}, we have shown that A × (B - C) = A × B - A × C.  This demonstrates the distributive property of the Cartesian product over set difference.`,
                    marks: '3',
                    type: 'long'
                }
            ,
                {
                    id: 'q20',
                    
                    number: '11',
                    text: `In a survey of 550 students in a school, it was found that 175 students drink milk, 300 students drink tea and 110 students drink both milk and tea. Find the number of students who drink neither milk nor tea.`,
                    answer: `Let M be the set of students who drink milk and T be the set of students who drink tea.  We are given that |M| = 175, |T| = 300, and |M ∩ T| = 110.  The number of students who drink either milk or tea or both is given by the principle of inclusion-exclusion: |M ∪ T| = |M| + |T| - |M ∩ T| = 175 + 300 - 110 = 365.  Since there are 550 students in total, the number of students who drink neither milk nor tea is 550 - 365 = 185.`,
                    marks: '3',
                    type: 'long'
                }
            ,
                {
                    id: 'q21',
                    
                    number: '12',
                    text: `If A = {1, 2, 3, 4, 6} and R is a relation on A, defined as R = {(x, y): y is exactly divisible by x, where x, y ∈ A}, then how many elements are there in R? List them.`,
                    answer: `The relation R is defined as {(x, y): y is exactly divisible by x, where x, y ∈ A}.  We need to find pairs (x, y) from A such that y is divisible by x.  Let's check each element of A:

If x = 1, y can be 1, 2, 3, 4, 6.  This gives (1,1), (1,2), (1,3), (1,4), (1,6).
If x = 2, y can be 2, 4, 6. This gives (2,2), (2,4), (2,6).
If x = 3, y can be 3, 6. This gives (3,3), (3,6).
If x = 4, y can be 4. This gives (4,4).
If x = 6, y can be 6. This gives (6,6).

Therefore, R = {(1,1), (1,2), (1,3), (1,4), (1,6), (2,2), (2,4), (2,6), (3,3), (3,6), (4,4), (6,6)}.  There are 12 elements in R.`,
                    marks: '3',
                    type: 'long'
                }
            ,
                {
                    id: 'q22',
                    
                    number: '13',
                    text: `If w = a + ib and |w + 6| = |2w + 3|, then show that a² + b² = 9.`,
                    answer: `Given w = a + ib, we have |w + 6| = |2w + 3|.  Substituting w, we get |a + ib + 6| = |2(a + ib) + 3|. This simplifies to |(a+6) + ib| = |(2a+3) + 2ib|. Using the definition of the modulus of a complex number, we have √((a+6)² + b²) = √((2a+3)² + (2b)²). Squaring both sides, we get (a+6)² + b² = (2a+3)² + 4b². Expanding and simplifying, we have a² + 12a + 36 + b² = 4a² + 12a + 9 + 4b². This further simplifies to 3a² + 3b² = 27, which, upon dividing by 3, gives a² + b² = 9.  Therefore, the given condition implies a² + b² = 9.`,
                    marks: '3',
                    type: 'long'
                }
            ,
                {
                    id: 'q23',
                    
                    number: '14',
                    text: `Using the method of induction, show that for all n ∈ N, 1² + 2² + 3² + ... + n² = n(n + 1)(2n + 1)/6.`,
                    answer: `Let P(n) be the statement 1² + 2² + 3² + ... + n² = n(n + 1)(2n + 1)/6.

For n = 1, P(1): 1² = 1(1+1)(2(1)+1)/6 = 1, which is true.  Thus, the base case holds.

Assume P(k) is true for some k ∈ N. That is, 1² + 2² + 3² + ... + k² = k(k + 1)(2k + 1)/6.

Now, we need to show that P(k+1) is true.  P(k+1) states that 1² + 2² + 3² + ... + k² + (k+1)² = (k+1)(k+2)(2k+3)/6.

Starting with the LHS of P(k+1):
1² + 2² + 3² + ... + k² + (k+1)² = [k(k + 1)(2k + 1)/6] + (k+1)²  (Using the inductive hypothesis)

= (k+1)[k(2k+1)/6 + (k+1)]
= (k+1)[2k²+k + 6k+6]/6
= (k+1)(2k²+7k+6)/6
= (k+1)(k+2)(2k+3)/6

This is the RHS of P(k+1).  Therefore, P(k+1) is true whenever P(k) is true.

By the principle of mathematical induction, P(n) is true for all n ∈ N.`,
                    marks: '3',
                    type: 'long'
                }
            ,
                {
                    id: 'q24',
                    
                    number: '15',
                    text: `Show that the square of an odd integer can be written as 8m + 1 where m ∈ Z.`,
                    answer: `Let the odd integer be denoted by 2n+1, where n is an integer.  Squaring this, we get (2n+1)² = 4n² + 4n + 1.  We can rewrite this as 4n(n+1) + 1. Since n(n+1) is the product of two consecutive integers, it is always an even number.  Therefore, n(n+1) can be written as 2m for some integer m. Substituting this, we get 4(2m) + 1 = 8m + 1.  Hence, the square of an odd integer can be expressed in the form 8m + 1, where m is an integer.`,
                    marks: '3',
                    type: 'long'
                }
            ,
                {
                    id: 'q25',
                    
                    number: '16',
                    text: `If α and β are the roots of the equation ax² + bx + c = 0, then find the quadratic equation whose roots are α + 2β and β + 2α.`,
                    answer: `Let α and β be the roots of the quadratic equation ax² + bx + c = 0.  Then, by Vieta's formulas (as per NCERT), the sum of roots is α + β = -b/a and the product of roots is αβ = c/a.

Let the roots of the new quadratic equation be α' = α + 2β and β' = β + 2α.  Then, the sum of the roots of the new equation is:

α' + β' = (α + 2β) + (β + 2α) = 3(α + β) = 3(-b/a) = -3b/a

The product of the roots of the new equation is:

α'β' = (α + 2β)(β + 2α) = αβ + 2α² + 2β² + 4αβ = 5αβ + 2(α² + β²) 
Since (α + β)² = α² + β² + 2αβ, we have α² + β² = (α + β)² - 2αβ. Substituting this, we get:

α'β' = 5αβ + 2((α + β)² - 2αβ) = 5(c/a) + 2((-b/a)² - 2(c/a)) = 5c/a + 2(b²/a² - 2c/a) = (5ac + 2b² - 4ac)/a² = (2b² + ac)/a²

Therefore, the quadratic equation with roots α + 2β and β + 2α is given by:

x² - (sum of roots)x + (product of roots) = 0

x² - (-3b/a)x + (2b² + ac)/a² = 0

a²x² + 3abx + (2b² + ac) = 0`,
                    marks: '3',
                    type: 'long'
                }
            ,
                {
                    id: 'q26',
                    
                    number: '17',
                    text: `Determine how many digits are there in the number 6¹⁸ (given log 2 = 0.30103 and log 3 = 0.47712).`,
                    answer: `Let x = 6¹⁸.  Taking logarithm to base 10 on both sides, we get log x = log(6¹⁸) = 18 log 6.  Since 6 = 2 × 3, we have log 6 = log(2 × 3) = log 2 + log 3 = 0.30103 + 0.47712 = 0.77815. Therefore, log x = 18 × 0.77815 = 14.0067.  The characteristic of log x is 14.  The number of digits in x is given by characteristic + 1.  Hence, the number of digits in 6¹⁸ is 14 + 1 = 15.`,
                    marks: '3',
                    type: 'long'
                }
            ,
                {
                    id: 'q27',
                    
                    number: '18',
                    text: `There are 5 black and 6 red balls in a bag. How many selections can be made taking 2 black and 3 red balls?`,
                    answer: `The number of ways to select 2 black balls from 5 black balls is given by the combination formula: ⁵C₂ = 5!/(2!3!) = 10.  Similarly, the number of ways to select 3 red balls from 6 red balls is ⁶C₃ = 6!/(3!3!) = 20.  To find the total number of selections of 2 black and 3 red balls, we multiply the number of ways to select black balls and the number of ways to select red balls: 10 × 20 = 200. Therefore, there are 200 possible selections.`,
                    marks: '3',
                    type: 'long'
                }
            ,
                {
                    id: 'q28',
                    
                    number: '19',
                    text: `Prove that ⁿCₚ + 2ⁿCₚ₋₂ + ⁿCₚ₋₄ = ⁿCₚ₋₁.`,
                    answer: `We use the binomial theorem, specifically the property of binomial coefficients.  Recall the binomial expansion (1+x)ⁿ = ΣⁿCᵣxʳ, where r ranges from 0 to n.  Consider the expansion of (1+x)ⁿ and (1-x)ⁿ.  Adding these expansions, we get: (1+x)ⁿ + (1-x)ⁿ = 2[ⁿC₀ + ⁿC₂x² + ⁿC₄x⁴ + ...].  Substituting x=1, we obtain: 2ⁿ = 2[ⁿC₀ + ⁿC₂ + ⁿC₄ + ...].  Similarly, subtracting the expansions yields: (1+x)ⁿ - (1-x)ⁿ = 2[ⁿC₁x + ⁿC₃x³ + ⁿC₅x⁵ + ...].  These identities are not directly used to prove the given equation, but they highlight the relationships between binomial coefficients.  The given equation ⁿCₚ + 2ⁿCₚ₋₂ + ⁿCₚ₋₄ = ⁿCₚ₋₁ is not a standard identity directly derived from the binomial theorem in NCERT.  Further information or a different approach is needed to prove this specific equation.`,
                    marks: '3',
                    type: 'long'
                }
            ,
                {
                    id: 'q29',
                    
                    number: '20',
                    text: `Show that sin(θ - 60°) + cos(θ - 30°) = sin θ.`,
                    answer: `Using the trigonometric identities for the difference of angles, we have:

sin(θ - 60°) = sinθcos60° - cosθsin60° = (1/2)sinθ - (√3/2)cosθ

cos(θ - 30°) = cosθcos30° + sinθsin30° = (√3/2)cosθ + (1/2)sinθ

Therefore, sin(θ - 60°) + cos(θ - 30°) = [(1/2)sinθ - (√3/2)cosθ] + [(√3/2)cosθ + (1/2)sinθ] = sinθ.  Hence proved.`,
                    marks: '3',
                    type: 'long'
                }
            ,
                {
                    id: 'q30',
                    
                    number: '21',
                    text: `Solve 2sin²θ + √3cosθ + 1 = 0 (90° < θ < 270°).`,
                    answer: `We are given the equation 2sin²θ + √3cosθ + 1 = 0.  Since sin²θ = 1 - cos²θ, we can rewrite the equation as 2(1 - cos²θ) + √3cosθ + 1 = 0. This simplifies to 2 - 2cos²θ + √3cosθ + 1 = 0, or 2cos²θ - √3cosθ - 3 = 0.  This is a quadratic equation in cosθ.  Let x = cosθ. Then 2x² - √3x - 3 = 0.  Factoring this quadratic equation, we get (2x + √3)(x - √3/2) = 0.  This gives us two possible solutions: x = cosθ = √3/2 or x = cosθ = -√3/2.

Since 90° < θ < 270°, θ lies in the second or third quadrant.  In the second quadrant, cosθ is negative, and in the third quadrant, cosθ is also negative. Therefore, only cosθ = -√3/2 is a valid solution within the given range.  The principal value for which cosθ = -√3/2 is θ = 150°.  Since the cosine function is negative in the third quadrant as well, another solution is θ = 210°.  Therefore, the solutions in the given range are θ = 150° and θ = 210°.`,
                    marks: '3',
                    type: 'long'
                }
            ,
                {
                    id: 'q31',
                    
                    number: '22',
                    text: `Show that cos 18° - sin 18° = √2 sin 27°.`,
                    answer: `We know that cos x - sin x = √2 sin (45° - x).  Substituting x = 18°, we get cos 18° - sin 18° = √2 sin (45° - 18°) = √2 sin 27°.  Hence, the given equation is proved.`,
                    marks: '3',
                    type: 'long'
                }
            ,
                {
                    id: 'q32',
                    
                    number: '23',
                    text: `Show that cos 80° + cos 40° - cos 20° = 0.  The internal and external bisectors of ∠A of ΔABC meet BC and extended BC at D and E respectively. Prove that BD/CD = BE/CE.`,
                    answer: `Using the sum-to-product formula from NCERT trigonometry, we have cos A + cos B = 2 cos((A+B)/2) cos((A-B)/2).  Applying this to cos 80° + cos 40°, we get 2 cos 60° cos 20° = 2 (1/2) cos 20° = cos 20°. Therefore, cos 80° + cos 40° - cos 20° = cos 20° - cos 20° = 0.

In ΔABC, let AD be the internal bisector of ∠A and AE be the external bisector.  By the Angle Bisector Theorem (NCERT), we have BD/CD = AB/AC.  Using the external angle bisector theorem (which can be derived using similar triangles, a concept covered in NCERT), we have BE/CE = AB/AC.  Therefore, BD/CD = BE/CE.`,
                    marks: '3',
                    type: 'long'
                }
            
            ]
        ,
            'section—d': [
                
                {
                    id: 'q33',
                    
                    number: '24',
                    text: `For any two complex numbers z₁ and z₂, prove that |z₁ + z₂|² + |z₁ - z₂|² = 2(|z₁|² + |z₂|²).`,
                    answer: `Let z₁ = x₁ + iy₁ and z₂ = x₂ + iy₂ be two complex numbers, where x₁, y₁, x₂, y₂ are real numbers.  Then, |z₁|² = x₁² + y₁² and |z₂|² = x₂² + y₂².

We have z₁ + z₂ = (x₁ + x₂) + i(y₁ + y₂), and z₁ - z₂ = (x₁ - x₂) + i(y₁ - y₂).

Therefore, |z₁ + z₂|² = (x₁ + x₂)² + (y₁ + y₂)² = x₁² + 2x₁x₂ + x₂² + y₁² + 2y₁y₂ + y₂²
and |z₁ - z₂|² = (x₁ - x₂)² + (y₁ - y₂)² = x₁² - 2x₁x₂ + x₂² + y₁² - 2y₁y₂ + y₂².

Adding these two equations, we get:

|z₁ + z₂|² + |z₁ - z₂|² = 2(x₁² + x₂² + y₁² + y₂²) = 2(|z₁|² + |z₂|²).

Hence, the given equation is proved.  This result demonstrates a relationship between the magnitudes of the sum and difference of two complex numbers and their individual magnitudes.`,
                    marks: '4',
                    type: 'long'
                }
            ,
                {
                    id: 'q34',
                    
                    number: '25',
                    text: `Find the square root of x + i√1 - x².`,
                    answer: `Let the given expression be z = x + i√(1 - x²), where i = √(-1).  We can express z in polar form.  Let z = r(cos θ + i sin θ), where r = |z| = √(x² + (1 - x²)) = 1.  Then, cos θ = x and sin θ = √(1 - x²).  Therefore, θ = cos⁻¹(x).

The square root of z can be found using De Moivre's theorem.  √z = √r (cos(θ/2) + i sin(θ/2)). Since r = 1, √z = cos(θ/2) + i sin(θ/2).

Substituting θ = cos⁻¹(x), we get:

√z = cos(cos⁻¹(x)/2) + i sin(cos⁻¹(x)/2)

This expression can be simplified using trigonometric identities, but a precise simplification without further context or specifying the range of x is not straightforward within the constraints of a concise NCERT-style answer for 4 marks.  The expression above represents the square root in terms of the inverse cosine function.  The specific value will depend on the value of x.`,
                    marks: '4',
                    type: 'long'
                }
            ,
                {
                    id: 'q35',
                    
                    number: '26',
                    text: `Divide the number 18 into two positive integers, so that the sum of their squares is equal to 15 times the larger part. Solve x + y = 3, 2x² - 5xy + 2y² ≤ 0. Find the equation of the line joining the origin and the point of intersection of the lines x + y - 1 = 0 and 4x + 3y - 8 = 0. Find the value of k, if the line (k - 2)x + (k + 3)y - 5 = 0 is perpendicular to 2x - y + 7 = 0.`,
                    answer: `Let the two positive integers be x and y, where x > y.  We are given that x + y = 18 and x² + y² = 15x.  From the first equation, y = 18 - x. Substituting this into the second equation, we get x² + (18 - x)² = 15x.  Expanding and simplifying, we have x² + 324 - 36x + x² = 15x, which simplifies to 2x² - 51x + 324 = 0.  Factoring this quadratic equation, we get (2x - 27)(x - 12) = 0.  Therefore, x = 12 or x = 27/2. Since x must be an integer, x = 12.  Then y = 18 - 12 = 6. Thus, the two integers are 12 and 6.


To solve x + y = 3 and 2x² - 5xy + 2y² ≤ 0, we can factor the inequality as (2x - y)(x - 2y) ≤ 0.  This implies that y/2 ≤ x ≤ 2y.  Substituting x = 3 - y into the inequality, we get (6 - 3y) ≤ (3-y) ≤ (6 - 2y). Solving these inequalities simultaneously with x + y = 3 gives a range of solutions for x and y satisfying both equations.


To find the equation of the line joining the origin (0,0) and the point of intersection of x + y - 1 = 0 and 4x + 3y - 8 = 0, we first find the point of intersection.  Multiplying the first equation by 4, we get 4x + 4y - 4 = 0. Subtracting this from the second equation gives -y - 4 = 0, so y = 4. Substituting this into x + y - 1 = 0, we get x = -3.  The point of intersection is (-3, 4). The equation of the line joining (0,0) and (-3,4) is given by y = (-4/3)x.


For the lines (k - 2)x + (k + 3)y - 5 = 0 and 2x - y + 7 = 0 to be perpendicular, the product of their slopes must be -1. The slope of the second line is 2. The slope of the first line is -(k-2)/(k+3). Therefore, -(k-2)/(k+3) * 2 = -1. Solving for k, we get 2(k - 2) = k + 3, which simplifies to 2k - 4 = k + 3, and thus k = 7.`,
                    marks: '4',
                    type: 'long'
                }
            
            ]
        ,
            'section—e': [
                
                {
                    id: 'q36',
                    
                    number: '27',
                    text: `For any natural number n, show that 2ⁿ + (-1)ⁿ⁺¹ is divisible by 3. Show that no number in the sequence 11, 111, 1111, 11111, ... is a perfect square.`,
                    answer: `Let P(n) be the statement 2ⁿ + (-1)ⁿ⁺¹ is divisible by 3.

For n = 1, 2¹ + (-1)² = 3, which is divisible by 3.  Thus, P(1) is true.

Assume P(k) is true for some natural number k.  This means 2ᵏ + (-1)ᵏ⁺¹ = 3m for some integer m.

Now consider P(k+1): 2ᵏ⁺¹ + (-1)ᵏ⁺² = 2(2ᵏ) + (-1)ᵏ⁺¹(-1) = 2(2ᵏ) - (-1)ᵏ⁺¹.

Since 2ᵏ + (-1)ᵏ⁺¹ = 3m, we have 2ᵏ = 3m - (-1)ᵏ⁺¹.  Substituting this into the expression for P(k+1):

2(3m - (-1)ᵏ⁺¹) - (-1)ᵏ⁺¹ = 6m - 2(-1)ᵏ⁺¹ - (-1)ᵏ⁺¹ = 6m - 3(-1)ᵏ⁺¹ = 3(2m - (-1)ᵏ⁺¹).

Since 2m - (-1)ᵏ⁺¹ is an integer, P(k+1) is divisible by 3.  Therefore, by the principle of mathematical induction, 2ⁿ + (-1)ⁿ⁺¹ is divisible by 3 for all natural numbers n.


Consider the sequence 11, 111, 1111, ...  These numbers can be written as:

11 = 10 + 1
111 = 100 + 10 + 1
1111 = 1000 + 100 + 10 + 1
... and so on.  This is a geometric series.  In general, the nth term is given by  ∑ᵢ₌₀ⁿ⁻¹ 10ⁱ = (10ⁿ - 1)/9.

If (10ⁿ - 1)/9 were a perfect square, then 10ⁿ - 1 would have to be divisible by 81.  However, 10ⁿ - 1 ≡ (-1)ⁿ - 1 (mod 9).  For even n, this is 0 (mod 9), and for odd n, this is -2 (mod 9) or 7 (mod 9).  Therefore, 10ⁿ - 1 is never divisible by 81 for any n.  Hence, no number in the sequence is a perfect square.`,
                    marks: '5',
                    type: 'long'
                }
            ,
                {
                    id: 'q37',
                    
                    number: '28',
                    text: `In a triangle ABC, AC = 4.8 cm and AB = 7.2 cm, the internal bisector of ∠A intersects BC at X. If BX = 1.5 cm, then find BC.`,
                    answer: `By the Angle Bisector Theorem, which is a concept covered in NCERT, we have the ratio of sides AB and AC equal to the ratio of segments BX and CX.  Therefore, AB/AC = BX/CX. Substituting the given values, we get 7.2/4.8 = 1.5/CX. Solving for CX, we find CX = (4.8 * 1.5) / 7.2 = 1 cm.  Therefore, BC = BX + CX = 1.5 cm + 1 cm = 2.5 cm.`,
                    marks: '5',
                    type: 'long'
                }
            
            ]
        
  };

  const filteredQuestions = (section) => {
    if (!searchTerm) return questions[section];

    return questions[section].filter(q => 
      q.text.toLowerCase().includes(searchTerm.toLowerCase()) || 
      (q.answer && q.answer.toLowerCase().includes(searchTerm.toLowerCase()))
    );
  };

  return (
    <div className="app">
      <div className="cont">
        <header>
          <h1>Advance Mathematics PYQ Solutions - 2024</h1>
          <p className="subtitle">Comprehensive NCERT-based solutions with marking scheme</p>
        </header>

        <div className="controls">
          <div className="search-box">
            <input
              type="text"
              placeholder="Search questions..."
              value={searchTerm}
              onChange={e => setSearchTerm(e.target.value)}
            />
            <button className="clear-search" onClick={() => setSearchTerm('')}>
              Clear
            </button>
          </div>
          
          <div className="expand-buttons">
            <button onClick={() => toggleAllQuestions(true)}>Expand All</button>
            <button onClick={() => toggleAllQuestions(false)}>Collapse All</button>
          </div>
        </div>

        <nav className="section-tabs">
          
          <button
            key='SECTION—A'
            className={activeSection === 'section—a' ? 'active' : ''}
            onClick={() => setActiveSection('section—a')}
          >
            SECTION—A
          </button>
          
          <button
            key='SECTION—B'
            className={activeSection === 'section—b' ? 'active' : ''}
            onClick={() => setActiveSection('section—b')}
          >
            SECTION—B
          </button>
          
          <button
            key='SECTION—C'
            className={activeSection === 'section—c' ? 'active' : ''}
            onClick={() => setActiveSection('section—c')}
          >
            SECTION—C
          </button>
          
          <button
            key='SECTION—D'
            className={activeSection === 'section—d' ? 'active' : ''}
            onClick={() => setActiveSection('section—d')}
          >
            SECTION—D
          </button>
          
          <button
            key='SECTION—E'
            className={activeSection === 'section—e' ? 'active' : ''}
            onClick={() => setActiveSection('section—e')}
          >
            SECTION—E
          </button>
          
        </nav>

        <div className="questions-container">
          <section id={activeSection}>
            <h2>{activeSection}</h2>
            
            {filteredQuestions(activeSection).length > 0 ? (
              filteredQuestions(activeSection).map((q) => (
                <div key={q.id} className="question-card">
                  <div className="question-header">
                    {q.passage && (
                      <div className="passage" dangerouslySetInnerHTML={{ __html: q.passage.replace(/\n/g, '<br/>') }} />
                    )}
                    <p dangerouslySetInnerHTML={{ __html: `${q.number}. ${q.text}`.replace(/\n/g, '<br/>') }} />
                    <span className="marks-badge">{q.marks} mark{q.marks !== '1' ? 's' : ''}</span>
                  </div>
                  
                  <div className="question-footer">
                    <button 
                      onClick={() => toggleQuestion(q.id)}
                      className={`toggle-btn ${expandedQuestions[q.id] ? 'expanded' : ''}`}
                    >
                      {expandedQuestions[q.id] ? "Hide Solution" : "Show Solution"}
                    </button>
                  </div>
                  
                  {expandedQuestions[q.id] && (
                    <div className="answer-container">
                      <div className="solution">
                        <h4>NCERT Solution:</h4>
                        <div dangerouslySetInnerHTML={{ __html: q.answer.replace(/\n/g, '<br/>') }} />
                      </div>
                    </div>
                  )}
                </div>
              ))
            ) : (
              <div className="no-results">
                <p>No questions found matching your search. Try different keywords.</p>
              </div>
            )}
          </section>
        </div>
      </div>

      <style jsx>{`
        .app {
          font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
          line-height: 1.6;
          color: #333;
          background-color: #f5f7fa;
          min-height: 100vh;
          padding: 20px 0;
        }

        .cont {
          width: 90%;
          max-width: 1200px;
          margin: 0 auto;
          background: white;
          padding: 30px;
          box-shadow: 0 5px 15px rgba(0, 0, 0, 0.1);
          border-radius: 10px;
        }

        header {
          text-align: center;
          margin-bottom: 30px;
          padding-bottom: 20px;
          border-bottom: 1px solid #eee;
        }

       .cont h1 {
          color: #2c3e50;
          margin-bottom: 5px;
          font-size: 2.2rem;
        }

        .subtitle {
          color: #7f8c8d;
          font-size: 1rem;
          margin-top: 0;
        }

        .controls {
          display: flex;
          justify-content: space-between;
          align-items: center;
          flex-wrap: wrap;
          gap: 15px;
          margin-bottom: 25px;
        }

        .search-box {
          display: flex;
          flex-grow: 1;
          max-width: 500px;
        }

        .search-box input {
          flex-grow: 1;
          padding: 10px 15px;
          border: 1px solid #ddd;
          border-radius: 5px 0 0 5px;
          font-size: 1rem;
          outline: none;
          transition: border 0.3s;
        }

        .search-box input:focus {
          border-color: #3498db;
        }

        .clear-search {
          padding: 10px 15px;
          background: #e74c3c;
          color: white;
          border: none;
          border-radius: 0 5px 5px 0;
          cursor: pointer;
          transition: background 0.3s;
        }

        .clear-search:hover {
          background: #c0392b;
        }

        .expand-buttons {
          display: flex;
          gap: 10px;
        }

        .expand-buttons button {
          padding: 10px 15px;
          background: #3498db;
          color: white;
          border: none;
          border-radius: 5px;
          cursor: pointer;
          font-size: 0.9rem;
          transition: background 0.3s;
        }

        .expand-buttons button:hover {
          background: #2980b9;
        }

        .section-tabs {
          display: flex;
          justify-content: center;
          gap: 10px;
          margin-bottom: 30px;
          flex-wrap: wrap;
        }

        .section-tabs button {
          padding: 12px 25px;
          background: #ecf0f1;
          color: #2c3e50;
          border: none;
          border-radius: 5px;
          cursor: pointer;
          font-weight: 600;
          transition: all 0.3s;
        }

        .section-tabs button:hover {
          background: #bdc3c7;
        }

        .section-tabs button.active {
          background: #3498db;
          color: white;
        }

        .questions-container {
          margin-top: 20px;
        }

     .cont   h2 {
          color: #2c3e50;
          margin-bottom: 20px;
          font-size: 1.5rem;
          text-align: center;
        }

        .question-card {
          background: #fff;
          border-radius: 8px;
          box-shadow: 0 2px 10px rgba(0, 0, 0, 0.05);
          margin-bottom: 20px;
          overflow: hidden;
          border-left: 4px solid #3498db;
          transition: all 0.3s;
        }

        .question-card:hover {
          box-shadow: 0 5px 15px rgba(0, 0, 0, 0.1);
        }

        .question-header {
          padding: 20px;
          background: #f8f9fa;
        }

        .question-footer {
          padding: 10px 20px;
          display: flex;
          justify-content: flex-end;
          background: #f8f9fa;
          border-top: 1px solid #eee;
        }

        .passage {
          width: 100%;
          font-style: italic;
          color: #555;
          margin-bottom: 10px;
          padding: 10px;
          background: #f0f0f0;
          border-radius: 5px;
        }

        .question-header p {
          margin: 0;
          font-weight: 500;
          color: #2c3e50;
        }

        .marks-badge {
          display: inline-block;
          margin-left: 10px;
          background: #3498db;
          color: white;
          padding: 3px 8px;
          border-radius: 10px;
          font-size: 0.8rem;
        }

        .toggle-btn {
          padding: 8px 16px;
          background: #2ecc71;
          color: white;
          border: none;
          border-radius: 5px;
          cursor: pointer;
          font-size: 0.9rem;
          transition: all 0.3s;
          white-space: nowrap;
        }

        .toggle-btn:hover {
          background: #27ae60;
        }

        .toggle-btn.expanded {
          background: #e74c3c;
        }

        .toggle-btn.expanded:hover {
          background: #c0392b;
        }

        .answer-container {
          padding: 20px;
          background: #f9f9f9;
        }

        .solution {
          background: white;
          padding: 20px;
          border-radius: 5px;
          box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
        }

        .solution h4 {
          margin-top: 0;
          color: #3498db;
          border-bottom: 1px solid #eee;
          padding-bottom: 10px;
        }

        .no-results {
          text-align: center;
          padding: 40px;
          color: #7f8c8d;
          font-size: 1.1rem;
        }

        @media (max-width: 768px) {
          .cont {
            width: 95%;
            padding: 15px;
          }
          
          .question-header {
            padding: 15px;
          }
          
          .question-footer {
            padding: 10px 15px;
          }
          
          .marks-badge {
            margin-left: 5px;
          }
          
          .controls {
            flex-direction: column;
            align-items: stretch;
          }
          
          .search-box {
            max-width: 100%;
          }
        }
      `}</style>
    </div>
  );
};

export default ExamSolutions2412AdvM;
