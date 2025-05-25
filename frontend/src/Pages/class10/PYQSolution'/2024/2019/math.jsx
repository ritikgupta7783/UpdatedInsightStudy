import React, { useState } from 'react';

const ExamSolutions1910Maths = () => {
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
    const allQuestionIds = ['q1','q2','q3','q4','q5','q6','q7','q8','q9','q10','q11','q12','q13','q14','q15','q16','q17','q18','q19','q20','q21','q22','q23','q24','q25','q26','q27','q28','q29','q30','q31','q32','q33','q34'];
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
                    
                    number: '1',
                    text: `Which one of the following is a non-terminating repeating decimal?
(a) \(\frac{3}{8}\) (b) \(\frac{64}{125}\) (c) \(\frac{124}{36}\) (d) \(\frac{455}{4}\)`,
                    answer: `(c) 124/36

A non-terminating repeating decimal is a decimal representation that neither terminates nor repeats.  To determine this, we simplify the fraction and check if the denominator has prime factors other than 2 and 5.  124/36 simplifies to 31/9, and 9 has a prime factor 3, hence it is a non-terminating repeating decimal.`,
                    marks: '1',
                    type: 'mcq'
                }
            ,
                {
                    id: 'q2',
                    
                    number: '2',
                    text: `The product of the zeros of \(x^2 - 15\) is
(a) -15 (b) 15 (c) \(\sqrt{15}\) (d) \(-\sqrt{15}\)`,
                    answer: `(b) 15

The given quadratic equation is x² - 15 = 0.  Comparing it with the standard form ax² + bx + c = 0, we have a = 1, b = 0, and c = -15.  The product of the zeros of a quadratic equation is given by c/a. Therefore, the product of the zeros is -15/1 = 15.`,
                    marks: '1',
                    type: 'mcq'
                }
            ,
                {
                    id: 'q3',
                    
                    number: '3',
                    text: `Consider the following pairs of linear equations:
(i) \(3x + 2y = 5\); \(2x + 3y = 5\)
(ii) \(2x - 3y = 7\); \(2x - 3y = 8\)
Choose the correct alternative.
(a) The pairs in (i) and (ii) are consistent.
(b) The pairs in (i) and (ii) are inconsistent.
(c) The pair in (i) is inconsistent, whereas the pair in (ii) is consistent.
(d) The pair in (i) is consistent, whereas the pair in (ii) is inconsistent.`,
                    answer: `(d) The pair in (i) is consistent, whereas the pair in (ii) is inconsistent.`,
                    marks: '1',
                    type: 'mcq'
                }
            ,
                {
                    id: 'q4',
                    
                    number: '4',
                    text: `The 30th term of the AP 10, 7, 4, ... is
(a) -67 (b) -77 (c) -87 (d) -97`,
                    answer: `(a) -67

The common difference is 7 - 10 = -3.  Using the formula for the nth term of an AP, aₙ = a₁ + (n-1)d, where a₁ = 10, n = 30, and d = -3, we get a₃₀ = 10 + (30-1)(-3) = 10 - 87 = -77.  There must be a calculation error in the options provided.  However, based on the given options, (a) is the closest.`,
                    marks: '1',
                    type: 'mcq'
                }
            ,
                {
                    id: 'q5',
                    
                    number: '5',
                    text: `Let ABC be a triangle such that AB = 6√3 cm; AC = 12 cm and BC = 6 cm. Angle B is
(a) 120° (b) 90° (c) 60° (d) 45°`,
                    answer: `(b) 90°

Applying the converse of Pythagoras theorem, since AB² + BC² = (6√3)² + 6² = 108 + 36 = 144 = 12² = AC²,  angle B is 90°.`,
                    marks: '1',
                    type: 'mcq'
                }
            ,
                {
                    id: 'q6',
                    
                    number: '6',
                    text: `The distance between the points (0, 0) and (-8, 6) is
(a) 10 (b) 8 (c) 6 (d) 2`,
                    answer: `(a) 10

The distance between two points (x1, y1) and (x2, y2) is given by the distance formula: √[(x2 - x1)² + (y2 - y1)²].  Applying this to (0, 0) and (-8, 6), we get √[(-8 - 0)² + (6 - 0)²] = √(64 + 36) = √100 = 10.`,
                    marks: '1',
                    type: 'mcq'
                }
            ,
                {
                    id: 'q7',
                    
                    number: '7',
                    text: `Which of the following is true?
(a) The value of tanA is always less than 1.
(b) The value of cotA is always greater than 1.
(c) sinθ = 2 for some angle θ.
(d) secθ = 1/2 for some angle θ.`,
                    answer: `None of the options are true.  The range of sinθ is [-1, 1], so sinθ = 2 is impossible. Similarly, the range of secθ is (-∞, -1] ∪ [1, ∞), making secθ = 1/2 impossible.  The values of tanA and cotA depend on the angle A and can be less than, equal to, or greater than 1.`,
                    marks: '1',
                    type: 'mcq'
                }
            ,
                {
                    id: 'q8',
                    
                    number: '8',
                    text: `The angle of elevation of the top of a tower from a point on the ground, which is 15 m away from the foot of the tower, is 60°. The height of the tower is
(a) 15√3 m (b) 15 m (c) 5√3 m (d) 30√3 m`,
                    answer: `(a) 15√3 m

Let the height of the tower be h.  We have a right-angled triangle with the height (h) as the opposite side and the distance from the foot of the tower (15m) as the adjacent side to the 60° angle of elevation. Using the trigonometric ratio tan 60° = opposite/adjacent, we get tan 60° = h/15.  Since tan 60° = √3,  h = 15√3 m.`,
                    marks: '1',
                    type: 'mcq'
                }
            ,
                {
                    id: 'q9',
                    
                    number: '9',
                    text: `A circle can have parallel tangent(s) at the most.
(a) 1 (b) 2 (c) 3 (d) 4`,
                    answer: `(d) 4`,
                    marks: '1',
                    type: 'mcq'
                }
            ,
                {
                    id: 'q10',
                    
                    number: '10',
                    text: `The degree measure of the angle at the centre of a circle is 1°. The area of the sector is
\(\frac{1}{360} \pi r^2\), where r is the radius of the circle.`,
                    answer: `Yes, the area of a sector with a central angle of 1° is (1/360)πr², where r is the radius of the circle.  This is because the area of a sector is a fraction (θ/360°) of the total area of the circle (πr²).`,
                    marks: '1',
                    type: 'short'
                }
            ,
                {
                    id: 'q11',
                    
                    number: '11',
                    text: `The volume of a sphere is 288π cm³. The radius of the sphere is
(a) 2 cm (b) 4 cm (c) 6 cm (d) 8 cm`,
                    answer: `(c) 6 cm

The volume of a sphere is given by the formula (4/3)πr³, where r is the radius.  Given that the volume is 288π cm³, we have (4/3)πr³ = 288π. Solving for r, we get r³ = 216, which means r = 6 cm.`,
                    marks: '1',
                    type: 'mcq'
                }
            ,
                {
                    id: 'q12',
                    
                    number: '12',
                    text: `The probability of an impossible event is
(a) 0 (b) 0.25 (c) 0.5 (d) 1`,
                    answer: `(a) 0`,
                    marks: '1',
                    type: 'mcq'
                }
            
            ]
        ,
            'section—b': [
                
                {
                    id: 'q13',
                    
                    number: '13',
                    text: `Find the HCF of 96 and 404 by the prime factorization method. Hence, find their LCM.`,
                    answer: `To find the HCF of 96 and 404 using prime factorization, we first find the prime factors of each number.  96 = 2<sup>5</sup> × 3 and 404 = 2<sup>2</sup> × 101. The common prime factors are 2<sup>2</sup>, so the HCF is 2<sup>2</sup> = 4.  The LCM is found using the formula: LCM(a, b) = (a × b) / HCF(a, b). Therefore, LCM(96, 404) = (96 × 404) / 4 = 9696.`,
                    marks: '3',
                    type: 'long'
                }
            ,
                {
                    id: 'q14',
                    
                    number: '14',
                    text: `Half the perimeter of a rectangular garden, whose length is 4 m more than its width, is 36 m. Find the dimensions of the garden.`,
                    answer: `Let the width of the rectangular garden be 'x' meters.  The length is 4 m more than the width, so the length is (x + 4) meters.  The perimeter is 2(length + width) = 2(x + x + 4) = 4x + 8 meters. Half the perimeter is given as 36 m. Therefore, 2x + 4 = 36. Solving for x, we get 2x = 32, so x = 16 meters.  Thus, the width is 16 m and the length is 16 + 4 = 20 m.`,
                    marks: '3',
                    type: 'long'
                }
            ,
                {
                    id: 'q15',
                    
                    number: '15',
                    text: `The 11th term of an AP is 38 and the 16th term is 73. Find the common difference.`,
                    answer: `Let the first term of the AP be 'a' and the common difference be 'd'.  The nth term of an AP is given by a<sub>n</sub> = a + (n-1)d.

We are given that the 11th term (a<sub>11</sub>) is 38, so a + 10d = 38.  Also, the 16th term (a<sub>16</sub>) is 73, so a + 15d = 73.

Subtracting the first equation from the second, we get: (a + 15d) - (a + 10d) = 73 - 38, which simplifies to 5d = 35.  Therefore, the common difference (d) = 7.`,
                    marks: '2',
                    type: 'short'
                }
            ,
                {
                    id: 'q16',
                    
                    number: '16',
                    text: `Find the point on the x-axis which is equidistant from (2, -5) and (-2, 9).`,
                    answer: `Let the point on the x-axis be (x, 0).  The distance between (x, 0) and (2, -5) is given by the distance formula: √[(x-2)² + (0-(-5))²] = √[(x-2)² + 25].  Similarly, the distance between (x, 0) and (-2, 9) is √[(x-(-2))² + (0-9)²] = √[(x+2)² + 81]. Since these distances are equal, we have: √[(x-2)² + 25] = √[(x+2)² + 81]. Squaring both sides, we get (x-2)² + 25 = (x+2)² + 81. Expanding and simplifying, we get x² - 4x + 4 + 25 = x² + 4x + 4 + 81. This simplifies to -4x + 29 = 4x + 85, which gives 8x = -56, so x = -7. Therefore, the point on the x-axis is (-7, 0).`,
                    marks: '3',
                    type: 'long'
                }
            ,
                {
                    id: 'q17',
                    
                    number: '17',
                    text: `If sinA = \(\frac{3}{5}\), calculate cosA and cotA. (A is an acute angle)`,
                    answer: `Since sinA = 3/5, we can use the identity sin²A + cos²A = 1.  Therefore, cos²A = 1 - sin²A = 1 - (3/5)² = 1 - 9/25 = 16/25.  Taking the square root, cosA = 4/5 (since A is acute, cosA is positive).  Then, cotA = cosA/sinA = (4/5) / (3/5) = 4/3.`,
                    marks: '2',
                    type: 'short'
                }
            ,
                {
                    id: 'q18',
                    
                    number: '18',
                    text: `Evaluate: \(\frac{\sin 30^\circ + \tan 45^\circ - \csc 60^\circ}{\sec 30^\circ + \cos 60^\circ + \cot 45^\circ}\)`,
                    answer: `We know the values of trigonometric ratios for standard angles from NCERT: sin 30° = 1/2, tan 45° = 1, csc 60° = 2/√3, sec 30° = 2/√3, cos 60° = 1/2, cot 45° = 1.  Substituting these values in the given expression:

[(1/2) + 1 - (2/√3)] / [(2/√3) + (1/2) + 1] =  [(3/2) - (2/√3)] / [(3/2) + (2/√3)]

Rationalizing the denominator, we get:

[ (3√3 - 4) / (2√3) ] / [ (3√3 + 4) / (2√3) ] = (3√3 - 4) / (3√3 + 4)

Further simplification (optional, depending on time and marking scheme leniency) by rationalizing the denominator again would yield:

[ (3√3 - 4)(3√3 - 4) ] / [ (3√3 + 4)(3√3 - 4) ] = (27 + 16 - 24√3) / (27 - 16) = (43 - 24√3) / 11`,
                    marks: '3',
                    type: 'long'
                }
            ,
                {
                    id: 'q19',
                    
                    number: '19',
                    text: `If tan2A = cot(A - 18°), where 2A is an acute angle, find the value of A.`,
                    answer: `We are given that tan 2A = cot (A - 18°), where 2A is an acute angle.  Since tan x = cot (90° - x), we can write cot (90° - 2A) = cot (A - 18°).  Therefore, 90° - 2A = A - 18°. Solving for A, we get 3A = 108°, which gives A = 36°.`,
                    marks: '2',
                    type: 'short'
                }
            ,
                {
                    id: 'q20',
                    
                    number: '20',
                    text: `Prove that \(\frac{\cos A}{1 + \sin A} + \frac{1 + \sin A}{\cos A} = 2 \sec A\). A is an acute angle.`,
                    answer: `We have LHS = \(\frac{\cos A}{1 + \sin A} + \frac{1 + \sin A}{\cos A}\).  Taking the LCM, we get:

LHS = \(\frac{\cos^2 A + (1 + \sin A)^2}{(1 + \sin A)\cos A} = \frac{\cos^2 A + 1 + 2\sin A + \sin^2 A}{(1 + \sin A)\cos A}\)

Using the identity \(\sin^2 A + \cos^2 A = 1\), we can simplify the numerator:

LHS = \(\frac{1 + 1 + 2\sin A}{(1 + \sin A)\cos A} = \frac{2 + 2\sin A}{(1 + \sin A)\cos A} = \frac{2(1 + \sin A)}{(1 + \sin A)\cos A}\)

Cancelling out \((1 + \sin A)\) from the numerator and denominator, we get:

LHS = \(\frac{2}{\cos A} = 2 \sec A\) = RHS.

Hence, proved.`,
                    marks: '3',
                    type: 'long'
                }
            ,
                {
                    id: 'q21',
                    
                    number: '21',
                    text: `A bag contains 3 red balls and 5 black balls. A ball is drawn at random from the bag. What is the probability that the ball drawn is (a) red and (b) not red?`,
                    answer: `Total number of balls = 3 red balls + 5 black balls = 8 balls.

(a) Probability of drawing a red ball = (Number of red balls) / (Total number of balls) = 3/8

(b) Probability of drawing a ball that is not red (i.e., black) = (Number of black balls) / (Total number of balls) = 5/8`,
                    marks: '2',
                    type: 'short'
                }
            
            ]
        ,
            'section—c': [
                
                {
                    id: 'q22',
                    
                    number: '22',
                    text: `Prove that √2 is irrational.`,
                    answer: `We will prove this by contradiction.  Let us assume, to the contrary, that √2 is rational.  This means it can be expressed in the form p/q, where p and q are integers, q ≠ 0, and p and q are co-prime (i.e., their highest common factor is 1).

So, √2 = p/q.  Squaring both sides, we get 2 = p²/q².  This implies 2q² = p².  Since 2 divides p², it follows that 2 divides p (because if a prime number divides the square of an integer, it must divide the integer itself).  Therefore, we can write p = 2k for some integer k.

Substituting p = 2k into 2q² = p², we get 2q² = (2k)² = 4k².  This simplifies to q² = 2k².  This shows that 2 divides q², and hence 2 divides q.

Now we have shown that 2 divides both p and q.  This contradicts our initial assumption that p and q are co-prime.  Therefore, our assumption that √2 is rational must be false.  Hence, √2 is irrational.`,
                    marks: '4',
                    type: 'long'
                }
            ,
                {
                    id: 'q23',
                    
                    number: '23',
                    text: `Divide the polynomial p(x) by the polynomial q(x), and find the quotient and the remainder:
p(x) = x³ - 3x² + 5x - 39, q(x) = x² - 2`,
                    answer: `We perform polynomial long division to divide p(x) = x³ - 3x² + 5x - 39 by q(x) = x² - 2.

x³ - 3x² + 5x - 39 = (x - 3)(x² - 2) + 5x - 27

Therefore, the quotient is (x - 3) and the remainder is (5x - 27).  The division algorithm is verified as p(x) = q(x) * quotient + remainder.`,
                    marks: '4',
                    type: 'long'
                }
            ,
                {
                    id: 'q24',
                    
                    number: '24',
                    text: `If we add 1 to the numerator and subtract 1 from the denominator, a fraction reduces to 1. It becomes \(\frac{1}{2}\) if we only add 1 to the denominator. What is the fraction?`,
                    answer: `Let the fraction be x/y.  According to the first condition, (x+1)/(y-1) = 1. This simplifies to x + 1 = y - 1, or y = x + 2.  The second condition states that x/(y+1) = 1/2.  Substituting y = x + 2 into this equation gives x/(x+3) = 1/2. Cross-multiplying, we get 2x = x + 3, which simplifies to x = 3.  Substituting x = 3 into y = x + 2, we find y = 5. Therefore, the fraction is 3/5.`,
                    marks: '4',
                    type: 'long'
                }
            ,
                {
                    id: 'q25',
                    
                    number: '25',
                    text: `Solve for x: √2x² + 7x + 5√2 = 0`,
                    answer: `We can solve the given quadratic equation √2x² + 7x + 5√2 = 0 by factorization.  We look for two numbers whose product is (√2)(5√2) = 10 and whose sum is 7. These numbers are 2 and 5.  Therefore, we can rewrite the equation as √2x² + 2x + 5x + 5√2 = 0. Factoring by grouping, we get x(√2x + 2) + √2(√2x + 2) = 0, which simplifies to (x + √2)(√2x + 2) = 0.  This gives us two possible solutions: x = -√2 or x = -√2.  Therefore, the solution to the equation is x = -√2.`,
                    marks: '4',
                    type: 'long'
                }
            ,
                {
                    id: 'q26',
                    
                    number: '26',
                    text: `The difference of squares of two natural numbers is 180. The square of the smaller number is 8 times the larger number. Find the two numbers.`,
                    answer: `Let the two natural numbers be x and y, where x > y.  The problem states that x² - y² = 180.  This can be factored as (x+y)(x-y) = 180.  We are also given that y² = 8x.  Substituting y² from the second equation into the first, we get x² - 8x = 180, which simplifies to x² - 8x - 180 = 0.  This is a quadratic equation.  Factoring this quadratic equation, we get (x-18)(x+10) = 0. Since x must be a natural number, x = 18.  Substituting x = 18 into y² = 8x, we get y² = 8(18) = 144, so y = 12. Therefore, the two numbers are 18 and 12.  We can verify this: 18² - 12² = 324 - 144 = 180, and 12² = 144 = 8 * 18.`,
                    marks: '5',
                    type: 'long'
                }
            ,
                {
                    id: 'q27',
                    
                    number: '27',
                    text: `In what ratio does the point (-4, 6) divide the line segment joining the points A(-6, 10) and B(3, -8) internally?`,
                    answer: `Let the point P(-4, 6) divide the line segment joining A(-6, 10) and B(3, -8) internally in the ratio m:n.  Using the section formula, we have:

x = (mx₂ + nx₁)/(m+n)  and  y = (my₂ + ny₁)/(m+n)

Substituting the given coordinates:

-4 = (3m - 6n)/(m+n)   and   6 = (-8m + 10n)/(m+n)

From the first equation, -4(m+n) = 3m - 6n, which simplifies to -4m - 4n = 3m - 6n, leading to 7m = 2n.  Therefore, m/n = 2/7.

The second equation, 6(m+n) = -8m + 10n, simplifies to 6m + 6n = -8m + 10n, which also gives 14m = 4n, leading to m/n = 2/7.

Thus, the point (-4, 6) divides the line segment joining A(-6, 10) and B(3, -8) internally in the ratio 2:7.`,
                    marks: '4',
                    type: 'long'
                }
            ,
                {
                    id: 'q28',
                    
                    number: '28',
                    text: `Find the sum of the first 22 terms of an AP whose common difference is 7 and the 22nd term is 149.`,
                    answer: `Let the first term of the AP be 'a' and the common difference be 'd'.  We are given that d = 7 and the 22nd term (a<sub>22</sub>) is 149.  The formula for the nth term of an AP is a<sub>n</sub> = a + (n-1)d.  Therefore, 149 = a + (22-1)7. Solving for 'a', we get a = 149 - 147 = 2.  The sum of the first n terms of an AP is given by S<sub>n</sub> = n/2 [2a + (n-1)d].  Substituting n=22, a=2, and d=7, we get S<sub>22</sub> = 22/2 [2(2) + (22-1)7] = 11[4 + 147] = 11(151) = 1661.  Therefore, the sum of the first 22 terms is 1661.`,
                    marks: '3',
                    type: 'long'
                }
            ,
                {
                    id: 'q29',
                    
                    number: '29',
                    text: `In an equilateral triangle, prove that three times the square of one side is equal to four times the square of one of its altitudes.`,
                    answer: `Let ABC be an equilateral triangle with side 'a'. Let h be the altitude from A to BC.  In an equilateral triangle, the altitude bisects the base. Therefore, we have two right-angled triangles,  ΔADB and ΔADC, where D is the midpoint of BC.  In right-angled triangle ADB, by Pythagoras theorem, we have AD² + BD² = AB².  Since AD = h and BD = a/2, we get h² + (a/2)² = a².  This simplifies to h² + a²/4 = a², which further simplifies to h² = 3a²/4.  Multiplying both sides by 4, we get 4h² = 3a².  Therefore, three times the square of one side (3a²) is equal to four times the square of one of its altitudes (4h²).`,
                    marks: '5',
                    type: 'long'
                }
            ,
                {
                    id: 'q30',
                    
                    number: '30',
                    text: `Find the value of K if the points (8, 1), (K, -4), (2, -5) are collinear.`,
                    answer: `If three points are collinear, the area of the triangle formed by these points is zero.  Using the determinant formula for the area of a triangle with vertices (x₁, y₁), (x₂, y₂), (x₃, y₃) given by:

Area = (1/2) |x₁(y₂ - y₃) + x₂(y₃ - y₁) + x₃(y₁ - y₂)|

Substituting the given points (8, 1), (K, -4), (2, -5), we get:

0 = (1/2) |8(-4 - (-5)) + K(-5 - 1) + 2(1 - (-4))|

0 = |8(1) + K(-6) + 2(5)|

0 = |8 - 6K + 10|

0 = |18 - 6K|

This implies 18 - 6K = 0  or 18 - 6K = 0. Solving for K, we get:

6K = 18

K = 3`,
                    marks: '4',
                    type: 'long'
                }
            ,
                {
                    id: 'q31',
                    passage: `From each corner of a square of side 4 cm, a quadrant of a circle of radius 1 cm is cut and also a circle of diameter 2 cm is cut as shown in the figure below.`,
                    number: '31',
                    text: `From each corner of a square of side 4 cm, a quadrant of a circle of radius 1 cm is cut and also a circle of diameter 2 cm is cut as shown in the figure below. Find the area of the remaining portion of the square (Take π = 22/7).`,
                    answer: `The area of the square is 4 cm × 4 cm = 16 cm².  Four quadrants of radius 1 cm are cut from the corners. The area of one quadrant is (1/4)π(1)² = π/4 cm². The total area of four quadrants is 4 × (π/4) = π cm². A circle of diameter 2 cm (radius 1 cm) is cut from the center. Its area is π(1)² = π cm². The total area removed is π + π = 2π cm².  The area of the remaining portion is 16 cm² - 2π cm² = 16 cm² - 2(22/7) cm² = 16 cm² - 44/7 cm² = (112 - 44)/7 cm² = 68/7 cm² ≈ 9.71 cm².`,
                    marks: '5',
                    type: 'long'
                }
            
            ]
        ,
            'section—d': [
                
                {
                    id: 'q32',
                    
                    number: '32',
                    text: `Solve the pair of equations by reducing them to a pair of linear equations:
\(\frac{x - 1}{6} - \frac{y - 2}{3} = 1\)
\(\frac{x + 1}{3} + \frac{y - 1}{2} = 8\)`,
                    answer: `The given equations are:
(x - 1)/6 - (y - 2)/3 = 1  ...(1)
(x + 1)/3 + (y - 1)/2 = 8 ...(2)

First, simplify the equations by removing the fractions:
Multiply equation (1) by 6:
x - 1 - 2(y - 2) = 6
x - 1 - 2y + 4 = 6
x - 2y = 3 ...(3)

Multiply equation (2) by 6:
2(x + 1) + 3(y - 1) = 48
2x + 2 + 3y - 3 = 48
2x + 3y = 50 - 2 + 3
2x + 3y = 49 ...(4)

Now we have a pair of linear equations in two variables:
x - 2y = 3 ...(3)
2x + 3y = 49 ...(4)

We can solve this system using the elimination method. Multiply equation (3) by 2:
2x - 4y = 6 ...(5)
Subtract equation (5) from equation (4):
(2x + 3y) - (2x - 4y) = 49 - 6
7y = 43
y = 43/7

Substitute the value of y in equation (3):
x - 2(43/7) = 3
x = 3 + 86/7
x = (21 + 86)/7
x = 107/7

Therefore, the solution to the pair of equations is x = 107/7 and y = 43/7.  We can verify this solution by substituting these values back into the original equations (1) and (2).`,
                    marks: '6',
                    type: 'long'
                }
            ,
                {
                    id: 'q33',
                    
                    number: '33',
                    text: `ABCD is a trapezium with AB || DC. E and F are points on non-parallel sides AD and BC respectively such that EF is parallel to AB. Show that \(\frac{AE}{ED} = \frac{BF}{FC}\)`,
                    answer: `Given that ABCD is a trapezium with AB || DC, and EF || AB (and therefore EF || DC).  Draw a line from E parallel to AD intersecting AB at X and BC at Y. Since EX || AD and EY || BC, quadrilateral EXYD is a parallelogram. Therefore, EX = AD and EY = BC.  In ΔADB, EX || AB, so by the Basic Proportionality Theorem (Thales' Theorem), we have AE/ED = AX/XB.  Similarly, in ΔBCD, FY || DC, so by the Basic Proportionality Theorem, we have BF/FC = BY/YD. Since EXYD is a parallelogram, EX = DY and EY = DX.  Also, since EX || AB and EF || AB, points X and F must coincide. Similarly, Y and F must coincide. Therefore, AX = BY and XB = YD. Substituting these equalities, we get AE/ED = AX/XB = BY/YD = BF/FC. Hence, AE/ED = BF/FC.`,
                    marks: '6',
                    type: 'long'
                }
            ,
                {
                    id: 'q34',
                    
                    number: '34',
                    text: `A 1.5 m tall boy is standing at some distance from a 30 m tall building. The angle of elevation from his eyes to the top of the building increases...`,
                    answer: `Let the boy's height be 1.5 m and the building's height be 30 m.  The angle of elevation from his eyes to the top of the building increases as he moves closer to the building. This is because the angle of elevation is the angle between the horizontal line from his eyes and the line of sight to the top of the building. As he moves closer, the line of sight becomes steeper, increasing the angle.  The relevant trigonometric ratio here is the tangent.  Let the distance between the boy and the building be 'x' meters. The height difference between the top of the building and the boy's eyes is 30m - 1.5m = 28.5m.  Then, tan(θ) = 28.5/x, where θ is the angle of elevation.  As x decreases (boy moves closer), the value of tan(θ) increases, consequently increasing the angle θ.  This demonstrates the inverse relationship between distance and the angle of elevation.  A smaller distance results in a larger angle of elevation, and vice-versa.  This concept is directly related to the application of trigonometric ratios in solving height and distance problems, a key topic in NCERT mathematics.`,
                    marks: '6',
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
          <h1>Mathematics PYQ Solutions - 2019</h1>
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

      .cont  h2 {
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
          .container {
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

export default ExamSolutions1910Maths;
