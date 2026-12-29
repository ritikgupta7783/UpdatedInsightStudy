import React from 'react';

const LightReflectionRefraction = () => {
  return (
    <div className="cont">
      <h1>Science Class 10 - Chapter 10: Light - Reflection and Refraction</h1>
      <p className="subtitle">Complete NCERT Question-Answers with Explanations</p>

      {/* Section 1: Reflection of Light */}
      <section>
        <h2>1. Reflection of Light</h2>
        
        <div className="question">
          1. Define the principal focus of a concave mirror.
        </div>
        <div className="answer">
          <p>The <strong>principal focus</strong> of a concave mirror is the point on the principal axis where:</p>
          <ul>
            <li>All light rays parallel to the principal axis converge after reflection</li>
            <li>It is a real focus point for concave mirrors</li>
            <li>Denoted by 'F' and located halfway between the pole and center of curvature</li>
          </ul>
        </div>

        <div className="question">
          2. The radius of curvature of a spherical mirror is 20 cm. What is its focal length?
        </div>
        <div className="answer">
          <p>Using the relation between focal length (f) and radius of curvature (R):</p>
          <div className="equation">f = R/2</div>
          <div className="equation">f = 20 cm / 2 = 10 cm</div>
          <p><strong>Answer:</strong> The focal length is 10 cm.</p>
        </div>

        <div className="question">
          3. Name a mirror that can give an erect and enlarged image of an object.
        </div>
        <div className="answer">
          <p><strong>Concave mirror</strong> when the object is placed:</p>
          <ul>
            <li>Between the pole (P) and principal focus (F)</li>
            <li>Results in virtual, erect and magnified image</li>
            <li>Used in makeup mirrors and shaving mirrors</li>
          </ul>
        </div>

        <div className="question">
          4. Why do we prefer a convex mirror as a rear-view mirror in vehicles?
        </div>
        <div className="answer">
          <p>Convex mirrors are preferred because:</p>
          <ul>
            <li>They provide a <strong>wider field of view</strong> (cover more area)</li>
            <li>Always form <strong>diminished, erect and virtual</strong> images</li>
            <li>Enable drivers to see more traffic behind the vehicle</li>
            <li>Better for judging distance of objects</li>
          </ul>
        </div>
      </section>

      {/* Section 2: Mirror Calculations */}
      <section>
        <h2>2. Mirror Calculations</h2>
        
        <div className="question">
          1. Find the focal length of a convex mirror whose radius of curvature is 32 cm.
        </div>
        <div className="answer">
          <p>For convex mirrors:</p>
          <div className="equation">f = R/2</div>
          <p>Given R = 32 cm (positive for convex mirror)</p>
          <div className="equation">f = 32 cm / 2 = 16 cm</div>
          <p><strong>Answer:</strong> The focal length is 16 cm.</p>
        </div>

        <div className="question">
          2. A concave mirror produces three times magnified (enlarged) real image of an object placed at 10 cm in front of it. Where is the image located?
        </div>
        <div className="answer">
          <p>Given:</p>
          <ul>
            <li>Magnification (m) = -3 (real image, so negative)</li>
            <li>Object distance (u) = -10 cm</li>
          </ul>
          <p>Using magnification formula:</p>
          <div className="equation">m = -v/u</div>
          <div className="equation">-3 = -v/(-10) ⇒ v = -30 cm</div>
          <p>Using mirror formula verification:</p>
          <div className="equation">1/f = 1/v + 1/u</div>
          <div className="equation">1/f = 1/(-30) + 1/(-10) = -1/30 - 3/30 = -4/30 ⇒ f = -7.5 cm</div>
          <p><strong>Answer:</strong> The image is located 30 cm in front of the mirror.</p>
        </div>
      </section>

      {/* Section 3: Refraction of Light */}
      <section>
        <h2>3. Refraction of Light</h2>
        
        <div className="question">
          1. A ray of light travelling in air enters obliquely into water. Does the light ray bend towards the normal or away from the normal? Why?
        </div>
        <div className="answer">
          <p>The light ray <strong>bends towards the normal</strong> because:</p>
          <ul>
            <li>Water is optically denser than air (higher refractive index)</li>
            <li>When light travels from rarer to denser medium, it bends towards the normal</li>
            <li>Speed of light decreases in water, causing the bending</li>
          </ul>
        </div>

        <div className="question">
          2. Light enters from air to glass having refractive index 1.50. What is the speed of light in the glass? The speed of light in vacuum is 3 × 10⁸ m/s.
        </div>
        <div className="answer">
          <p>Using the refractive index formula:</p>
          <div className="equation">n = c/v</div>
          <p>Where:
            <br/>n = refractive index = 1.50
            <br/>c = speed in vacuum = 3 × 10⁸ m/s
            <br/>v = speed in medium
          </p>
          <div className="equation">1.50 = (3 × 10⁸)/v ⇒ v = (3 × 10⁸)/1.50 = 2 × 10⁸ m/s</div>
          <p><strong>Answer:</strong> Speed in glass is 2 × 10⁸ m/s.</p>
        </div>

        <div className="question">
          3. Find out, from Table 9.3, the medium having highest optical density. Also find the medium with lowest optical density.
        </div>
        <div className="answer">
          <p>Assuming standard refractive indices:</p>
          <ul>
            <li><strong>Highest optical density:</strong> Diamond (n ≈ 2.42)</li>
            <li><strong>Lowest optical density:</strong> Air (n ≈ 1.0003)</li>
          </ul>
          <p>Optical density is directly related to refractive index - higher n means higher optical density.</p>
        </div>

        <div className="question">
          4. You are given kerosene, turpentine and water. In which of these does the light travel fastest? Use the information given in Table 9.3.
        </div>
        <div className="answer">
          <p>Light travels fastest in the medium with lowest refractive index:</p>
          <ul>
            <li>Water: n ≈ 1.33</li>
            <li>Kerosene: n ≈ 1.44</li>
            <li>Turpentine: n ≈ 1.47</li>
          </ul>
          <p><strong>Answer:</strong> Water (lowest n = 1.33) allows light to travel fastest.</p>
        </div>

        <div className="question">
          5. The refractive index of diamond is 2.42. What is the meaning of this statement?
        </div>
        <div className="answer">
          <p>This means:</p>
          <ul>
            <li>Speed of light in diamond is 2.42 times slower than in vacuum</li>
            <li>Ratio of speed of light in vacuum to speed in diamond is 2.42</li>
            <li>Diamond has very strong light bending ability due to its high optical density</li>
            <li>This property gives diamond its characteristic brilliance</li>
          </ul>
        </div>
      </section>

      {/* Section 4: Lenses and Power */}
      <section>
        <h2>4. Lenses and Power</h2>
        
        <div className="question">
          1. Define 1 dioptre of power of a lens.
        </div>
        <div className="answer">
          <p><strong>1 dioptre (D)</strong> is the power of a lens that has:</p>
          <ul>
            <li>A focal length of 1 meter</li>
            <li>Calculated as P = 1/f (when f is in meters)</li>
            <li>Convex lens: positive power in dioptres</li>
            <li>Concave lens: negative power in dioptres</li>
          </ul>
        </div>

        <div className="question">
          2. A convex lens forms a real and inverted image of a needle at a distance of 50 cm from it. Where is the needle placed in front of the convex lens if the image is equal to the size of the object? Also, find the power of the lens.
        </div>
        <div className="answer">
          <p>Given:</p>
          <ul>
            <li>Image distance (v) = +50 cm (real image)</li>
            <li>Magnification (m) = -1 (same size but inverted)</li>
          </ul>
          <p>Using m = v/u:</p>
          <div className="equation">-1 = 50/u ⇒ u = -50 cm</div>
          <p>Using lens formula:</p>
          <div className="equation">1/f = 1/v - 1/u = 1/50 - 1/(-50) = 2/50 ⇒ f = 25 cm = 0.25 m</div>
          <p>Power calculation:</p>
          <div className="equation">P = 1/f = 1/0.25 = +4 D</div>
          <p><strong>Answers:</strong></p>
          <ul>
            <li>Object is placed at 50 cm from the lens</li>
            <li>Power of lens is +4 D</li>
          </ul>
        </div>

        <div className="question">
          3. Find the power of a concave lens of focal length 2 m.
        </div>
        <div className="answer">
          <p>For concave lens:</p>
          <ul>
            <li>Focal length (f) = -2 m (negative for concave lens)</li>
          </ul>
          <p>Power calculation:</p>
          <div className="equation">P = 1/f = 1/(-2) = -0.5 D</div>
          <p><strong>Answer:</strong> Power is -0.5 dioptres.</p>
        </div>
      </section>

      {/* Section 5: NCERT Exercises */}
      <section>
        <h2>5. NCERT Textbook Exercises</h2>

        {/* MCQ Questions */}
        <div className="question">
          1. Which one of the following materials cannot be used to make a lens?
          <div className="options">
            (a) Water (b) Glass (c) Plastic (d) Clay
          </div>
        </div>
        <div className="answer">
          <div className="final-answer"><strong>Correct Answer:</strong> (d) Clay</div>
          <p><strong>Explanation:</strong> Clay cannot be made transparent or homogeneous enough to form a proper lens. Water (in droplets), glass and plastic are commonly used lens materials.</p>
        </div>

        <div className="question">
          2. The image formed by a concave mirror is observed to be virtual, erect and larger than the object. Where should be the position of the object?
          <div className="options">
            (a) Between the principal focus and the centre of curvature<br />
            (b) At the centre of curvature<br />
            (c) Beyond the centre of curvature<br />
            (d) Between the pole of the mirror and its principal focus.
          </div>
        </div>
        <div className="answer">
          <div className="final-answer"><strong>Correct Answer:</strong> (d) Between the pole of the mirror and its principal focus</div>
          <p><strong>Explanation:</strong> Only when object is placed between pole and focus does a concave mirror produce virtual, erect and magnified image (used in makeup mirrors).</p>
        </div>

        <div className="question">
          3. Where should an object be placed in front of a convex lens to get a real image of the size of the object?
          <div className="options">
            (a) At the principal focus of the lens<br />
            (b) At twice the focal length<br />
            (c) At infinity<br />
            (d) Between the optical centre of the lens and its principal focus.
          </div>
        </div>
        <div className="answer">
          <div className="final-answer"><strong>Correct Answer:</strong> (b) At twice the focal length</div>
          <p><strong>Explanation:</strong> At 2F, a convex lens forms real, inverted image of same size as object (m = -1).</p>
        </div>

        <div className="question">
          4. A spherical mirror and a thin spherical lens have each a focal length of -15 cm. The mirror and the lens are likely to be:
          <div className="options">
            (a) both concave<br />
            (b) both convex<br />
            (c) the mirror is concave and the lens is convex<br />
            (d) the mirror is convex, but the lens is concave
          </div>
        </div>
        <div className="answer">
          <div className="final-answer"><strong>Correct Answer:</strong> (a) both concave</div>
          <p><strong>Explanation:</strong> Negative focal length indicates:
            <br/>• For mirror: Concave (convex has positive f)
            <br/>• For lens: Concave (convex has positive f)
          </p>
        </div>

        <div className="question">
          5. No matter how far you stand from a mirror, your image appears erect. The mirror is likely to be:
          <div className="options">
            (a) only plane<br />
            (b) only concave<br />
            (c) only convex<br />
            (d) either plane or convex
          </div>
        </div>
        <div className="answer">
          <div className="final-answer"><strong>Correct Answer:</strong> (d) either plane or convex</div>
          <p><strong>Explanation:</strong> Both plane and convex mirrors always produce erect images regardless of object distance, while concave mirrors produce erect images only when object is between pole and focus.</p>
        </div>

        <div className="question">
          6. Which of the following lenses would you prefer to use while reading small letters found in a dictionary?
          <div className="options">
            (a) A convex lens of focal length 50 cm<br />
            (b) A concave lens of focal length 50 cm<br />
            (c) A convex lens of focal length 5 cm<br />
            (d) A concave lens of focal length 5 cm
          </div>
        </div>
        <div className="answer">
          <div className="final-answer"><strong>Correct Answer:</strong> (c) A convex lens of focal length 5 cm</div>
          <p><strong>Explanation:</strong> For magnifying small text:
            <br/>• Convex lens is needed (concave would diverge light)
            <br/>• Shorter focal length (5 cm) provides greater magnification than longer (50 cm)
          </p>
        </div>

        {/* Long Answer Questions */}
        <div className="question">
          7. We wish to obtain an erect image of an object, using a concave mirror of focal length 15 cm. What should be the range of distance of the object from the mirror? What is the nature of the image? Is the image larger or smaller than the object? Draw a ray diagram to show the image formation in this case.
        </div>
        <div className="answer">
          <p><strong>Solution:</strong></p>
          <ul>
            <li><strong>Range:</strong> Object must be placed between pole (P) and focus (F), i.e., 0 cm to 15 cm from mirror</li>
            <li><strong>Nature:</strong> Virtual, erect and magnified image</li>
            <li><strong>Size:</strong> Image is larger than the object (magnification {'>'} 1)</li>
          </ul>
          <p><strong>Ray Diagram Description:</strong></p>
          <ol>
            <li>Draw concave mirror with principal axis, mark F (15 cm) and C (30 cm)</li>
            <li>Place object between P and F (e.g., at 10 cm)</li>
            <li>Draw ray parallel to axis → reflects through F</li>
            <li>Draw ray towards F → reflects parallel to axis</li>
            <li>Extend reflected rays behind mirror (dotted lines) where they meet → virtual image</li>
          </ol>
        </div>

        <div className="question">
          8. Name the type of mirror used in the following situations:
          <div className="sub-question">(a) Headlights of a car</div>
          <div className="sub-question">(b) Side/rear-view mirror of a vehicle</div>
          <div className="sub-question">(c) Solar furnace</div>
          Support your answer with reason.
        </div>
        <div className="answer">
          <div className="sub-answer">
            <strong>(a) Headlights:</strong> Concave mirror
            <p><strong>Reason:</strong> Produces powerful parallel beam when bulb is at focus (reflects light forward)</p>
          </div>
          <div className="sub-answer">
            <strong>(b) Side mirror:</strong> Convex mirror
            <p><strong>Reason:</strong> Provides wider field of view (though diminished) for safety</p>
          </div>
          <div className="sub-answer">
            <strong>(c) Solar furnace:</strong> Concave mirror
            <p><strong>Reason:</strong> Concentrates sunlight at focus to produce high temperatures</p>
          </div>
        </div>

        <div className="question">
          9. One-half of a convex lens is covered with a black paper. Will this lens produce a complete image of the object? Verify your answer experimentally. Explain your observations.
        </div>
        <div className="answer">
          <p><strong>Answer:</strong> Yes, it will produce a complete image but with reduced brightness.</p>
          <p><strong>Experimental Verification:</strong></p>
          <ol>
            <li>Take a convex lens and cover half with black paper</li>
            <li>Focus a distant object (like tree) on screen</li>
            <li>Observation: Complete image forms but appears dimmer</li>
          </ol>
          <p><strong>Explanation:</strong> The uncovered part still refracts light from all parts of the object to form complete image. Only light intensity is reduced as half the lens area is blocked.</p>
        </div>

        <div className="question">
          10. An object 5 cm in length is held 25 cm away from a converging lens of focal length 10 cm. Draw the ray diagram and find the position, size and the nature of the image formed.
        </div>
        <div className="answer">
          <p><strong>Given:</strong></p>
          <ul>
            <li>h₀ = 5 cm, u = -25 cm, f = +10 cm</li>
          </ul>
          <p><strong>Calculations:</strong></p>
          <div className="equation">1/v = 1/f + 1/u = 1/10 + 1/(-25) = 0.1 - 0.04 = 0.06 ⇒ v ≈ 16.67 cm</div>
          <div className="equation">m = v/u = 16.67/(-25) ≈ -0.67</div>
          <div className="equation">hᵢ = m × h₀ = -0.67 × 5 ≈ -3.33 cm</div>
          <p><strong>Results:</strong></p>
          <ul>
            <li><strong>Position:</strong> 16.67 cm on other side of lens (positive v)</li>
            <li><strong>Size:</strong> 3.33 cm height (diminished)</li>
            <li><strong>Nature:</strong> Real, inverted (negative m) image</li>
          </ul>
          <p><strong>Ray Diagram:</strong></p>
          <ol>
            <li>Draw convex lens with principal axis, mark F (10 cm) and 2F (20 cm)</li>
            <li>Place object at 25 cm (beyond 2F)</li>
            <li>Draw ray parallel to axis → refracts through F</li>
            <li>Draw ray through optical center → goes straight</li>
            <li>Image forms between F and 2F on other side (real, inverted, diminished)</li>
          </ol>
        </div>

        <div className="question">
          11. A concave lens of focal length 15 cm forms an image 10 cm from the lens. How far is the object placed from the lens? Draw the ray diagram.
        </div>
        <div className="answer">
          <p><strong>Given:</strong></p>
          <ul>
            <li>f = -15 cm (concave lens), v = -10 cm (virtual image on same side)</li>
          </ul>
          <p><strong>Calculation:</strong></p>
          <div className="equation">1/f = 1/v - 1/u</div>
          <div className="equation">1/(-15) = 1/(-10) - 1/u ⇒ -0.0667 = -0.1 - 1/u</div>
          <div className="equation">1/u = -0.1 + 0.0667 = -0.0333 ⇒ u ≈ -30 cm</div>
          <p><strong>Answer:</strong> Object is placed 30 cm from the lens on same side as image.</p>
          <p><strong>Ray Diagram:</strong></p>
          <ol>
            <li>Draw concave lens with principal axis, mark F (15 cm from lens)</li>
            <li>Place object at 30 cm on left side</li>
            <li>Draw ray parallel to axis → diverges as if from F</li>
            <li>Draw ray towards F → emerges parallel</li>
            <li>Extend diverging rays backward (dotted lines) to meet at image (virtual, erect, diminished)</li>
          </ol>
        </div>

        <div className="question">
          12. An object is placed at a distance of 10 cm from a convex mirror of focal length 15 cm. Find the position and nature of the image.
        </div>
        <div className="answer">
          <p><strong>Given:</strong></p>
          <ul>
            <li>u = -10 cm, f = +15 cm (convex mirror)</li>
          </ul>
          <p><strong>Calculation:</strong></p>
          <div className="equation">1/f = 1/v + 1/u</div>
          <div className="equation">1/15 = 1/v + 1/(-10) ⇒ 1/v = 1/15 + 1/10 = (2+3)/30 = 5/30 ⇒ v = +6 cm</div>
          <p><strong>Results:</strong></p>
          <ul>
            <li><strong>Position:</strong> 6 cm behind the mirror (positive v)</li>
            <li><strong>Nature:</strong> Virtual, erect and diminished (always for convex mirror)</li>
          </ul>
        </div>

        <div className="question">
          13. The magnification produced by a plane mirror is +1. What does this mean?
        </div>
        <div className="answer">
          <p>The magnification (m) = +1 indicates:</p>
          <ul>
            <li><strong>Size:</strong> Image size equals object size (1:1 ratio)</li>
            <li><strong>Orientation:</strong> Positive sign means image is erect (not inverted)</li>
            <li><strong>Type:</strong> Virtual image formed behind the mirror</li>
          </ul>
          <p>This is characteristic of plane mirrors which always produce virtual, erect images of same size as object.</p>
        </div>

        <div className="question">
          14. An object 5.0 cm in length is placed at a distance of 20 cm in front of a convex mirror of radius of curvature 30 cm. Find the position of the image, its nature and size.
        </div>
        <div className="answer">
          <p><strong>Given:</strong></p>
          <ul>
            <li>h₀ = 5 cm, u = -20 cm, R = +30 cm (convex mirror)</li>
            <li>f = R/2 = +15 cm</li>
          </ul>
          <p><strong>Calculations:</strong></p>
          <div className="equation">1/f = 1/v + 1/u ⇒ 1/15 = 1/v + 1/(-20)</div>
          <div className="equation">1/v = 1/15 + 1/20 = (4+3)/60 = 7/60 ⇒ v ≈ +8.57 cm</div>
          <div className="equation">m = -v/u = -8.57/(-20) ≈ +0.43</div>
          <div className="equation">hᵢ = m × h₀ = 0.43 × 5 ≈ 2.14 cm</div>
          <p><strong>Results:</strong></p>
          <ul>
            <li><strong>Position:</strong> 8.57 cm behind the mirror</li>
            <li><strong>Nature:</strong> Virtual, erect and diminished</li>
            <li><strong>Size:</strong> 2.14 cm tall</li>
          </ul>
        </div>

        <div className="question">
          15. An object of size 7.0 cm is placed at 27 cm in front of a concave mirror of focal length 18 cm. At what distance from the mirror should a screen be placed, so that a sharp focussed image can be obtained? Find the size and the nature of the image.
        </div>
        <div className="answer">
          <p><strong>Given:</strong></p>
          <ul>
            <li>h₀ = 7 cm, u = -27 cm, f = -18 cm (concave mirror)</li>
          </ul>
          <p><strong>Calculations:</strong></p>
          <div className="equation">1/f = 1/v + 1/u ⇒ 1/(-18) = 1/v + 1/(-27)</div>
          <div className="equation">1/v = -1/18 + 1/27 = (-3+2)/54 = -1/54 ⇒ v = -54 cm</div>
          <div className="equation">m = -v/u = -(-54)/(-27) = -2</div>
          <div className="equation">hᵢ = m × h₀ = -2 × 7 = -14 cm</div>
          <p><strong>Results:</strong></p>
          <ul>
            <li><strong>Screen position:</strong> 54 cm in front of mirror (negative v)</li>
            <li><strong>Size:</strong> 14 cm tall (magnified)</li>
            <li><strong>Nature:</strong> Real, inverted (negative sign) image</li>
          </ul>
        </div>

        <div className="question">
          16. Find the focal length of a lens of power -2.0 D. What type of lens is this?
        </div>
        <div className="answer">
          <p><strong>Given:</strong> Power (P) = -2.0 D</p>
          <p><strong>Calculation:</strong></p>
          <div className="equation">P = 1/f ⇒ f = 1/P = 1/(-2.0) = -0.5 m = -50 cm</div>
          <p><strong>Answer:</strong></p>
          <ul>
            <li>Focal length = -50 cm</li>
            <li>Type: Concave lens (negative power and focal length)</li>
          </ul>
        </div>

        <div className="question">
          17. A doctor has prescribed a corrective lens of power +1.5 D. Find the focal length of the lens. Is the prescribed lens diverging or converging?
        </div>
        <div className="answer">
          <p><strong>Given:</strong> Power (P) = +1.5 D</p>
          <p><strong>Calculation:</strong></p>
          <div className="equation">f = 1/P = 1/1.5 ≈ 0.666 m = +66.6 cm</div>
          <p><strong>Answer:</strong></p>
          <ul>
            <li>Focal length ≈ +66.6 cm</li>
            <li>Type: Convex lens (converging, as power is positive)</li>
            <li>Used to correct hypermetropia (farsightedness)</li>
          </ul>
        </div>
      </section>

      {/* CSS Styles */}
      <style jsx>{`
        :root {
          --primary: #4361ee;
          --secondary: #3f37c9;
          --accent: #4895ef;
          --danger: #f72585;
          --success: #4cc9f0;
          --dark: #1a1a2e;
          --light: #f8f9fa;
          --gray: #6c757d;
        }

        .cont {
          font-family: 'Poppins', sans-serif;
          line-height: 1.7;
          color: var(--dark);
          background-color: #f5f7fa;
          padding: 2rem;
          max-width: 1200px;
          margin: 0 auto;
        }

       .cont h1 {
          color: var(--primary);
          text-align: center;
          font-weight: 700;
          font-size: 2.5rem;
          margin-bottom: 1rem;
          position: relative;
          padding-bottom: 1rem;
        }

       .cont h1::after {
          content: '';
          position: absolute;
          bottom: 0;
          left: 50%;
          transform: translateX(-50%);
          width: 150px;
          height: 4px;
          background: linear-gradient(90deg, var(--primary), var(--accent));
          border-radius: 2px;
        }

        .subtitle {
          text-align: center;
          color: var(--gray);
          margin-bottom: 3rem;
          font-size: 1.1rem;
        }

       .cont h2 {
          color: var(--secondary);
          font-weight: 600;
          font-size: 1.8rem;
          margin: 3rem 0 1.5rem;
          padding-left: 1rem;
          border-left: 5px solid var(--accent);
        }

        .question {
          font-weight: 600;
          color: var(--danger);
          margin-top: 1.8rem;
          font-size: 1.1rem;
          background-color: white;
          padding: 1rem 1.5rem;
          border-radius: 8px;
          box-shadow: 0 2px 10px rgba(0,0,0,0.05);
          display: flex;
          align-items: center;
        }

        .question::before {
          content: 'Q';
          display: inline-block;
          background-color: var(--danger);
          color: white;
          width: 24px;
          height: 24px;
          border-radius: 50%;
          text-align: center;
          line-height: 24px;
          margin-right: 12px;
          font-size: 0.8rem;
          flex-shrink: 0;
        }

        .answer {
          background-color: white;
          padding: 1.5rem;
          border-radius: 8px;
          margin: 0.5rem 0 2rem;
          box-shadow: 0 2px 10px rgba(0,0,0,0.05);
          border-left: 4px solid var(--success);
        }

        .sub-question {
          font-weight: 500;
          margin: 0.5rem 0 0 1rem;
          color: var(--primary);
        }

        .sub-answer {
          margin: 0.5rem 0 1rem 1.5rem;
          padding-left: 0.5rem;
          border-left: 2px solid var(--accent);
        }

        .equation {
          font-family: 'Courier New', monospace;
          background: #f0f4f8;
          padding: 0.5rem;
          border-radius: 4px;
          margin: 0.5rem 0;
          display: inline-block;
          border-left: 3px solid var(--accent);
        }

        .final-answer {
          font-weight: 700;
          color: var(--secondary);
          margin-bottom: 1rem;
        }

        .options {
          margin: 0.5rem 0 0 1.5rem;
          color: var(--dark);
          font-weight: 500;
        }

        @media (max-width: 768px) {
          .cont {
            padding: 1rem;
          }
         .cont h1 {
            font-size: 2rem;
          }
         .cont h2 {
            font-size: 1.5rem;
          }
        }
      `}</style>
    </div>
  );
};

export default LightReflectionRefraction;