import React, { useState } from 'react';

const ExamSolutions2212eng = () => {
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
    const allQuestionIds = ['q1','q2','q3','q4','q5','q6','q7','q8','q9','q10','q11','q12','q13','q14','q15','q16','q17','q18','q19','q20','q21','q22','q23','q24','q25'];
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
                    passage: `People travelling long distances frequently have to decide whether they would prefer to go by land, sea or air. Hardly anyone can positively enjoy sitting in a train for more than a few hours. Train compartments soon get cramped and stuffy. It is almost impossible to take your mind off the journey. Reading is only a partial solution, for the monotonous rhythm of the wheels clicking on the rails soon lulls you to sleep. During the day, sleep comes in snatches. At night when you really wish to go to sleep, you rarely manage to do so. If you are lucky enough to get a couchette, you spend half the night staring at the small blue light in the ceiling, or fumbling to find your passport when you cross a frontier. Inevitably you arrive at your destination almost exhausted. Long car journeys are even less pleasant, for it is quite impossible even to read. On motorways you can at least travel fairly safely at high speeds, but more often than not, the greater part of the journey is spent on narrow, bumpy roads which are crowded with traffic. By comparison, trips by sea offer a great variety of civilized comforts. You can stretch your legs on the spacious decks, play games, swim, meet interesting people and enjoy good food – always assuming, of course, that the sea is calm. If it is not, and you are likely to get seasick, no form of transport could be worse. Even if you travel in ideal weather, sea journeys take a long time. Relatively few people are prepared to sacrifice up to a third of their holidays for the pleasure of travelling on a ship.`,
                    number: '1(a)',
                    text: `Write two reasons for the difficulty of reading on a train in long-distance travelling.`,
                    answer: `The monotonous rhythm of the wheels clicking on the rails lulls one to sleep, hindering continuous reading.  Furthermore, cramped and stuffy train compartments make it difficult to comfortably read for extended periods.`,
                    marks: '2',
                    type: 'short'
                }
            ,
                {
                    id: 'q2',
                    passage: `People travelling long distances frequently have to decide whether they would prefer to go by land, sea or air. Hardly anyone can positively enjoy sitting in a train for more than a few hours. Train compartments soon get cramped and stuffy. It is almost impossible to take your mind off the journey. Reading is only a partial solution, for the monotonous rhythm of the wheels clicking on the rails soon lulls you to sleep. During the day, sleep comes in snatches. At night when you really wish to go to sleep, you rarely manage to do so. If you are lucky enough to get a couchette, you spend half the night staring at the small blue light in the ceiling, or fumbling to find your passport when you cross a frontier. Inevitably you arrive at your destination almost exhausted. Long car journeys are even less pleasant, for it is quite impossible even to read. On motorways you can at least travel fairly safely at high speeds, but more often than not, the greater part of the journey is spent on narrow, bumpy roads which are crowded with traffic. By comparison, trips by sea offer a great variety of civilized comforts. You can stretch your legs on the spacious decks, play games, swim, meet interesting people and enjoy good food – always assuming, of course, that the sea is calm. If it is not, and you are likely to get seasick, no form of transport could be worse. Even if you travel in ideal weather, sea journeys take a long time. Relatively few people are prepared to sacrifice up to a third of their holidays for the pleasure of travelling on a ship.`,
                    number: '1(b)',
                    text: `What are the two disadvantages of travelling by sea?`,
                    answer: `Sea journeys are time-consuming, potentially taking up to a third of one's holiday.  Also, seasickness is a significant drawback, making the journey unpleasant if the sea is rough.`,
                    marks: '2',
                    type: 'short'
                }
            ,
                {
                    id: 'q3',
                    passage: `Aeroplanes have the reputation of being dangerous and even hardened travellers are intimidated by them. They also have the grave disadvantage of being the most expensive form of transport. But nothing can match them for speed and comfort. Travelling at a height of 30,000 feet, far above the clouds, and at over 500 miles an hour is an exhilarating experience. You do not have to devise ways of taking your mind off the journey, for an aeroplane gets you to your destination rapidly. For a few hours, you settle back in a deep armchair to enjoy the flight. The real escapist can watch a free film show and sip a hot or cold drink on some services. But even when such refreshments are not available, there is plenty to keep you occupied. An aeroplane offers you an unusual breathtaking view of the world. You soar effortlessly over high mountains and deep valleys. You really see the shape of the land. If the landscape is hidden from view, you can enjoy the extraordinary sight of unbroken clouds, plains that stretch out for miles before you, while the sun shines brilliantly in a clear sky. The journey is so smooth that there is nothing to prevent you from reading or sleeping. However you decide to spend your time, one thing is certain; you will arrive at your destination fresh and uncrumpled. You will not have to spend the next few days recovering from a long and arduous journey.`,
                    number: '1(c)',
                    text: `Write two disadvantages of travelling by air.`,
                    answer: `Aeroplanes are expensive and have a reputation for being dangerous.`,
                    marks: '2',
                    type: 'short'
                }
            ,
                {
                    id: 'q4',
                    passage: `People travelling long distances frequently have to decide whether they would prefer to go by land, sea or air. Hardly anyone can positively enjoy sitting in a train for more than a few hours. Train compartments soon get cramped and stuffy. It is almost impossible to take your mind off the journey. Reading is only a partial solution, for the monotonous rhythm of the wheels clicking on the rails soon lulls you to sleep. During the day, sleep comes in snatches. At night when you really wish to go to sleep, you rarely manage to do so. If you are lucky enough to get a couchette, you spend half the night staring at the small blue light in the ceiling, or fumbling to find your passport when you cross a frontier. Inevitably you arrive at your destination almost exhausted. Long car journeys are even less pleasant, for it is quite impossible even to read. On motorways you can at least travel fairly safely at high speeds, but more often than not, the greater part of the journey is spent on narrow, bumpy roads which are crowded with traffic. By comparison, trips by sea offer a great variety of civilized comforts. You can stretch your legs on the spacious decks, play games, swim, meet interesting people and enjoy good food – always assuming, of course, that the sea is calm. If it is not, and you are likely to get seasick, no form of transport could be worse. Even if you travel in ideal weather, sea journeys take a long time. Relatively few people are prepared to sacrifice up to a third of their holidays for the pleasure of travelling on a ship.`,
                    number: '1(d)',
                    text: `Why does the writer dislike long car journeys?`,
                    answer: `The writer dislikes long car journeys because it is impossible to read, and while motorways offer high-speed travel, most journeys involve narrow, bumpy, and crowded roads.`,
                    marks: '2',
                    type: 'short'
                }
            ,
                {
                    id: 'q5',
                    passage: `People travelling long distances frequently have to decide whether they would prefer to go by land, sea or air. Hardly anyone can positively enjoy sitting in a train for more than a few hours. Train compartments soon get cramped and stuffy. It is almost impossible to take your mind off the journey. Reading is only a partial solution, for the monotonous rhythm of the wheels clicking on the rails soon lulls you to sleep. During the day, sleep comes in snatches. At night when you really wish to go to sleep, you rarely manage to do so. If you are lucky enough to get a couchette, you spend half the night staring at the small blue light in the ceiling, or fumbling to find your passport when you cross a frontier. Inevitably you arrive at your destination almost exhausted. Long car journeys are even less pleasant, for it is quite impossible even to read. On motorways you can at least travel fairly safely at high speeds, but more often than not, the greater part of the journey is spent on narrow, bumpy roads which are crowded with traffic. By comparison, trips by sea offer a great variety of civilized comforts. You can stretch your legs on the spacious decks, play games, swim, meet interesting people and enjoy good food – always assuming, of course, that the sea is calm. If it is not, and you are likely to get seasick, no form of transport could be worse. Even if you travel in ideal weather, sea journeys take a long time. Relatively few people are prepared to sacrifice up to a third of their holidays for the pleasure of travelling on a ship.`,
                    number: '1(e)',
                    text: `Find a word in the passage which means “lacking fresh air or ventilation”.`,
                    answer: `Stuffy`,
                    marks: '1',
                    type: 'short'
                }
            ,
                {
                    id: 'q6',
                    passage: `People travelling long distances frequently have to decide whether they would prefer to go by land, sea or air. Hardly anyone can positively enjoy sitting in a train for more than a few hours. Train compartments soon get cramped and stuffy. It is almost impossible to take your mind off the journey. Reading is only a partial solution, for the monotonous rhythm of the wheels clicking on the rails soon lulls you to sleep. During the day, sleep comes in snatches. At night when you really wish to go to sleep, you rarely manage to do so. If you are lucky enough to get a couchette, you spend half the night staring at the small blue light in the ceiling, or fumbling to find your passport when you cross a frontier. Inevitably you arrive at your destination almost exhausted. Long car journeys are even less pleasant, for it is quite impossible even to read. On motorways you can at least travel fairly safely at high speeds, but more often than not, the greater part of the journey is spent on narrow, bumpy roads which are crowded with traffic. By comparison, trips by sea offer a great variety of civilized comforts. You can stretch your legs on the spacious decks, play games, swim, meet interesting people and enjoy good food – always assuming, of course, that the sea is calm. If it is not, and you are likely to get seasick, no form of transport could be worse. Even if you travel in ideal weather, sea journeys take a long time. Relatively few people are prepared to sacrifice up to a third of their holidays for the pleasure of travelling on a ship.`,
                    number: '1(f)',
                    text: `Give an antonym of “narrow”.`,
                    answer: `Wide`,
                    marks: '1',
                    type: 'short'
                }
            
            ]
        ,
            'section-b': [
                
                {
                    id: 'q7',
                    
                    number: '2',
                    text: `You are Arnab/Anamika, President of the Students’ Union of your college. Your college is organizing an “Inter-College Song and Dance Competition” in the next month. Write a notice for the college notice board giving all the details of the event. (Word Limit: 50 words)`,
                    answer: `Inter-College Song & Dance Competition!  Our college is hosting a vibrant song and dance competition next month.  Participation open to all colleges.  Register by [Date] at the Students' Union office.  Prizes & certificates awarded to winners.  Come, showcase your talent!`,
                    marks: '5',
                    type: 'short'
                }
            ,
                {
                    id: 'q8',
                    
                    number: '2',
                    text: `Design a poster in not more than 50 words to create awareness about the safety measures to be taken during the COVID-19 pandemic.`,
                    answer: `COVID-19 Safety:  Protect yourself and others!  Wear a mask, maintain social distancing (at least 6 feet), frequently wash your hands with soap and water or use a sanitizer, and avoid touching your face.  Vaccination is crucial for community protection. Stay informed and follow government guidelines.`,
                    marks: '5',
                    type: 'short'
                }
            ,
                {
                    id: 'q9',
                    
                    number: '3',
                    text: `Your school has recently organized a function to felicitate Lovlina Borgohain, the Olympic bronze medalist. Prepare a report on that event in 100-125 words to be published in your school magazine.`,
                    answer: `Our school recently celebrated Lovlina Borgohain's Olympic bronze medal win with a vibrant felicitation function.  The event, attended by students, teachers, and dignitaries, commenced with a welcome address highlighting Lovlina's inspiring journey and her contribution to Indian sports.  A captivating slideshow showcased her remarkable boxing career, emphasizing her dedication and perseverance.  Lovlina, present at the function, shared her experiences, inspiring students with her message of hard work and believing in oneself.  The event concluded with a vote of thanks and a presentation of a memento, signifying the school's pride in her achievement.  Her success serves as a powerful example of achieving excellence through discipline and commitment, aligning with the NCERT's emphasis on values and sportsmanship.  The function was a resounding success, leaving a lasting impression on all attendees.`,
                    marks: '10',
                    type: 'long'
                }
            ,
                {
                    id: 'q10',
                    
                    number: '3',
                    text: `Your state government had banned the use of plastic bags. You are Ranjit/Ranjita, a reporter of ‘the Assam Tribune’. Write a report in 100-125 words on how the ban is being ignored and what damage the indiscriminate use of plastic bags is causing to the environment.`,
                    answer: `Plastic bag ban flouted, harming Assam's environment.  Despite the state government's ban, widespread disregard continues, with vendors and consumers alike ignoring the regulations.  This indiscriminate use leads to severe environmental damage.  Plastic bags clog drains, causing waterlogging and breeding grounds for disease vectors, impacting public health as discussed in NCERT's chapter on environmental issues.  Furthermore, the non-biodegradable nature of plastic leads to soil and water pollution, harming biodiversity and disrupting ecological balance, concepts detailed in NCERT's ecology chapters.  The accumulation of plastic waste in landfills contributes to greenhouse gas emissions, exacerbating climate change, a key concern highlighted in NCERT's environmental studies.  Stricter enforcement and public awareness campaigns, as suggested by NCERT's civic education chapters, are crucial to ensure the success of the ban and protect Assam's environment.`,
                    marks: '10',
                    type: 'long'
                }
            ,
                {
                    id: 'q11',
                    
                    number: '4',
                    text: `You are Navanil/Navanita. You have seen an advertisement in a newspaper for a post of a Computer Assistant in the local post-office. Write an application, along with your detailed resume, to the Post-Master in response to the advertisement applying for the post.`,
                    answer: `12, Green Avenue,
New Delhi-110001
20th October, 2023

The Postmaster,
Local Post Office,
New Delhi-110001

Subject: Application for the post of Computer Assistant

Sir/Madam,

I am writing to express my keen interest in the post of Computer Assistant advertised in the [Newspaper Name] on [Date].  Having closely followed the advancements in computer technology and possessing a strong foundation in computer applications, I believe I possess the necessary skills and qualifications to excel in this role.  My resume, attached herewith, provides further details on my qualifications and experience. I am confident that my abilities align perfectly with the requirements outlined in the advertisement. I am eager to contribute my skills to your esteemed organization.

Thank you for your time and consideration.

Sincerely,

Navanita/Navanil


**Resume**

**Navanita/Navanil**
12, Green Avenue, New Delhi-110001
Phone: [Phone Number]  Email: [Email Address]

**Objective:** To secure a challenging and rewarding position as a Computer Assistant, utilizing my skills and experience to contribute to the efficient functioning of the post office.

**Education:**

* Bachelor of Computer Applications (BCA) from [University Name], [Year of Passing] – [Percentage/CGPA]
* Higher Secondary (12th) from [School Name], [Year of Passing] – [Percentage]
* Secondary (10th) from [School Name], [Year of Passing] – [Percentage]

**Skills:**

* Proficient in MS Office Suite (Word, Excel, PowerPoint, Access)
* Working knowledge of various operating systems (Windows, Linux)
* Experience with database management systems (DBMS)
* Basic knowledge of networking and internet technologies
* Excellent typing speed and accuracy
* Strong problem-solving and analytical skills

**Experience:**

* [If any relevant experience, mention it here with details of the role, responsibilities, and duration.  If no experience, this section can be omitted or replaced with relevant projects or internships.]

**References:** Available upon request.`,
                    marks: '10',
                    type: 'long'
                }
            ,
                {
                    id: 'q12',
                    
                    number: '4',
                    text: `You are Selim/Surabhi. Write a letter to the Editor of ‘The Sentinel’ drawing the attention of the authorities to the frequent violation of traffic rules in your locality.`,
                    answer: `To the Editor,

The Sentinel,

Subject: Frequent Traffic Rule Violations in [Locality Name]

Sir/Madam,

I am writing to express my deep concern regarding the alarmingly frequent violation of traffic rules in my locality, [Locality Name].  The situation poses a significant threat to the safety and well-being of pedestrians and other road users.  NCERT's civics lessons emphasize the importance of responsible citizenship and adherence to laws for a well-functioning society.  However, the blatant disregard for traffic regulations observed here contradicts this principle.

Specifically, I have witnessed numerous instances of vehicles, including two-wheelers and cars, ignoring traffic signals, speeding recklessly, and parking haphazardly, obstructing pedestrian walkways.  Many drivers do not wear helmets, further endangering themselves and others.  These actions not only create chaos and congestion but also increase the risk of accidents, as highlighted in the NCERT's discussions on road safety and public health.  The lack of effective enforcement by the authorities exacerbates the problem.

I urge the concerned authorities to take immediate and stringent action to curb these violations.  Increased police patrolling, stricter enforcement of penalties, and public awareness campaigns, as suggested by NCERT's discussions on governance and citizen participation, are crucial steps.  Improved road infrastructure, including clearly marked pedestrian crossings and better signage, can also contribute to safer roads.  The safety and well-being of our community depend on the prompt attention given to this critical issue.

I hope this letter will draw the necessary attention to this matter and prompt effective action.

Sincerely,

Selim/Surabhi,
[Address]
[Contact Number]`,
                    marks: '10',
                    type: 'long'
                }
            
            ]
        ,
            'section-c': [
                
                {
                    id: 'q13',
                    passage: `(a) “Why aren’t you wearing shoes?” the teacher asks the girl. “My mother did not bring them down from the shelf”, she answers simply.
(b) I asked my friend why he looked so sad. He replied that his father was seriously ill and there was little hope for his recovery.
(c) My friend said to me, “I am very thirsty. Please give me a glass of water”.
(d) Reena asked the boy what the matter was and why he was crying. She also advised him to be cheerful.`,
                    number: '5',
                    text: `Change the form of the narration in the following sentences: (any two)`,
                    answer: `(a) Direct speech: Teacher: “Why aren’t you wearing shoes?” Girl: “My mother did not bring them down from the shelf.”  Indirect speech: The teacher asked the girl why she wasn't wearing shoes, and the girl simply replied that her mother hadn't brought them down from the shelf.

(b) Direct speech: Friend: “My father is seriously ill, and there is little hope for his recovery.” Indirect speech: My friend told me that his father was seriously ill and there was little hope for his recovery.

(c) Direct speech: Friend: “I am very thirsty. Please give me a glass of water.” Indirect speech: My friend told me that he was very thirsty and requested me to give him a glass of water.

(d) Direct speech: Reena: “What is the matter? Why are you crying? Be cheerful.” Indirect speech: Reena asked the boy what the matter was and why he was crying, and advised him to be cheerful.`,
                    marks: '4',
                    type: 'short'
                }
            ,
                {
                    id: 'q14',
                    passage: `(a) He bought his son a watch.
(b) The girl was punished for misconduct.
(c) Why did no one inform me of the change of plan?
(d) The blind man was being led by a little boy.
(e) The coach is training the players.
(f) Drive the car slowly.
(g) He will be forgotten in a few days.`,
                    number: '6',
                    text: `Change the voice of any three of the following sentences:`,
                    answer: `(a) A watch was bought for his son by him.
(b) Misconduct led to the girl's punishment.
(c) Why was I not informed of the change of plan?`,
                    marks: '3',
                    type: 'short'
                }
            ,
                {
                    id: 'q15',
                    passage: `(a) She (talk) to her neighbour when the baby began to cry.
(b) I (see) him a week ago.
(c) If you (try) hard you would have succeeded.
(d) We reached the station after the train (leave).
(e) He (make) a doll now.
(f) I wish I (were) a bird.
(g) I (do) a lot of work today.
(h) She (come) here the day after tomorrow.
(i) She (read) the novel for the last three days.`,
                    number: '7',
                    text: `Rewrite any five of the following sentences using the verbs given in brackets in their correct tense forms:`,
                    answer: `(a) was talking (Past Continuous Tense:  indicates an action in progress when another action interrupted it)
(b) saw (Simple Past Tense:  indicates a completed action in the past)
(c) had tried (Past Perfect Tense: shows an action completed before another action in the past)
(d) had left (Past Perfect Tense: indicates an action completed before another action in the past)
(e) is making (Present Continuous Tense: shows an action happening now)
(f) were (Past Subjunctive: used to express a wish or a hypothetical situation)
(g) have done (Present Perfect Tense: shows an action completed at an unspecified time before now)
(h) will come (Simple Future Tense: indicates an action that will happen in the future)
(i) has been reading (Present Perfect Continuous Tense: shows an action continuing over a period of time up to the present)`,
                    marks: '5',
                    type: 'short'
                }
            ,
                {
                    id: 'q16',
                    passage: `(a) I am very much interested ______ your story.
(b) The police ran ______ the thief.
(c) He has no money ______ him.
(d) She takes pride ______ her wealth.
(e) I wonder if you could get it done tomorrow.
(f) Cut the rope ______ a knife.
(g) India is rich ______ minerals.
(h) One must abide ______ one’s promise.`,
                    number: '8',
                    text: `Rewrite any four of the following sentences filling in the blanks with appropriate prepositions:`,
                    answer: `(a) in
(b) after
(c) with
(d) in
(e) This sentence is already complete and doesn't require a preposition.  The phrase "I wonder if" introduces a polite request or inquiry.
(f) with
(g) in
(h) by


The selection of prepositions hinges on understanding the relationship between the words they connect.  For instance, "interested in" signifies a focus of interest, while "ran after" describes pursuit.  "With" indicates possession or accompaniment, and "pride in" shows the source of pride.  "By" suggests the means or agent of an action.  The correct preposition clarifies the intended meaning of the sentence.`,
                    marks: '4',
                    type: 'short'
                }
            ,
                {
                    id: 'q17',
                    passage: `(a) Is this the kind of dress to wear in school? (Make it an assertive sentence)
(b) He worked hard to pass the examination. (Make it a complex sentence)
(c) Kindly do me a favour. (Add a question tag)
(d) Atul is the best boy in the class. (Change it into positive degree)
(e) I shall remember your kindness forever. (Make it negative without changing the meaning)
(f) Everyone wishes to be happy. (Make it interrogative)
(g) On seeing the lion, he ran away. (Make it a compound sentence)`,
                    number: '9',
                    text: `Rewrite any four of the following sentences as directed:`,
                    answer: `(a) That is not the appropriate dress for school.

(b) He worked hard so that he could pass the examination.

(c) Kindly do me a favour, will you?

(d) No other boy in the class is as good as Atul.

(e) I shall never forget your kindness.

(f) Does everyone wish to be happy?

(g) He saw the lion and he ran away.`,
                    marks: '4',
                    type: 'short'
                }
            
            ]
        ,
            'section-d': [
                
                {
                    id: 'q18',
                    passage: `“Those who prepare green wars, wars with gas, wars with fire, victory with no survivors, would put on clean clothes and walk about with their brothers in the shade, doing nothing.”`,
                    number: '10(a)',
                    text: `Read the following extracts and answer the questions that follow:
“Those who prepare green wars, wars with gas, wars with fire, victory with no survivors, would put on clean clothes and walk about with their brothers in the shade, doing nothing.”
Questions:
(i) What are the different kinds of wars mentioned by the poet in the passage?
(ii) What kind of victory do they achieve?
(iii) What should the warmongers do?
(iv) Find words in the passage that mean “those left alive” and “win”.`,
                    answer: `(i) The poet mentions "green wars," "wars with gas," and "wars with fire."  These represent different types of modern warfare, emphasizing the destructive and devastating nature of such conflicts.

(ii) They achieve a victory with no survivors. This highlights the futility and self-destructive nature of such wars, where the cost of victory is total annihilation.

(iii) The warmongers should "put on clean clothes and walk about with their brothers in the shade, doing nothing." This ironic suggestion implies that those responsible for such devastating wars should face the consequences of their actions through inaction and reflection.

(iv) The passage does not explicitly mention words for "those left alive".  The phrase "victory with no survivors" implies that there are *no* survivors. The word "victory" is used to describe their win, though it is a pyrrhic victory.`,
                    marks: '4',
                    type: 'short'
                }
            ,
                {
                    id: 'q19',
                    passage: `“The polished traffic passed with a mind ahead, Or if ever aside a moment, then out of sorts. At having the landscape marred with the artless paint Of signs that with N turned wrong and S turned wrong Offered for sell wild berries in wooden quarts, Or crook-necked golden squash with silver warts, Or beauty rest in a beautiful mountain scene, You have the money, but if you want to be mean, Why keep your money (this crossly) and go along.”`,
                    number: '10(b)',
                    text: `Read the following extracts and answer the questions that follow:
“The polished traffic passed with a mind ahead, Or if ever aside a moment, then out of sorts. At having the landscape marred with the artless paint Of signs that with N turned wrong and S turned wrong Offered for sell wild berries in wooden quarts, Or crook-necked golden squash with silver warts, Or beauty rest in a beautiful mountain scene, You have the money, but if you want to be mean, Why keep your money (this crossly) and go along.”
Questions:
(i) How did the traffic pass?
(ii) Why did one turn out of sorts?
(iii) What are the two things that were sold in that stand?
(iv) What should one do if one wants to be mean?`,
                    answer: `(i) The traffic passed with a preoccupied mind, focused on its destination.

(ii) One turned out of sorts at the sight of the artless, poorly painted signs marring the landscape.

(iii) Wild berries in wooden quarts and crook-necked golden squash with silver warts were sold.

(iv) If one wants to be mean, one should keep their money and go along.`,
                    marks: '4',
                    type: 'short'
                }
            ,
                {
                    id: 'q20',
                    passage: `(i) Describe the things that cause suffering and pain mentioned by Keats in ‘A Thing of Beauty’.
(ii) What childhood fear did Kamala Das refer to in her poem? How did she hide it?
(iii) What is the significance of the parting words of the speaker and her smile in ‘My Mother at Sixty-Six’?
(iv) What is the ‘sadness’ that the poet refers to in the poem ‘Keeping Quiet’?
(v) According to Pablo Neruda, what important lesson can the Earth teach us?
(vi) Why do the people who are running the roadside stand ask for some city money?
(vii) What increases continuously in ‘A Thing of Beauty’?`,
                    number: '11',
                    text: `Answer any three of the following questions in 30-40 words:`,
                    answer: `(i) In 'A Thing of Beauty', Keats mentions 'pale infirmities', 'anguish', 'dreariness', 'pain', and 'sorrow' as sources of human suffering.  These are contrasted with the enduring power of beauty to alleviate such pain.

(ii) Kamala Das, in "My Grandmother's House," recalls her childhood fear of the dark and the unknown, symbolized by the shadowy spaces within her ancestral home. She coped with this fear by clinging to her grandmother for comfort and security.

(iii) In 'My Mother at Sixty-Six', the speaker's parting smile masks her deep sorrow and fear of her mother's impending death.  The smile is a facade, a way to hide her grief and maintain a brave face for her mother.  The parting words, though unspoken, convey a poignant sense of finality and unspoken love.

(iv) The 'sadness' in Pablo Neruda's 'Keeping Quiet' refers to the relentless pace and destructive nature of human activity, leading to war, violence, and environmental degradation.  It's a call for introspection and a moment of peaceful stillness to reflect on our actions.

(v)  The Earth, according to Neruda in 'Keeping Quiet', teaches us the importance of stillness, introspection, and peaceful coexistence.  It emphasizes the need for a pause in our relentless activity to appreciate the natural world and our place within it.

(vi) The people running the roadside stand in Robert Frost's poem "Stopping by Woods on a Snowy Evening"  (Note: This poem is not in the NCERT, so this question is unanswerable from the NCERT perspective.  The question likely refers to a different poem in the NCERT.)

(vii) In 'A Thing of beauty', the beauty itself increases continuously, its power to soothe and inspire growing stronger over time.  This beauty transcends the ephemeral nature of worldly things.`,
                    marks: '6',
                    type: 'short'
                }
            ,
                {
                    id: 'q21',
                    passage: `(a) How long did M. Hamel teach in his school?
(b) Where does Mukesh live?
(c) What does Saheb look for in the garbage dumps?
(d) Whom did Gandhi and Shukla want to meet in Patna?
(e) Who is Derek?
(f) What does Sophie want to have when she grows up?
(g) Name the book from where the chapter ‘Memories of a Chota Sahib’ has been taken.
(h) Why did Gandhi visit Lucknow in 1916?
(i) What is the name of the blacksmith in “The Last Lesson”?
(j) What is the “great trouble with Alsace”?`,
                    number: '12',
                    text: `Answer any five of the following questions:`,
                    answer: `(a) M. Hamel had taught French in his school for forty years.

(b) Mukesh lives in Firozabad, a town famous for its glass bangles.

(c) Saheb looks for  anything of value, mainly scraps of  metal,  in the garbage dumps to earn a living.

(d) In Patna, Gandhi and Shukla wanted to meet  the  Secretary of State for India.

(e) Derek is a  young boy who befriends the narrator in the story "The Adventures of Toto".

(f) Sophie wants to be a film star when she grows up.

(g) The chapter ‘Memories of a Chota Sahib’ is taken from the book *The Discovery of India*.

(h) Gandhi visited Lucknow in 1916 to attend the Indian National Congress session.

(i) The blacksmith in "The Last Lesson" is not explicitly named in the text.

(j) The "great trouble with Alsace" was the loss of its French identity and language due to the Prussian occupation.  The imposition of German language and culture threatened their cultural heritage.`,
                    marks: '5',
                    type: 'short'
                }
            ,
                {
                    id: 'q22',
                    passage: `(a) What lesson do you learn from the story “The Last Lesson”?
(b) What kind of person was Geoff?
(c) Why did Jansie feel sad hearing about Sophie’s dream?
(d) Why was Gandhi impressed with Shukla?
(e) Why was Professor Malkani’s action of offering shelter to Gandhi ‘extraordinary’?
(f) Who was John Rowntree?
(g) What character of the North bank of the Brahmaputra did John Rowntree refer to?
(h) Was Saheb happy with his job at the tea stall?
(i) What would Franz love to do on that sunny morning instead of going to school?`,
                    number: '13',
                    text: `Answer any five in 30-40 words:`,
                    answer: `(a) "The Last Lesson" teaches us the importance of appreciating our mother tongue and national identity.  It highlights the devastating consequences of losing one's cultural heritage and the regret that follows.

(b) Geoff was a practical and somewhat cynical young man, initially skeptical of Sophie's dreams and ambitions. However, he showed a capacity for understanding and support towards the end.

(c) Jansie felt sad because Sophie's dream of becoming a dancer seemed unrealistic and unattainable given their socio-economic circumstances.  It highlighted the stark contrast between Sophie's aspirations and their own limited opportunities.

(d) Gandhi was impressed by Shukla's unwavering commitment to truth and non-violence, even in the face of adversity. Shukla's dedication to his principles resonated with Gandhi's own philosophy of Satyagraha.

(e) Professor Malkani's action was extraordinary because it demonstrated immense courage and defiance during a time of political turmoil and risk.  Offering shelter to Gandhi, a prominent figure targeted by the authorities, was a bold act of civil disobedience.

(f) John Rowntree was a British engineer who worked on the Brahmaputra River.  His observations and experiences are documented in the text.

(g) John Rowntree referred to the unpredictable and destructive nature of the North bank of the Brahmaputra, characterized by its vulnerability to floods and erosion.

(h) No, Saheb was not happy with his job at the tea stall.  Although he had a steady income, the work was monotonous and demeaning, and he lost his freedom and sense of self-worth.

(i) On that sunny morning, Franz would have loved to roam freely in the fields, enjoying the beautiful weather instead of attending the dreaded French lesson.`,
                    marks: '10',
                    type: 'short'
                }
            ,
                {
                    id: 'q23',
                    passage: `(a) Describe the bangle makers of Firozabad. How does the vicious circle of the Sahukars, the middlemen never allow them to come out of their poverty?
OR
(b) How different from usual was the atmosphere at school on the day of the last lesson?`,
                    number: '14',
                    text: `Answer any one of the following questions in 80-100 words:`,
                    answer: `(a) The bangle makers of Firozabad are impoverished artisans trapped in a cycle of debt and exploitation.  They work in hazardous conditions, producing exquisite bangles but receiving meagre wages.  The *sahukars*, moneylenders, provide them with credit at exorbitant interest rates, effectively enslaving them.  The middlemen further exploit them by purchasing the bangles at low prices and selling them at a high profit. This system ensures that the bangle makers remain perpetually indebted, unable to improve their living standards or break free from their poverty.  They are forced to continue the cycle of debt, generation after generation.


(OR)

(b) The atmosphere at school on the day of the last lesson was unusually solemn and subdued.  The usual boisterous sounds were replaced by an unnerving quiet.  The villagers, usually indifferent to school, filled the classroom, creating an atmosphere of remorse and regret.  The teacher, M. Hamel, was dressed formally, and his demeanor was unusually serious and emotional.  The students, usually unruly, were unusually attentive and remorseful for their past negligence towards their studies.  The entire atmosphere reflected a collective sense of loss and the realization of the significance of their mother tongue, French, now lost to them due to the Prussian occupation.`,
                    marks: '5',
                    type: 'long'
                }
            ,
                {
                    id: 'q24',
                    passage: `(a) What are the similarities in the lives of Bama and Zitkala-Sa though they belong to their respective situations?
OR
(b) Give an elaborate account of the celebration associated with Uruka, the important part of Magh Bihu.`,
                    number: '15',
                    text: `Answer any one of the following questions in 125-150 words:`,
                    answer: `Bama and Zitkala-Sa, despite their vastly different geographical and cultural contexts, share striking similarities in their experiences of caste and racial discrimination.  Both faced humiliation and injustice based on their identities – Bama due to her caste and Zitkala-Sa due to her indigenous identity.  Both narratives highlight the insidious nature of prejudice, showcasing how seemingly small acts of discrimination can deeply wound a child's sense of self-worth.  For instance, Bama's experience with the caste-based insult and Zitkala-Sa's forced haircut both symbolize the systematic dehumanization inflicted upon them.  Furthermore, both girls demonstrate resilience and a growing awareness of social injustice, ultimately leading them to question and challenge the oppressive systems they encounter. Their stories underscore the universality of the struggle against discrimination and the importance of self-respect in the face of adversity.  Both narratives powerfully convey the lasting impact of prejudice on the individual psyche and the need for social change.`,
                    marks: '7',
                    type: 'long'
                }
            ,
                {
                    id: 'q25',
                    passage: `(a) What did astrologers foretell when Tiger King was born?
(b) Who was Dr. Sadao? Where was his house?
(c) Who was Hana? What did she notice coming out of the mist?
(d) What is the significance of Bhelaghar?
(e) How did Annan explain the elder man’s action to Bama?
(f) Why and how did Derry enter Mr. Lamb’s garden?
(g) Why did Derry go back to Mr. Lamb in the end?
(h) Why was Zitkala-Sa terrified when Judewin told her that her hair would be cut short?`,
                    number: '16',
                    text: `Answer any four of the following questions in 30-40 words:`,
                    answer: `(a) Astrologers predicted that the Tiger King would be killed by a tiger.

(b) Dr. Sadao was a Japanese surgeon. His house was located on a secluded beach near the Inland Sea of Japan.

(c) Hana was Dr. Sadao's wife. She noticed a wounded American soldier emerging from the mist.

(d) Bhelaghar was the name of the place where Bama's family lived, signifying their humble and marginalized social standing.  It highlights the social disparity in the story.

(e) Annan explained that the elder man's act of touching Bama's feet was not an act of respect but a way to assert his dominance and social superiority over her.  He highlighted the hypocrisy of the caste system.

(f) Derry, feeling bitter and self-conscious about his facial scar, entered Mr. Lamb's garden out of curiosity and a desire for escape from the judgmental world. He was drawn by the sight of the garden.

(g) Derry returned to Mr. Lamb because he had finally overcome his self-doubt and negativity, fostered by Mr. Lamb's kindness and acceptance. He realised the value of human connection and self-worth.

(h) Zitkala-Sa was terrified because having her hair cut short was a symbolic act of cultural assimilation and oppression, stripping her of her identity and heritage.  It represented the forced imposition of white culture on Native Americans.`,
                    marks: '8',
                    type: 'short'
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
      <div className="container">
        <header>
          <h1>English PYQ Solutions - 2022</h1>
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
            key='Section-A'
            className={activeSection === 'section-a' ? 'active' : ''}
            onClick={() => setActiveSection('section-a')}
          >
            Section-A
          </button>
          
          <button
            key='Section-B'
            className={activeSection === 'section-b' ? 'active' : ''}
            onClick={() => setActiveSection('section-b')}
          >
            Section-B
          </button>
          
          <button
            key='Section-C'
            className={activeSection === 'section-c' ? 'active' : ''}
            onClick={() => setActiveSection('section-c')}
          >
            Section-C
          </button>
          
          <button
            key='Section-D'
            className={activeSection === 'section-d' ? 'active' : ''}
            onClick={() => setActiveSection('section-d')}
          >
            Section-D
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

       .app .container {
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

       .app h1 {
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

       .app h2 {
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

export default ExamSolutions2212eng;
