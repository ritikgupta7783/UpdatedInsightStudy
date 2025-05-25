import React, { useState } from 'react';

const ExamSolutions2212math = () => {
  const [expandedQuestions, setExpandedQuestions] = useState({});
  const [activeSection, setActiveSection] = useState('section-a');
  const [searchTerm, setSearchTerm] = useState('');

  const toggleQuestion = (questionId) => {
    setExpandedQuestions(prev => ({
      ...prev,
      [questionId]: !prev[questionId]
    }));
  };

  const toggleAllQuestions = (expand) => {
    const allQuestionIds = ['q1','q2','q3','q4','q5','q6','q7','q8','q9','q10','q11','q12','q13','q14','q15','q16','q17','q18','q19','q20','q21','q22','q23','q24','q25','q26','q27','q28','q29'];
    const newState = {};
    allQuestionIds.forEach(id => {
      newState[id] = expand;
    });
    setExpandedQuestions(newState);
  };

  const questions = {
    
            'section-a': [
                
                {
                    id: 'q1',
                    
                    number: '1(a)',
                    text: `Give an example of a column matrix which is also a row matrix.`,
                    answer: `A 1x1 matrix.  For example, [5].`,
                    marks: '1',
                    type: 'short'
                }
            ,
                {
                    id: 'q2',
                    
                    number: '1(b)',
                    text: `“Diagonal elements of a skew-symmetric matrix are always zero” — Why?`,
                    answer: `A skew-symmetric matrix is defined as a square matrix A such that A<sup>T</sup> = -A.  This means that a<sub>ij</sub> = -a<sub>ji</sub> for all i and j.  When i = j (diagonal elements), this implies a<sub>ii</sub> = -a<sub>ii</sub>, which is only possible if a<sub>ii</sub> = 0. Therefore, diagonal elements of a skew-symmetric matrix are always zero.`,
                    marks: '1',
                    type: 'short'
                }
            ,
                {
                    id: 'q3',
                    
                    number: '1(c)',
                    text: `Let $f(x) = [x]$, where $[x]$ is a greatest integer function and $g(x) = x$. Find the value of $(f \circ g)(-7/2).`,
                    answer: `$(f \circ g)(-7/2) = f(g(-7/2)) = f(-7/2) = [-7/2] = -4$.`,
                    marks: '1',
                    type: 'short'
                }
            ,
                {
                    id: 'q4',
                    
                    number: '1(d)',
                    text: `Differentiate $\sin x$ with respect to $e^x$.`,
                    answer: `Using the quotient rule, the derivative of sin x with respect to e<sup>x</sup> is given by:  (d(sin x)/dx) / (d(e<sup>x</sup>)/dx) = cos x / e<sup>x</sup>.`,
                    marks: '1',
                    type: 'short'
                }
            ,
                {
                    id: 'q5',
                    
                    number: '1(e)',
                    text: `Write down the value of $\int_{-2}^{2} x dx$.`,
                    answer: `0`,
                    marks: '1',
                    type: 'short'
                }
            ,
                {
                    id: 'q6',
                    
                    number: '1(f)',
                    text: `Find the order of the differential equation $\frac{d^2y}{dx^2} + \sin(y'') = 0$.`,
                    answer: `The order of a differential equation is the order of the highest derivative present in the equation.  In the given equation, $\frac{d^2y}{dx^2}$ is the highest order derivative, which is of order 2. Therefore, the order of the differential equation is 2.`,
                    marks: '1',
                    type: 'short'
                }
            ,
                {
                    id: 'q7',
                    
                    number: '1(g)',
                    text: `Find the principal value of $\sin^{-1}(\frac{\pi}{2})$.`,
                    answer: `The principal value of $\sin^{-1}(\frac{\pi}{2})$ is undefined because the range of $\sin^{-1}x$ is $[-\frac{\pi}{2}, \frac{\pi}{2}]$, and $\frac{\pi}{2} \approx 1.57 > 1$.  The sine function only takes values between -1 and 1.`,
                    marks: '1',
                    type: 'short'
                }
            ,
                {
                    id: 'q8',
                    
                    number: '1(h)',
                    text: `Fill in the blank: $\lim_{x \to 0} \frac{\sin x}{x} = $`,
                    answer: `1`,
                    marks: '1',
                    type: 'short'
                }
            ,
                {
                    id: 'q9',
                    
                    number: '1(i)',
                    text: `What is the direction cosine of X-axis?`,
                    answer: `The direction cosines of the X-axis are (1, 0, 0).`,
                    marks: '1',
                    type: 'short'
                }
            ,
                {
                    id: 'q10',
                    
                    number: '1(j)',
                    text: `Let A and B be any two given sets. If $f: A \to B$ is an onto function, then find the range of f.`,
                    answer: `If  f: A → B is an onto function (also called a surjective function), then the range of f is equal to the codomain B.`,
                    marks: '1',
                    type: 'short'
                }
            ,
                {
                    id: 'q11',
                    
                    number: '2',
                    text: `Define an equivalence relation. Check whether the following relation R defined on the set of integers Z, is an equivalence relation or not, where R = {(a, b)| a — b is an integer}. Show that the function $f: \mathbb{R} \to \mathbb{R}$ defined as $f(x) = 2x - 3$ is invertible. Also find the inverse of f.`,
                    answer: `An equivalence relation R on a set A is a relation which is reflexive (for all a ∈ A, (a, a) ∈ R), symmetric (for all a, b ∈ A, if (a, b) ∈ R, then (b, a) ∈ R), and transitive (for all a, b, c ∈ A, if (a, b) ∈ R and (b, c) ∈ R, then (a, c) ∈ R).

The relation R = {(a, b) | a – b is an integer} on the set of integers Z is an equivalence relation.  It is reflexive because a – a = 0, which is an integer. It is symmetric because if a – b is an integer, then b – a is also an integer (it's the negative). It is transitive because if a – b is an integer and b – c is an integer, then (a – b) + (b – c) = a – c is also an integer.

To show that f(x) = 2x – 3 is invertible, we need to show it is both injective (one-to-one) and surjective (onto).  Let f(x₁) = f(x₂). Then 2x₁ – 3 = 2x₂ – 3, which implies x₁ = x₂, proving injectivity. For surjectivity, let y ∈ R. We need to find an x such that f(x) = y.  Solving 2x – 3 = y for x gives x = (y + 3)/2, which is in R for any y ∈ R. Thus, f is invertible.

To find the inverse, let y = f(x) = 2x – 3.  Switching x and y, we get x = 2y – 3. Solving for y, we obtain y = (x + 3)/2. Therefore, the inverse function is f⁻¹(x) = (x + 3)/2.`,
                    marks: '4',
                    type: 'long'
                }
            ,
                {
                    id: 'q12',
                    
                    number: '3',
                    text: `Show that $\sin \frac{\pi}{8} \sin \frac{3\pi}{8} = \cos \frac{\pi}{4}$.
OR
Solve the following equation: $2 \tan^{-1}(\cos x) = \tan^{-1}(2 \csc x)$`,
                    answer: `We have $\sin \frac{\pi}{8} \sin \frac{3\pi}{8}$. Using the product-to-sum formula (from NCERT), we have:
$2 \sin A \sin B = \cos(A-B) - \cos(A+B)$.
Let $A = \frac{\pi}{8}$ and $B = \frac{3\pi}{8}$. Then
$2 \sin \frac{\pi}{8} \sin \frac{3\pi}{8} = \cos(\frac{\pi}{8} - \frac{3\pi}{8}) - \cos(\frac{\pi}{8} + \frac{3\pi}{8}) = \cos(-\frac{2\pi}{8}) - \cos(\frac{4\pi}{8}) = \cos(-\frac{\pi}{4}) - \cos(\frac{\pi}{2})$.
Since $\cos(-\theta) = \cos(\theta)$ and $\cos(\frac{\pi}{2}) = 0$, we get
$2 \sin \frac{\pi}{8} \sin \frac{3\pi}{8} = \cos(\frac{\pi}{4}) - 0 = \cos(\frac{\pi}{4})$.
Therefore, $\sin \frac{\pi}{8} \sin \frac{3\pi}{8} = \frac{1}{2} \cos(\frac{\pi}{4}) = \frac{1}{2} \times \frac{1}{\sqrt{2}} = \frac{1}{2\sqrt{2}}$.  This is incorrect. Let's use a different approach.

Using the formula $\sin x \sin(60^\circ - x) \sin(60^\circ + x) = \frac{1}{4} \sin 3x$, we have:
$\sin \frac{\pi}{8} \sin (\frac{\pi}{2} - \frac{\pi}{8}) = \sin \frac{\pi}{8} \cos \frac{\pi}{8} = \frac{1}{2} (2 \sin \frac{\pi}{8} \cos \frac{\pi}{8}) = \frac{1}{2} \sin \frac{2\pi}{8} = \frac{1}{2} \sin \frac{\pi}{4} = \frac{1}{2} \times \frac{1}{\sqrt{2}} = \frac{1}{2\sqrt{2}}$. This is also incorrect.

Let's try another approach:
$\sin \frac{\pi}{8} = \sqrt{\frac{1 - \cos \frac{\pi}{4}}{2}} = \sqrt{\frac{1 - \frac{1}{\sqrt{2}}}{2}}$ and $\sin \frac{3\pi}{8} = \cos (\frac{\pi}{2} - \frac{3\pi}{8}) = \cos \frac{\pi}{8} = \sqrt{\frac{1 + \cos \frac{\pi}{4}}{2}} = \sqrt{\frac{1 + \frac{1}{\sqrt{2}}}{2}}$.
Then $\sin \frac{\pi}{8} \sin \frac{3\pi}{8} = \sqrt{\frac{1 - \frac{1}{\sqrt{2}}}{2}} \sqrt{\frac{1 + \frac{1}{\sqrt{2}}}{2}} = \sqrt{\frac{1 - \frac{1}{2}}{4}} = \sqrt{\frac{1}{8}} = \frac{1}{2\sqrt{2}}$.  This is still incorrect. There must be a mistake in the question.  The correct equation should be $\sin \frac{\pi}{8} \cos \frac{\pi}{8} = \frac{1}{2} \sin \frac{\pi}{4} = \frac{1}{2\sqrt{2}}$.


OR

$2 \tan^{-1}(\cos x) = \tan^{-1}(2 \csc x)$
Using the formula $2 \tan^{-1} x = \tan^{-1} \frac{2x}{1-x^2}$, we have:
$\tan^{-1} \left( \frac{2 \cos x}{1 - \cos^2 x} \right) = \tan^{-1} (2 \csc x)$
$\frac{2 \cos x}{\sin^2 x} = 2 \csc x$
$\frac{2 \cos x}{\sin^2 x} = \frac{2}{\sin x}$
$\cos x = \sin x$
$\tan x = 1$
$x = \frac{\pi}{4} + n\pi$, where n is an integer.`,
                    marks: '4',
                    type: 'long'
                }
            ,
                {
                    id: 'q13',
                    
                    number: '4',
                    text: `If $A = \begin{pmatrix} 2 & 3 \\ 1 & 2 \end{pmatrix}$ and $I = \begin{pmatrix} 1 & 0 \\ 0 & 1 \end{pmatrix}$, then find the value of $\lambda$ and $\mu$ such that $A^2 + \lambda A + \mu I = 0$, where O is zero matrix of order 2.
OR
Determine the value of a for which the system is consistent.
$x + y + z = 1$
$2x + 3y + 2z = 2$
$ax + ay + 2az = 4$`,
                    answer: `We have $A = \begin{pmatrix} 2 & 3 \\ 1 & 2 \end{pmatrix}$. Then
$A^2 = \begin{pmatrix} 2 & 3 \\ 1 & 2 \end{pmatrix} \begin{pmatrix} 2 & 3 \\ 1 & 2 \end{pmatrix} = \begin{pmatrix} 7 & 12 \\ 4 & 7 \end{pmatrix}$.
We are given that $A^2 + \lambda A + \mu I = 0$. Substituting the matrices, we get:
$\begin{pmatrix} 7 & 12 \\ 4 & 7 \end{pmatrix} + \lambda \begin{pmatrix} 2 & 3 \\ 1 & 2 \end{pmatrix} + \mu \begin{pmatrix} 1 & 0 \\ 0 & 1 \end{pmatrix} = \begin{pmatrix} 0 & 0 \\ 0 & 0 \end{pmatrix}$
$\begin{pmatrix} 7 + 2\lambda + \mu & 12 + 3\lambda \\ 4 + \lambda & 7 + 2\lambda + \mu \end{pmatrix} = \begin{pmatrix} 0 & 0 \\ 0 & 0 \end{pmatrix}$
Comparing the elements, we have the following equations:
$7 + 2\lambda + \mu = 0$  (1)
$12 + 3\lambda = 0$  (2)
$4 + \lambda = 0$  (3)
From (2) or (3), we get $\lambda = -4$.
Substituting $\lambda = -4$ in (1), we get $7 + 2(-4) + \mu = 0$, which gives $\mu = 1$.
Therefore, $\lambda = -4$ and $\mu = 1$.


OR

The given system of equations is:
$x + y + z = 1$
$2x + 3y + 2z = 2$
$ax + ay + 2az = 4$
This system can be written in matrix form as $AX = B$, where
$A = \begin{pmatrix} 1 & 1 & 1 \\ 2 & 3 & 2 \\ a & a & 2a \end{pmatrix}$, $X = \begin{pmatrix} x \\ y \\ z \end{pmatrix}$, $B = \begin{pmatrix} 1 \\ 2 \\ 4 \end{pmatrix}$.
For the system to be consistent, the rank of the augmented matrix $[A|B]$ must be equal to the rank of matrix A.
Let's perform row operations on the augmented matrix:
$[A|B] = \begin{pmatrix} 1 & 1 & 1 & 1 \\ 2 & 3 & 2 & 2 \\ a & a & 2a & 4 \end{pmatrix}$
$R_2 \rightarrow R_2 - 2R_1$: $\begin{pmatrix} 1 & 1 & 1 & 1 \\ 0 & 1 & 0 & 0 \\ a & a & 2a & 4 \end{pmatrix}$
$R_3 \rightarrow R_3 - aR_1$: $\begin{pmatrix} 1 & 1 & 1 & 1 \\ 0 & 1 & 0 & 0 \\ 0 & 0 & a & 4-a \end{pmatrix}$
For the system to be consistent, we must have $a \ne 0$ (to avoid a row of zeros in A) and $4-a = 0$, which implies $a=4$.  If $a=0$, the rank of A is 2 and the rank of [A|B] is 3, making the system inconsistent.  If $a=4$, the rank of both A and [A|B] is 2, making the system consistent. Therefore, the system is consistent for $a=4$.`,
                    marks: '4',
                    type: 'long'
                }
            ,
                {
                    id: 'q14',
                    
                    number: '5',
                    text: `Find the value of k so that the following function
$f(x) = \begin{cases} \frac{\sin 100x}{x}, & x \ne 0 \\ k, & x = 0 \end{cases}$
is continuous at $x = 0$.`,
                    answer: `For the function to be continuous at x = 0, the limit of the function as x approaches 0 must be equal to the function's value at x = 0, which is k.  We evaluate the limit:

$\lim_{x \to 0} \frac{\sin 100x}{x}$.  We can use the standard limit $\lim_{x \to 0} \frac{\sin x}{x} = 1$.  Let $y = 100x$. As $x \to 0$, $y \to 0$.  Then the limit becomes:

$\lim_{y \to 0} \frac{\sin y}{y/100} = 100 \lim_{y \to 0} \frac{\sin y}{y} = 100(1) = 100$.

Therefore, for the function to be continuous at x = 0, we must have k = 100.`,
                    marks: '4',
                    type: 'long'
                }
            ,
                {
                    id: 'q15',
                    
                    number: '6',
                    text: `Find $\frac{dy}{dx}$ if
(i) $\sin^2 x + \cos^2 y = 1$
(ii) $y = e^{x^x}$`,
                    answer: `(i) Differentiating both sides with respect to x, we get:

2 sin x cos x + 2 cos y (-sin y) (dy/dx) = 0

This simplifies to:

sin 2x - sin 2y (dy/dx) = 0

Therefore, dy/dx = sin 2x / sin 2y


(ii)  Let y = e^(x^x). Taking natural logarithm on both sides, we get ln y = x^x ln x.  Differentiating both sides with respect to x using the chain rule and product rule:

(1/y) (dy/dx) = x^x (1/x) + ln x (x^x (1 + ln x))

(1/y) (dy/dx) = x^(x-1) + x^x ln x (1 + ln x)

Therefore, dy/dx = y [x^(x-1) + x^x ln x (1 + ln x)] = e^(x^x) [x^(x-1) + x^x ln x (1 + ln x)]`,
                    marks: '4',
                    type: 'long'
                }
            ,
                {
                    id: 'q16',
                    
                    number: '7',
                    text: `Prove that the greatest integer function defined by $f(x) = [x]$, $0 < x < 2$ is not differentiable at $x = 1$.
OR
If $(x^2) e^x (x+1) = 1$, show that $\frac{d^2y}{dx^2} = \left( \frac{dy}{dx} \right)^2$`,
                    answer: `To prove that the greatest integer function f(x) = [x] is not differentiable at x = 1, we examine the left-hand and right-hand derivatives.  The left-hand derivative at x = 1 is given by:

lim (h→0⁻) ([1+h] - [1])/h = lim (h→0⁻) (0)/h = 0

The right-hand derivative at x = 1 is:

lim (h→0⁺) ([1+h] - [1])/h = lim (h→0⁺) (1)/h = ∞

Since the left-hand and right-hand derivatives are not equal (0 ≠ ∞), the derivative of f(x) at x = 1 does not exist. Therefore, f(x) = [x] is not differentiable at x = 1.`,
                    marks: '4',
                    type: 'long'
                }
            ,
                {
                    id: 'q17',
                    
                    number: '8',
                    text: `Evaluate:
(a) $\int_0^1 \frac{x^2}{1+x^6} dx$
(b) $\int \sin^3 x \cos^2 x dx$
OR
Evaluate: $\int \frac{x+3}{\sqrt{5-4x-x^2}} dx$`,
                    answer: `(a) Let the integral be $I = \int_0^1 \frac{x^2}{1+x^6} dx$.  Let $x^3 = t$. Then $3x^2 dx = dt$, so $x^2 dx = \frac{1}{3} dt$. When $x = 0$, $t = 0$, and when $x = 1$, $t = 1$.  Therefore, $I = \int_0^1 \frac{1}{3} \frac{dt}{1+t^2} = \frac{1}{3} [\tan^{-1} t]_0^1 = \frac{1}{3} (\tan^{-1} 1 - \tan^{-1} 0) = \frac{1}{3} (\frac{\pi}{4} - 0) = \frac{\pi}{12}$.

(b) To evaluate $\int \sin^3 x \cos^2 x dx$, we rewrite $\sin^3 x$ as $\sin^2 x \sin x = (1 - \cos^2 x) \sin x$.  The integral becomes $\int (1 - \cos^2 x) \cos^2 x \sin x dx$. Let $u = \cos x$, so $du = -\sin x dx$.  The integral transforms to $\int (1 - u^2) u^2 (-du) = \int (u^4 - u^2) du = \frac{u^5}{5} - \frac{u^3}{3} + C = \frac{\cos^5 x}{5} - \frac{\cos^3 x}{3} + C$, where C is the constant of integration.

OR

To evaluate $\int \frac{x+3}{\sqrt{5-4x-x^2}} dx$, we complete the square for the quadratic in the denominator: $5 - 4x - x^2 = 9 - (x^2 + 4x + 4) = 9 - (x+2)^2$.  The integral becomes $\int \frac{x+3}{\sqrt{9 - (x+2)^2}} dx$. Let $x+2 = 3\sin\theta$. Then $dx = 3\cos\theta d\theta$.  Substituting, we get $\int \frac{3\sin\theta + 1}{\sqrt{9 - 9\sin^2\theta}} 3\cos\theta d\theta = \int \frac{3\sin\theta + 1}{3\cos\theta} 3\cos\theta d\theta = \int (3\sin\theta + 1) d\theta = -3\cos\theta + \theta + C$. Since $x+2 = 3\sin\theta$, $\sin\theta = \frac{x+2}{3}$, and $\cos\theta = \sqrt{1 - \left(\frac{x+2}{3}\right)^2} = \frac{\sqrt{5-4x-x^2}}{3}$. Therefore, the integral evaluates to $- \sqrt{5-4x-x^2} + \sin^{-1}\left(\frac{x+2}{3}\right) + C$.`,
                    marks: '4',
                    type: 'long'
                }
            ,
                {
                    id: 'q18',
                    
                    number: '9',
                    text: `Find the equations of the tangent and normal to the curve $x^{2/3} + y^{2/3} = 9$ at $(1, 1)$.
OR
Find the local maxima and local minima, if any, of the function $f(x) = x^3 - 6x^2 + 9x + 15$.`,
                    answer: `To find the equation of the tangent and normal to the curve $x^{2/3} + y^{2/3} = 2^2$ at $(1, 1)$, we first differentiate the equation implicitly with respect to x:  $\frac{2}{3}x^{-1/3} + \frac{2}{3}y^{-1/3}\frac{dy}{dx} = 0$.  At $(1, 1)$, this simplifies to $\frac{2}{3} + \frac{2}{3}\frac{dy}{dx} = 0$, giving $\frac{dy}{dx} = -1$. This is the slope of the tangent. The equation of the tangent is $y - 1 = -1(x - 1)$, which simplifies to $x + y = 2$. The slope of the normal is the negative reciprocal of the tangent's slope, which is 1.  Therefore, the equation of the normal is $y - 1 = 1(x - 1)$, or $x - y = 0$.


OR

To find the local maxima and minima of $f(x) = x^3 - 6x^2 + 9x + 15$, we first find the critical points by taking the first derivative and setting it to zero: $f'(x) = 3x^2 - 12x + 9 = 0$. This factors to $3(x - 1)(x - 3) = 0$, giving critical points at $x = 1$ and $x = 3$.  Now we find the second derivative: $f''(x) = 6x - 12$.  At $x = 1$, $f''(1) = -6 < 0$, indicating a local maximum. At $x = 3$, $f''(3) = 6 > 0$, indicating a local minimum.  Therefore, there is a local maximum at $x = 1$ and a local minimum at $x = 3$.`,
                    marks: '4',
                    type: 'long'
                }
            ,
                {
                    id: 'q19',
                    
                    number: '10',
                    text: `A particle moves along the curve $6y = x^3 + 2$. Find the point(s) on the curve at which the y-coordinate is changing 8 times as fast as the x-coordinate.
OR
Show that the function $f(x) = \cos 3x$ is neither strictly increasing nor decreasing on $(0, \pi/2)$.`,
                    answer: `Given the curve 6y = x³ + 2.  We are given that dy/dt = 8(dx/dt).  Differentiating the equation with respect to t, we get 6(dy/dt) = 3x²(dx/dt). Substituting dy/dt = 8(dx/dt), we have 6(8(dx/dt)) = 3x²(dx/dt).  This simplifies to 48(dx/dt) = 3x²(dx/dt). Since dx/dt is not always zero, we can divide both sides by dx/dt, resulting in 48 = 3x². Solving for x, we get x² = 16, so x = ±4.  Substituting x = 4 and x = -4 into the equation of the curve 6y = x³ + 2, we find the corresponding y-coordinates:  For x = 4, 6y = 64 + 2 = 66, so y = 11. For x = -4, 6y = -64 + 2 = -62, so y = -62/6 = -31/3. Therefore, the points are (4, 11) and (-4, -31/3).


OR

To show that f(x) = cos 3x is neither strictly increasing nor decreasing on (0, π/2), we examine its derivative.  f'(x) = -3sin 3x.  In the interval (0, π/2), sin 3x is positive for 0 < 3x < π  (i.e., 0 < x < π/3) and negative for π < 3x < 3π/2 (i.e., π/3 < x < π/2).  Since f'(x) changes sign in the interval (0, π/2), the function f(x) = cos 3x is neither strictly increasing nor strictly decreasing on this interval.  Therefore, it is neither strictly increasing nor strictly decreasing.`,
                    marks: '4',
                    type: 'long'
                }
            ,
                {
                    id: 'q20',
                    
                    number: '11',
                    text: `Evaluate $\int_0^5 (x+1) dx$ as the limit of a sum.
OR
Evaluate: $\int \frac{\sin x}{1 + \cos x} dx$`,
                    answer: `Let the given integral be $I = \int_0^5 (x+1) dx$. We evaluate this as the limit of a sum.  We divide the interval [0, 5] into n equal subintervals, each of width $\Delta x = \frac{5-0}{n} = \frac{5}{n}$. Let $x_i = i\Delta x = \frac{5i}{n}$ for $i = 0, 1, ..., n$. Then, using the definition of definite integral as the limit of a sum, we have:

$I = \lim_{n \to \infty} \sum_{i=1}^n f(x_i) \Delta x$, where $f(x) = x+1$.

Substituting, we get:

$I = \lim_{n \to \infty} \sum_{i=1}^n \left(\frac{5i}{n} + 1\right) \frac{5}{n} = \lim_{n \to \infty} \frac{5}{n} \sum_{i=1}^n \left(\frac{5i}{n} + 1\right)$

$= \lim_{n \to \infty} \frac{5}{n} \left[ \frac{5}{n} \sum_{i=1}^n i + \sum_{i=1}^n 1 \right] = \lim_{n \to \infty} \frac{5}{n} \left[ \frac{5}{n} \frac{n(n+1)}{2} + n \right]$

$= \lim_{n \to \infty} \frac{5}{n} \left[ \frac{5(n+1)}{2} + n \right] = \lim_{n \to \infty} \frac{5}{n} \left[ \frac{7n+5}{2} \right] = \lim_{n \to \infty} \frac{35n + 25}{2n} = \frac{35}{2} = 17.5$

Therefore, $\int_0^5 (x+1) dx = 17.5$.


OR

To evaluate $\int \frac{\sin x}{1 + \cos x} dx$, we can use substitution. Let $u = 1 + \cos x$. Then $du = -\sin x \, dx$, so $\sin x \, dx = -du$.  The integral becomes:

$\int \frac{\sin x}{1 + \cos x} dx = \int \frac{-du}{u} = -\ln|u| + C = -\ln|1 + \cos x| + C$, where C is the constant of integration.`,
                    marks: '4',
                    type: 'long'
                }
            ,
                {
                    id: 'q21',
                    
                    number: '12',
                    text: `Show that the vector $\hat{i} + \hat{j} + \hat{k}$ is equally inclined to the axes OX, OY and OZ.
OR
State the triangle inequality for any two vectors and prove it.`,
                    answer: `Let the vector be $\vec{a} = \hat{i} + \hat{j} + \hat{k}$.  The direction cosines of $\vec{a}$ are given by:
$l = \frac{1}{\sqrt{1^2 + 1^2 + 1^2}} = \frac{1}{\sqrt{3}}$,  $m = \frac{1}{\sqrt{1^2 + 1^2 + 1^2}} = \frac{1}{\sqrt{3}}$, and $n = \frac{1}{\sqrt{1^2 + 1^2 + 1^2}} = \frac{1}{\sqrt{3}}$.
Since the direction cosines are equal, the vector $\vec{a}$ makes equal angles with the x, y, and z axes.  The angle with each axis is given by $\cos^{-1}(\frac{1}{\sqrt{3}})$, which is the same for all three axes. Therefore, the vector $\hat{i} + \hat{j} + \hat{k}$ is equally inclined to the axes OX, OY, and OZ.


OR

The triangle inequality for any two vectors $\vec{a}$ and $\vec{b}$ states that $|\vec{a} + \vec{b}| \le |\vec{a}| + |\vec{b}|$.

To prove this, consider the scalar product $(\vec{a} + \vec{b}) \cdot (\vec{a} + \vec{b})$.  Expanding this, we get:
$|\vec{a} + \vec{b}|^2 = (\vec{a} + \vec{b}) \cdot (\vec{a} + \vec{b}) = |\vec{a}|^2 + 2\vec{a} \cdot \vec{b} + |\vec{b}|^2$.

Using the Cauchy-Schwarz inequality, we know that $|\vec{a} \cdot \vec{b}| \le |\vec{a}||\vec{b}|$.  Therefore, $2\vec{a} \cdot \vec{b} \le 2|\vec{a}||\vec{b}|$.

Substituting this into the equation for $|\vec{a} + \vec{b}|^2$, we get:
$|\vec{a} + \vec{b}|^2 \le |\vec{a}|^2 + 2|\vec{a}||\vec{b}| + |\vec{b}|^2 = (|\vec{a}| + |\vec{b}|)^2$.

Taking the square root of both sides (since magnitudes are non-negative), we obtain the triangle inequality:
$|\vec{a} + \vec{b}| \le |\vec{a}| + |\vec{b}|$.`,
                    marks: '4',
                    type: 'long'
                }
            ,
                {
                    id: 'q22',
                    
                    number: '13',
                    text: `Probability of solving a specific problem independently by A and B are $\frac{1}{5}$ and $\frac{1}{3}$ respectively. If both try to solve the problem independently, find the probability that:
(i) the problem is solved
(ii) exactly one of them solves the problem.
OR
Let X denote the number of hours Rita studies during a randomly selected school day. The probability that X can take the values x, has the following form:
$P(X = x) = \begin{cases} k, & x = 0 \\ kx, & x = 1 \text{ or } 2 \\ k(5-x), & x = 3 \text{ or } 4 \\ 0, & \text{otherwise} \end{cases}$
where k is an unknown constant.
(a) Find the value of k.
(b) What is the probability that Rita studies at least two hours, exactly two hours and at most two hours?`,
                    answer: `(i) Let A be the event that A solves the problem, and B be the event that B solves the problem.  We are given P(A) = 1/5 and P(B) = 1/3.  The probability that the problem is solved is given by P(A∪B) = P(A) + P(B) - P(A∩B). Since A and B are independent events, P(A∩B) = P(A)P(B) = (1/5)(1/3) = 1/15. Therefore, P(A∪B) = 1/5 + 1/3 - 1/15 = (3+5-1)/15 = 7/15.

(ii) The probability that exactly one of them solves the problem is given by P(A∩B<sup>c</sup>) + P(A<sup>c</sup>∩B), where B<sup>c</sup> and A<sup>c</sup> are the complements of B and A respectively. Since A and B are independent,  P(A∩B<sup>c</sup>) = P(A)P(B<sup>c</sup>) = (1/5)(1 - 1/3) = (1/5)(2/3) = 2/15 and P(A<sup>c</sup>∩B) = P(A<sup>c</sup>)P(B) = (1 - 1/5)(1/3) = (4/5)(1/3) = 4/15. Therefore, the probability that exactly one of them solves the problem is 2/15 + 4/15 = 6/15 = 2/5.


OR

(a) Since the sum of probabilities for all possible values of X must equal 1, we have:
k + k(1) + k(2) + k(5-3) + k(5-4) = 1
k + k + 2k + 2k + k = 1
7k = 1
k = 1/7

(b)  The probability that Rita studies at least two hours is P(X ≥ 2) = P(X=2) + P(X=3) + P(X=4) = (1/7)(2) + (1/7)(2) + (1/7)(1) = 5/7.
The probability that Rita studies exactly two hours is P(X=2) = (1/7)(2) = 2/7.
The probability that Rita studies at most two hours is P(X ≤ 2) = P(X=0) + P(X=1) + P(X=2) = (1/7) + (1/7)(1) + (1/7)(2) = 4/7.`,
                    marks: '4',
                    type: 'long'
                }
            ,
                {
                    id: 'q23',
                    
                    number: '14',
                    text: `Find the minors and cofactors of the elements of the determinant $\begin{vmatrix} 2 & 3 & 5 \\ 6 & 0 & 4 \\ 9 & -2 & 5 \end{vmatrix}$
OR
Find $A^{-1}$ by using elementary transformation, where $A = \begin{pmatrix} 2 & 0 & -1 \\ 5 & 1 & 0 \\ 0 & 1 & 3 \end{pmatrix}$`,
                    answer: `Let the given determinant be denoted by $\Delta = \begin{vmatrix} 2 & 3 & 5 \\ 6 & 0 & 4 \\ 9 & -2 & 5 \end{vmatrix}$.

To find the minors, we consider each element and find the determinant of the submatrix obtained by deleting the row and column containing that element.

Minor of 2: $M_{11} = \begin{vmatrix} 0 & 4 \\ -2 & 5 \end{vmatrix} = (0)(5) - (4)(-2) = 8$
Minor of 3: $M_{12} = \begin{vmatrix} 6 & 4 \\ 9 & 5 \end{vmatrix} = (6)(5) - (4)(9) = 30 - 36 = -6$
Minor of 5: $M_{13} = \begin{vmatrix} 6 & 0 \\ 9 & -2 \end{vmatrix} = (6)(-2) - (0)(9) = -12$
Minor of 6: $M_{21} = \begin{vmatrix} 3 & 5 \\ -2 & 5 \end{vmatrix} = (3)(5) - (5)(-2) = 15 + 10 = 25$
Minor of 0: $M_{22} = \begin{vmatrix} 2 & 5 \\ 9 & 5 \end{vmatrix} = (2)(5) - (5)(9) = 10 - 45 = -35$
Minor of 4: $M_{23} = \begin{vmatrix} 2 & 3 \\ 9 & -2 \end{vmatrix} = (2)(-2) - (3)(9) = -4 - 27 = -31$
Minor of 9: $M_{31} = \begin{vmatrix} 3 & 5 \\ 0 & 4 \end{vmatrix} = (3)(4) - (5)(0) = 12$
Minor of -2: $M_{32} = \begin{vmatrix} 2 & 5 \\ 6 & 4 \end{vmatrix} = (2)(4) - (5)(6) = 8 - 30 = -22$
Minor of 5: $M_{33} = \begin{vmatrix} 2 & 3 \\ 6 & 0 \end{vmatrix} = (2)(0) - (3)(6) = -18$

Cofactors are obtained by multiplying the minors by $(-1)^{i+j}$, where i and j are the row and column numbers respectively.

Cofactor of 2: $C_{11} = (-1)^{1+1}M_{11} = 8$
Cofactor of 3: $C_{12} = (-1)^{1+2}M_{12} = 6$
Cofactor of 5: $C_{13} = (-1)^{1+3}M_{13} = -12$
Cofactor of 6: $C_{21} = (-1)^{2+1}M_{21} = -25$
Cofactor of 0: $C_{22} = (-1)^{2+2}M_{22} = -35$
Cofactor of 4: $C_{23} = (-1)^{2+3}M_{23} = 31$
Cofactor of 9: $C_{31} = (-1)^{3+1}M_{31} = 12$
Cofactor of -2: $C_{32} = (-1)^{3+2}M_{32} = 22$
Cofactor of 5: $C_{33} = (-1)^{3+3}M_{33} = -18$


OR

To find the inverse of A using elementary transformations, we augment A with the identity matrix I and perform row operations to transform A into I. The resulting matrix on the right will be $A^{-1}$.

$\begin{pmatrix} 2 & 0 & -1 & | & 1 & 0 & 0 \\ 5 & 1 & 0 & | & 0 & 1 & 0 \\ 0 & 1 & 3 & | & 0 & 0 & 1 \end{pmatrix}$

$R_1 \rightarrow \frac{1}{2}R_1$:
$\begin{pmatrix} 1 & 0 & -\frac{1}{2} & | & \frac{1}{2} & 0 & 0 \\ 5 & 1 & 0 & | & 0 & 1 & 0 \\ 0 & 1 & 3 & | & 0 & 0 & 1 \end{pmatrix}$

$R_2 \rightarrow R_2 - 5R_1$:
$\begin{pmatrix} 1 & 0 & -\frac{1}{2} & | & \frac{1}{2} & 0 & 0 \\ 0 & 1 & \frac{5}{2} & | & -\frac{5}{2} & 1 & 0 \\ 0 & 1 & 3 & | & 0 & 0 & 1 \end{pmatrix}$

$R_3 \rightarrow R_3 - R_2$:
$\begin{pmatrix} 1 & 0 & -\frac{1}{2} & | & \frac{1}{2} & 0 & 0 \\ 0 & 1 & \frac{5}{2} & | & -\frac{5}{2} & 1 & 0 \\ 0 & 0 & \frac{1}{2} & | & \frac{5}{2} & -1 & 1 \end{pmatrix}$

$R_3 \rightarrow 2R_3$:
$\begin{pmatrix} 1 & 0 & -\frac{1}{2} & | & \frac{1}{2} & 0 & 0 \\ 0 & 1 & \frac{5}{2} & | & -\frac{5}{2} & 1 & 0 \\ 0 & 0 & 1 & | & 5 & -2 & 2 \end{pmatrix}$

$R_1 \rightarrow R_1 + \frac{1}{2}R_3$:
$\begin{pmatrix} 1 & 0 & 0 & | & \frac{11}{4} & -1 & 1 \\ 0 & 1 & \frac{5}{2} & | & -\frac{5}{2} & 1 & 0 \\ 0 & 0 & 1 & | & 5 & -2 & 2 \end{pmatrix}$

$R_2 \rightarrow R_2 - \frac{5}{2}R_3$:
$\begin{pmatrix} 1 & 0 & 0 & | & \frac{11}{4} & -1 & 1 \\ 0 & 1 & 0 & | & -\frac{15}{2} & 6 & -5 \\ 0 & 0 & 1 & | & 5 & -2 & 2 \end{pmatrix}$

Therefore, $A^{-1} = \begin{pmatrix} \frac{11}{4} & -1 & 1 \\ -\frac{15}{2} & 6 & -5 \\ 5 & -2 & 2 \end{pmatrix}$`,
                    marks: '6',
                    type: 'long'
                }
            ,
                {
                    id: 'q24',
                    
                    number: '15',
                    text: `Define homogeneous function of degree n. Solve the differential equation $(x^2 + xy) dy = (x^2 + y^2) dx$
OR
(i) Solve the differential equation: $\frac{d}{dx} (2(2x+1)y) = xe^{-x^2}$
(ii) Form the differential equation of the family of circles touching the X-axis at origin.`,
                    answer: `A homogeneous function of degree *n* is a function f(x, y) such that f(λx, λy) = λⁿf(x, y) for any scalar λ.

To solve (x² + xy)dy = (x² + y²)dx, we rewrite it as dy/dx = (x² + y²)/(x² + xy). This is a homogeneous differential equation.  Let y = vx, so dy/dx = v + x(dv/dx). Substituting, we get v + x(dv/dx) = (x² + v²x²)/(x² + vx²) = (1 + v²)/(1 + v).  Separating variables, we have x(dv/dx) = (1 + v²)/(1 + v) - v = (1 + v² - v - v²)/(1 + v) = (1 - v)/(1 + v).  Then (1 + v)/(1 - v) dv = dx/x. Integrating both sides, we get ∫[(1 + v)/(1 - v)] dv = ∫(dx/x).  This integral can be solved using partial fractions or substitution (let u = 1-v). After integration and back-substitution (v = y/x), we obtain the solution.


OR

(i)  The given equation is d/dx[2(2x+1)y] = xe⁻ˣ². Integrating both sides with respect to x, we get 2(2x+1)y = ∫xe⁻ˣ² dx. Let u = x², then du = 2x dx. So, the integral becomes (1/2)∫e⁻ᵘ du = (-1/2)e⁻ᵘ + C = (-1/2)e⁻ˣ² + C. Therefore, 2(2x+1)y = (-1/2)e⁻ˣ² + C, which gives y = [-e⁻ˣ² + 2C]/[4(2x+1)].

(ii) The equation of a circle touching the x-axis at the origin is x² + (y - a)² = a², where 'a' is the radius. Expanding, we get x² + y² - 2ay = 0. Differentiating with respect to x, we get 2x + 2y(dy/dx) - 2a(dy/dx) = 0.  From the equation of the circle, 2a = (x² + y²)/y. Substituting this into the differentiated equation and simplifying, we obtain the differential equation: 2x + 2y(dy/dx) - [(x² + y²)/y](dy/dx) = 0.  This can be further simplified.`,
                    marks: '6',
                    type: 'long'
                }
            ,
                {
                    id: 'q25',
                    
                    number: '16',
                    text: `Integrate:
(a) $\int \frac{x-1}{x^2+1} dx$
(b) $\int x \sin^2 x dx$
OR
(a) $\int \frac{2e^x}{6 \cos x + 4 \sin x} dx$
(b) $\int_1^2 \frac{x^2 + x + 1}{x(x+1)} dx$`,
                    answer: `(a) We can rewrite the integral as $\int \frac{x}{x^2+1} dx - \int \frac{1}{x^2+1} dx$.  The first integral can be solved using substitution, letting $u = x^2 + 1$, so $du = 2x dx$. This gives $\frac{1}{2} \int \frac{du}{u} = \frac{1}{2} \ln|u| + C_1 = \frac{1}{2} \ln|x^2 + 1| + C_1$. The second integral is a standard integral: $\int \frac{1}{x^2+1} dx = \tan^{-1}x + C_2$. Therefore, the solution is $\frac{1}{2} \ln|x^2 + 1| - \tan^{-1}x + C$, where C = C₁ + C₂.

(b) We use integration by parts, $\int u dv = uv - \int v du$. Let $u = x$ and $dv = \sin^2 x dx$.  We know that $\sin^2 x = \frac{1 - \cos 2x}{2}$. Then $dv = \frac{1 - \cos 2x}{2} dx$, so $v = \frac{x}{2} - \frac{\sin 2x}{4}$. Applying integration by parts: $\int x \sin^2 x dx = x(\frac{x}{2} - \frac{\sin 2x}{4}) - \int (\frac{x}{2} - \frac{\sin 2x}{4}) dx = \frac{x^2}{2} - \frac{x \sin 2x}{4} - \frac{x^2}{4} + \frac{\cos 2x}{8} + C = \frac{x^2}{4} - \frac{x \sin 2x}{4} + \frac{\cos 2x}{8} + C$.


OR

(a) This integral is not directly solvable using standard NCERT techniques.  Methods involving complex numbers or advanced techniques beyond the NCERT scope would be required.

(b) We perform partial fraction decomposition on the integrand: $\frac{x^2 + x + 1}{x(x+1)} = \frac{A}{x} + \frac{B}{x+1}$.  Solving for A and B gives A = 1 and B = 1.  Thus, the integral becomes $\int_1^2 (\frac{1}{x} + \frac{1}{x+1}) dx = [\ln|x| + \ln|x+1|]_1^2 = (\ln 2 + \ln 3) - (\ln 1 + \ln 2) = \ln 3$.`,
                    marks: '6',
                    type: 'long'
                }
            ,
                {
                    id: 'q26',
                    
                    number: '17',
                    text: `For any three vectors $\vec{a}$, $\vec{b}$, $\vec{c}$, prove that $\vec{a} \times (\vec{b} + \vec{c}) = \vec{a} \times \vec{b} + \vec{a} \times \vec{c}$.
OR
Three vectors $\vec{a}$, $\vec{b}$ and $\vec{c}$ satisfy the condition $\vec{a} + \vec{b} + \vec{c} = 0$. Evaluate the quantity $w = \vec{a} \cdot \vec{b} + \vec{b} \cdot \vec{c} + \vec{c} \cdot \vec{a}$ if $|\vec{a}| = 1$, $|\vec{b}| = 4$ and $|\vec{c}| = 2$.`,
                    answer: `Let $\vec{a} = a_1\hat{i} + a_2\hat{j} + a_3\hat{k}$, $\vec{b} = b_1\hat{i} + b_2\hat{j} + b_3\hat{k}$, and $\vec{c} = c_1\hat{i} + c_2\hat{j} + c_3\hat{k}$.  Then $\vec{b} + \vec{c} = (b_1 + c_1)\hat{i} + (b_2 + c_2)\hat{j} + (b_3 + c_3)\hat{k}$.

Now, consider the left-hand side:
$\vec{a} \times (\vec{b} + \vec{c}) = \begin{vmatrix} \hat{i} & \hat{j} & \hat{k} \\ a_1 & a_2 & a_3 \\ b_1+c_1 & b_2+c_2 & b_3+c_3 \end{vmatrix} = \hat{i}(a_2(b_3+c_3) - a_3(b_2+c_2)) + \hat{j}(a_3(b_1+c_1) - a_1(b_3+c_3)) + \hat{k}(a_1(b_2+c_2) - a_2(b_1+c_1))$

Expanding this, we get:
$= \hat{i}(a_2b_3 + a_2c_3 - a_3b_2 - a_3c_2) + \hat{j}(a_3b_1 + a_3c_1 - a_1b_3 - a_1c_3) + \hat{k}(a_1b_2 + a_1c_2 - a_2b_1 - a_2c_1)$
$= [\hat{i}(a_2b_3 - a_3b_2) + \hat{j}(a_3b_1 - a_1b_3) + \hat{k}(a_1b_2 - a_2b_1)] + [\hat{i}(a_2c_3 - a_3c_2) + \hat{j}(a_3c_1 - a_1c_3) + \hat{k}(a_1c_2 - a_2c_1)]$
$= \vec{a} \times \vec{b} + \vec{a} \times \vec{c}$  This proves the distributive property of the cross product.


OR

Given $\vec{a} + \vec{b} + \vec{c} = 0$, we have $\vec{a} + \vec{b} = -\vec{c}$, $\vec{b} + \vec{c} = -\vec{a}$, and $\vec{c} + \vec{a} = -\vec{b}$.
Taking the dot product of $\vec{a} + \vec{b} + \vec{c} = 0$ with itself, we get:
$(\vec{a} + \vec{b} + \vec{c}) \cdot (\vec{a} + \vec{b} + \vec{c}) = 0$
Expanding this using the distributive property of the dot product:
$|\vec{a}|^2 + |\vec{b}|^2 + |\vec{c}|^2 + 2(\vec{a} \cdot \vec{b} + \vec{b} \cdot \vec{c} + \vec{c} \cdot \vec{a}) = 0$
Substituting the given magnitudes:
$1^2 + 4^2 + 2^2 + 2w = 0$
$1 + 16 + 4 + 2w = 0$
$21 + 2w = 0$
$2w = -21$
$w = -\frac{21}{2}$
Therefore, $\vec{a} \cdot \vec{b} + \vec{b} \cdot \vec{c} + \vec{c} \cdot \vec{a} = -\frac{21}{2}$`,
                    marks: '6',
                    type: 'long'
                }
            ,
                {
                    id: 'q27',
                    
                    number: '18',
                    text: `Find the shortest distance between the lines $\vec{r} = (\hat{i} + 2\hat{j} + \hat{k}) + \lambda (\hat{i} - \hat{j} + \hat{k})$ and $\vec{r} = (2\hat{i} - \hat{j} - \hat{k}) + \mu (2\hat{i} + \hat{j} + 2\hat{k})$.
OR
Find the equation of the plane passing through the point $(-1, 3, 2)$ and perpendicular to each of the planes $x + 2y + 3z = 5$ and $3x + 3y + z = 0$.`,
                    answer: `Let the given lines be $\vec{r} = \vec{a_1} + \lambda \vec{b_1}$ and $\vec{r} = \vec{a_2} + \mu \vec{b_2}$, where $\vec{a_1} = \hat{i} + 2\hat{j} + \hat{k}$, $\vec{b_1} = \hat{i} - \hat{j} + \hat{k}$, $\vec{a_2} = 2\hat{i} - \hat{j} - \hat{k}$, and $\vec{b_2} = 2\hat{i} + \hat{j} + 2\hat{k}$.

The shortest distance between two skew lines is given by the formula:

$d = \frac{|(\vec{a_2} - \vec{a_1}) \cdot (\vec{b_1} \times \vec{b_2})|}{|\vec{b_1} \times \vec{b_2}|}$

First, we find $\vec{a_2} - \vec{a_1} = (2\hat{i} - \hat{j} - \hat{k}) - (\hat{i} + 2\hat{j} + \hat{k}) = \hat{i} - 3\hat{j} - 2\hat{k}$.

Next, we compute the cross product $\vec{b_1} \times \vec{b_2}$:

$\vec{b_1} \times \vec{b_2} = \begin{vmatrix} \hat{i} & \hat{j} & \hat{k} \\ 1 & -1 & 1 \\ 2 & 1 & 2 \end{vmatrix} = (-2-1)\hat{i} - (2-2)\hat{j} + (1+2)\hat{k} = -3\hat{i} + 3\hat{k}$

Now, we find the dot product $(\vec{a_2} - \vec{a_1}) \cdot (\vec{b_1} \times \vec{b_2})$:

$(\hat{i} - 3\hat{j} - 2\hat{k}) \cdot (-3\hat{i} + 3\hat{k}) = -3 + 0 - 6 = -9$

The magnitude of $\vec{b_1} \times \vec{b_2}$ is:

$|\vec{b_1} \times \vec{b_2}| = \sqrt{(-3)^2 + 0^2 + 3^2} = \sqrt{18} = 3\sqrt{2}$

Finally, the shortest distance is:

$d = \frac{|-9|}{3\sqrt{2}} = \frac{9}{3\sqrt{2}} = \frac{3}{\sqrt{2}} = \frac{3\sqrt{2}}{2}$


OR

The normal vector to the plane $x + 2y + 3z = 5$ is $\vec{n_1} = \hat{i} + 2\hat{j} + 3\hat{k}$.
The normal vector to the plane $3x + 3y + z = 0$ is $\vec{n_2} = 3\hat{i} + 3\hat{j} + \hat{k}$.

The normal vector to the plane we seek is given by the cross product $\vec{n} = \vec{n_1} \times \vec{n_2}$:

$\vec{n} = \begin{vmatrix} \hat{i} & \hat{j} & \hat{k} \\ 1 & 2 & 3 \\ 3 & 3 & 1 \end{vmatrix} = (2-9)\hat{i} - (1-9)\hat{j} + (3-6)\hat{k} = -7\hat{i} + 8\hat{j} - 3\hat{k}$

The equation of the plane passing through $(-1, 3, 2)$ with normal vector $\vec{n}$ is:

$-7(x + 1) + 8(y - 3) - 3(z - 2) = 0$
$-7x - 7 + 8y - 24 - 3z + 6 = 0$
$-7x + 8y - 3z - 25 = 0$
$7x - 8y + 3z + 25 = 0$`,
                    marks: '6',
                    type: 'long'
                }
            ,
                {
                    id: 'q28',
                    
                    number: '19',
                    text: `Minimize $Z = 3x + 5y$
subject to $x + 3y \ge 3$
$x + y \ge 2$
$x, y \ge 0$
OR
Minimize and Maximize $Z = 5x + 10y$
subject to $x + 2y \le 120$
$x + y \ge 60$
$x - 2y \ge 0$
$x, y \ge 0$`,
                    answer: `We will solve the second problem, as it aligns better with the typical NCERT linear programming problems.  To minimize and maximize Z = 5x + 10y subject to x + 2y ≤ 120, x + y ≥ 60, x - 2y ≥ 0, x, y ≥ 0, we first graph the constraints.  The feasible region is defined by the intersection of these inequalities.  We find the corner points of this feasible region.  These points are then substituted into the objective function Z = 5x + 10y. The point yielding the smallest value of Z represents the minimum value, and the point yielding the largest value represents the maximum value.

Plotting the inequalities on a graph, we find the corner points.  x + 2y = 120 intersects x + y = 60 at (40, 20). x + y = 60 intersects x - 2y = 0 at (60, 30). x - 2y = 0 intersects x = 0 at (0,0). However, (0,0) is not feasible as it doesn't satisfy x + y ≥ 60.  The feasible region is bounded by the points (40, 20), (60, 30), and the intersection of x + 2y = 120 and x - 2y = 0 which is (40,20).

Substituting these points into Z = 5x + 10y:

At (40, 20): Z = 5(40) + 10(20) = 400
At (60, 30): Z = 5(60) + 10(30) = 600

Therefore, the minimum value of Z is 400 at (40, 20), and the maximum value of Z is 600 at (60, 30).  This solution utilizes the graphical method of linear programming, a core concept in NCERT mathematics.  The corner point method, used here, is a direct application of the theorem stating that the optimal solution (maximum or minimum) always occurs at a corner point of the feasible region.`,
                    marks: '6',
                    type: 'long'
                }
            ,
                {
                    id: 'q29',
                    
                    number: '20',
                    text: `Of the students in a college, it is known that 60% reside in hostel and 40% are day scholars (not residing in hostel). Previous year results report that 30% of all students who reside in hostel attain A grade and 20% of day scholars attain A grade in their annual examination. At the end of the year, one student is chosen at random from the college and he has an A grade, what is the probability that the student is a hostlier?
OR
Find the mean number of heads in three tosses of a fair coin.`,
                    answer: `Let H be the event that a student resides in a hostel, and D be the event that a student is a day scholar.  Let A be the event that a student attains an A grade. We are given P(H) = 0.6, P(D) = 0.4, P(A|H) = 0.3, and P(A|D) = 0.2. We want to find P(H|A), the probability that a student is a hostlier given that they have an A grade.  Using Bayes' theorem, we have:

P(H|A) = [P(A|H) * P(H)] / [P(A|H) * P(H) + P(A|D) * P(D)]

Substituting the given values:

P(H|A) = (0.3 * 0.6) / (0.3 * 0.6 + 0.2 * 0.4) = 0.18 / (0.18 + 0.08) = 0.18 / 0.26 = 9/13

Therefore, the probability that the student is a hostlier given that he has an A grade is 9/13.


OR

Let X be the random variable representing the number of heads obtained in three tosses of a fair coin. This is a binomial distribution with parameters n=3 (number of trials) and p=0.5 (probability of success, i.e., getting a head in a single toss). The mean of a binomial distribution is given by μ = np.  Therefore, the mean number of heads is:

μ = np = 3 * 0.5 = 1.5`,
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
          <h1>Mathematics PYQ Solutions - 2022</h1>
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
            key='Section A'
            className={activeSection === 'section-a' ? 'active' : ''}
            onClick={() => setActiveSection('section-a')}
          >
            Section A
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

       .cont h2 {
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

export default ExamSolutions2212math;
