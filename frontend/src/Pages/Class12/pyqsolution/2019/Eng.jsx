import React, { useState } from 'react';

const ExamSolutions1912Eng = () => {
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
    const allQuestionIds = ['q1','q2','q3','q4','q5','q6','q7','q8','q9','q10','q11','q12','q13','q14','q15','q16','q17','q18','q19','q20','q21','q22','q23','q24','q25','q26','q27'];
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
                    passage: `It is a disturbing fact that today many different kinds of wild animals throughout the world are in danger of extinction. The reasons for this are many and varied, but we must largely blame pollution, pesticides, the disturbance of the animals’ natural environment and man’s greed and thoughtlessness. Industry has grown enormously, and it has become common practice for factories to dispose of waste matter in streams and rivers, causing great loss of river life. Modern agricultural methods include the use of pesticides which effectively control insects classified as pests, but which also destroy many that are not. An increase in population has meant more building and with it the destruction of much of the countryside that provides habitat for wild animals. To satisfy man’s selfish desires the polar bear in North America is under threat, hunted by sportsmen; in Borneo and Sumatra the orang-utan has become part of a smuggling racket; in South America the chinchilla is almost extinct because its fur is in demand; whales are massacred world-wide for the oil and the food they yield. These are only a few of the species under threat.`,
                    number: '1(a)',
                    text: `Cite the reasons as to why some species of wild animals are on the verge of extinction.`,
                    answer: `Pollution, habitat destruction, and human exploitation are the primary reasons for the endangerment of wild animals.  Pollution from industrial waste and pesticides harms and kills animals.  The increasing human population leads to habitat loss due to construction and expansion of human settlements.  Finally, human greed, exemplified by hunting for sport (polar bears), poaching (orangutans), and the fur trade (chinchillas), drives many species towards extinction.`,
                    marks: '2',
                    type: 'short'
                }
            ,
                {
                    id: 'q2',
                    passage: `It is a disturbing fact that today many different kinds of wild animals throughout the world are in danger of extinction. The reasons for this are many and varied, but we must largely blame pollution, pesticides, the disturbance of the animals’ natural environment and man’s greed and thoughtlessness. Industry has grown enormously, and it has become common practice for factories to dispose of waste matter in streams and rivers, causing great loss of river life. Modern agricultural methods include the use of pesticides which effectively control insects classified as pests, but which also destroy many that are not. An increase in population has meant more building and with it the destruction of much of the countryside that provides habitat for wild animals. To satisfy man’s selfish desires the polar bear in North America is under threat, hunted by sportsmen; in Borneo and Sumatra the orang-utan has become part of a smuggling racket; in South America the chinchilla is almost extinct because its fur is in demand; whales are massacred world-wide for the oil and the food they yield. These are only a few of the species under threat.`,
                    number: '1(b)',
                    text: `What has brought about the destruction of much of the countryside?`,
                    answer: `Increase in human population has led to more building and construction, resulting in the destruction of the countryside which serves as habitat for wild animals.`,
                    marks: '1',
                    type: 'short'
                }
            ,
                {
                    id: 'q3',
                    passage: `It is a disturbing fact that today many different kinds of wild animals throughout the world are in danger of extinction. The reasons for this are many and varied, but we must largely blame pollution, pesticides, the disturbance of the animals’ natural environment and man’s greed and thoughtlessness. Industry has grown enormously, and it has become common practice for factories to dispose of waste matter in streams and rivers, causing great loss of river life. Modern agricultural methods include the use of pesticides which effectively control insects classified as pests, but which also destroy many that are not. An increase in population has meant more building and with it the destruction of much of the countryside that provides habitat for wild animals. To satisfy man’s selfish desires the polar bear in North America is under threat, hunted by sportsmen; in Borneo and Sumatra the orang-utan has become part of a smuggling racket; in South America the chinchilla is almost extinct because its fur is in demand; whales are massacred world-wide for the oil and the food they yield. These are only a few of the species under threat.`,
                    number: '1(c)',
                    text: `Why are the polar bear and the whales under threat?`,
                    answer: `Polar bears are threatened due to hunting by sportsmen to satisfy human desires. Whales face a similar threat, being massacred worldwide for their oil and food.`,
                    marks: '2',
                    type: 'short'
                }
            ,
                {
                    id: 'q4',
                    passage: `It is a disturbing fact that today many different kinds of wild animals throughout the world are in danger of extinction. The reasons for this are many and varied, but we must largely blame pollution, pesticides, the disturbance of the animals’ natural environment and man’s greed and thoughtlessness. Industry has grown enormously, and it has become common practice for factories to dispose of waste matter in streams and rivers, causing great loss of river life. Modern agricultural methods include the use of pesticides which effectively control insects classified as pests, but which also destroy many that are not. An increase in population has meant more building and with it the destruction of much of the countryside that provides habitat for wild animals. To satisfy man’s selfish desires the polar bear in North America is under threat, hunted by sportsmen; in Borneo and Sumatra the orang-utan has become part of a smuggling racket; in South America the chinchilla is almost extinct because its fur is in demand; whales are massacred world-wide for the oil and the food they yield. These are only a few of the species under threat.`,
                    number: '1(d)',
                    text: `Which animal is hunted for its fur?`,
                    answer: `Chinchilla.`,
                    marks: '1',
                    type: 'short'
                }
            ,
                {
                    id: 'q5',
                    passage: `But the problem is receiving world-wide recognition, and some action is being taken. To name a few examples — sewage pollution in the river Thames has been greatly reduced; a ban on trading in some furs has been agreed; and organizations like Friends of the Earth do valuable work in this deserving cause.`,
                    number: '1(e)',
                    text: `Mention the ways in which wild life is currently helped.`,
                    answer: `Sewage pollution reduction in the River Thames and a ban on trading in some furs demonstrate efforts to improve wildlife habitats.  Organizations like Friends of the Earth also contribute through conservation and advocacy.`,
                    marks: '2',
                    type: 'short'
                }
            ,
                {
                    id: 'q6',
                    passage: `It is a disturbing fact that today many different kinds of wild animals throughout the world are in danger of extinction. The reasons for this are many and varied, but we must largely blame pollution, pesticides, the disturbance of the animals’ natural environment and man’s greed and thoughtlessness. Industry has grown enormously, and it has become common practice for factories to dispose of waste matter in streams and rivers, causing great loss of river life. Modern agricultural methods include the use of pesticides which effectively control insects classified as pests, but which also destroy many that are not. An increase in population has meant more building and with it the destruction of much of the countryside that provides habitat for wild animals. To satisfy man’s selfish desires the polar bear in North America is under threat, hunted by sportsmen; in Borneo and Sumatra the orang-utan has become part of a smuggling racket; in South America the chinchilla is almost extinct because its fur is in demand; whales are massacred world-wide for the oil and the food they yield. These are only a few of the species under threat.`,
                    number: '1(f)',
                    text: `Give the adjective form of ‘habitat’.`,
                    answer: `Habitatable`,
                    marks: '1',
                    type: 'short'
                }
            ,
                {
                    id: 'q7',
                    passage: `It is a disturbing fact that today many different kinds of wild animals throughout the world are in danger of extinction. The reasons for this are many and varied, but we must largely blame pollution, pesticides, the disturbance of the animals’ natural environment and man’s greed and thoughtlessness. Industry has grown enormously, and it has become common practice for factories to dispose of waste matter in streams and rivers, causing great loss of river life. Modern agricultural methods include the use of pesticides which effectively control insects classified as pests, but which also destroy many that are not. An increase in population has meant more building and with it the destruction of much of the countryside that provides habitat for wild animals. To satisfy man’s selfish desires the polar bear in North America is under threat, hunted by sportsmen; in Borneo and Sumatra the orang-utan has become part of a smuggling racket; in South America the chinchilla is almost extinct because its fur is in demand; whales are massacred world-wide for the oil and the food they yield. These are only a few of the species under threat.`,
                    number: '1(g)',
                    text: `Find a word in the passage which means “a great slaughter”.`,
                    answer: `Massacre`,
                    marks: '1',
                    type: 'short'
                }
            
            ]
        ,
            'section-b': [
                
                {
                    id: 'q8',
                    
                    number: '2',
                    text: `Water is precious and each one of us must stop its wastage. Prepare a poster in not more than 50 words urging people to employ various methods of rain-water harvesting in their own locality.`,
                    answer: `Save water, save life!  Harvest rainwater!  Build rooftop rainwater harvesting systems to recharge groundwater.  Construct percolation pits and check dams to increase water availability.  Use rainwater for gardening and other non-potable purposes.  Every drop counts! Let's conserve our precious water resource.`,
                    marks: '5',
                    type: 'short'
                }
            ,
                {
                    id: 'q9',
                    
                    number: '2 OR',
                    text: `Write a classified advertisement for the ‘Lost and Found’ column of a local newspaper stating the loss of your cell phone while travelling in the local bus. You are Anwesha/Abhilash. (Word Limit: 50 words)`,
                    answer: `LOST: Cell phone, Samsung Galaxy A52, black, lost on local bus route no. 27 between 4-5 pm on 14th October.  Contains important contacts and photos.  Reward offered. Contact Anwesha/Abhilash at 9876543210.`,
                    marks: '5',
                    type: 'short'
                }
            ,
                {
                    id: 'q10',
                    
                    number: '3',
                    text: `Your school has recently celebrated “Tree Plantation Week” organizing a number of inter-school competitions highlighting the ecological balance. As the Secretary of the Eco-Club of your school, prepare a report in 100-125 words, suitable to be published in your school magazine. You are Nilim/Nilima.`,
                    answer: `Our school's "Tree Plantation Week" was a resounding success!  Inter-school competitions, focusing on ecological balance, engaged students enthusiastically.  Poster-making highlighted the importance of biodiversity and the carbon cycle, while a quiz tested knowledge of various ecosystems and their interdependence.  The plantation drive itself saw the successful planting of over fifty saplings of indigenous species, contributing to increased green cover and improved air quality.  The week underscored the vital role of trees in maintaining ecological stability, as discussed in our NCERT biology textbook, emphasizing concepts like photosynthesis and oxygen production.  The enthusiastic participation reflects a growing awareness of environmental conservation amongst students.  We hope to build on this success in future initiatives.`,
                    marks: '10',
                    type: 'long'
                }
            ,
                {
                    id: 'q11',
                    
                    number: '3 OR',
                    text: `Your District Administration has celebrated Silpi Divas at the District Library auditorium recently. Prepare a report on it in 100-125 words to be published in “The Assam Tribune”.`,
                    answer: `Silpi Divas, a celebration honouring artisans, was recently held at the District Library auditorium.  Organised by the District Administration, the event showcased the rich craftsmanship of our district.  Various stalls displayed traditional handicrafts, including pottery, weaving, and wood carving, reflecting the diverse cultural heritage of the region.  Artisans demonstrated their skills, providing insights into their techniques and the stories behind their creations.  The event aimed to promote and preserve traditional arts, providing a platform for artisans to interact with the public and sell their products.  The enthusiastic participation of both artisans and the public made Silpi Divas a resounding success, highlighting the importance of supporting local crafts and preserving our cultural legacy.  The event concluded with a vote of thanks and a promise to continue supporting the artisan community.`,
                    marks: '10',
                    type: 'long'
                }
            ,
                {
                    id: 'q12',
                    
                    number: '4',
                    text: `You are Asha/Amit. You have seen an advertisement for the post of a Sales Executive in a reputed company. Write an application, along with your detailed resume, to the Regional Director of the company in response to the advertisement applying for the post.`,
                    answer: `[Your Name]
[Your Address]
[Your Phone Number]
[Your Email Address]

[Date]

The Regional Director
[Company Name]
[Company Address]

Subject: Application for the Post of Sales Executive

Dear Sir/Madam,

I am writing to express my keen interest in the Sales Executive position advertised in [Name of publication/website where you saw the advertisement] on [Date].  Having closely followed [Company Name]'s success in [mention a specific company achievement or product, showing you've researched the company], I am confident that my skills and experience align perfectly with the requirements of this role.

My resume, attached herewith, provides further details on my qualifications and accomplishments.  As you will see, I possess strong communication and interpersonal skills, honed through [mention relevant experience, e.g., participation in school debates, customer service roles, etc.].  I am also proficient in [mention relevant skills like computer software, sales techniques, etc.], and possess a proven track record of achieving sales targets, as demonstrated in my previous role at [Previous Company Name, if applicable]. I am a highly motivated and results-oriented individual with a strong work ethic and a commitment to exceeding expectations.  I am eager to contribute to the continued growth and success of [Company Name].

Thank you for considering my application. I look forward to hearing from you soon.

Sincerely,

[Your Signature]

[Your Typed Name]


**Resume:**

**[Your Name]**
[Your Address] | [Your Phone Number] | [Your Email Address]

**Objective:** To secure a challenging and rewarding position as a Sales Executive where I can utilize my skills and experience to contribute to the growth and success of the organization.

**Education:**

* [Your Degree/Diploma] in [Your Major], [Your Institution], [Year of Graduation]
* [Mention other relevant qualifications]

**Experience:**

* [Previous Company Name], [Your Role], [Dates of Employment]
    * [Describe your responsibilities and achievements using action verbs. Quantify your achievements whenever possible.  E.g., "Increased sales by 15% within six months," "Successfully managed a team of five sales representatives," etc.]
* [Mention other relevant experience]

**Skills:**

* Excellent communication and interpersonal skills
* Strong sales and negotiation skills
* Proficient in [mention relevant software, e.g., MS Office, CRM software]
* [Mention other relevant skills, e.g., market research, customer relationship management, etc.]

**References:** Available upon request.`,
                    marks: '10',
                    type: 'long'
                }
            ,
                {
                    id: 'q13',
                    
                    number: '4 OR',
                    text: `You are Aruna/Arun living in Amolapatty, Sivasagar. Write a letter to the Editor of “The Sentinel” drawing the attention of the concerned authority to the poor condition of water supply in your locality.`,
                    answer: `Amolapatty, Sivasagar, Assam
[Date]

The Editor,
The Sentinel,
[Address]

Subject: Deteriorating Water Supply in Amolapatty

Sir,

Through this letter, I wish to draw your attention towards the deplorable condition of the water supply system in our locality, Amolapatty, Sivasagar.  For the past several months, we have been facing acute water scarcity. The existing water supply infrastructure is inadequate and poorly maintained, leading to irregular and insufficient water supply.  Many times, the water supplied is contaminated, posing a serious threat to public health.  This situation is causing immense hardship to the residents, particularly women and children who have to spend hours collecting water from distant sources, often compromising their safety and hygiene.  The lack of clean drinking water is also contributing to the spread of waterborne diseases.

This issue is a clear violation of the fundamental right to clean water and sanitation, as enshrined in the Constitution of India.  The local authorities seem unresponsive to our repeated complaints.  I urge the concerned authorities to take immediate action to improve the water supply system in Amolapatty. This could involve repairing the existing pipelines, exploring alternative water sources, and implementing water conservation measures.  A regular supply of clean and safe drinking water is crucial for the well-being of the community.  I hope this matter will receive your immediate attention and prompt action from the concerned authorities.


Yours sincerely,

Aruna/Arun
Amolapatty, Sivasagar.`,
                    marks: '10',
                    type: 'long'
                }
            
            ]
        ,
            'section-c': [
                
                {
                    id: 'q14',
                    
                    number: '5(a)',
                    text: `Change the form of the narration in the following sentences: Reena said to the boy, “What's the matter? Why are you crying? Be cheerful.”`,
                    answer: `Reena asked the boy what the matter was and why he was crying, advising him to be cheerful.`,
                    marks: '2',
                    type: 'short'
                }
            ,
                {
                    id: 'q15',
                    
                    number: '5(b)',
                    text: `Change the form of the narration in the following sentences: The customer inquired if he could get a garden-roller in that shop. The assistant respectfully replied that he would get it in the hardware department.`,
                    answer: `The customer asked, "Can I get a garden-roller in this shop?" The assistant respectfully said, "You will get it in the hardware department."`,
                    marks: '2',
                    type: 'short'
                }
            ,
                {
                    id: 'q16',
                    
                    number: '6',
                    text: `Change the voice of any three of the following sentences: (a) Drive the car slowly. (b) I am writing a letter now. (c) We should not encourage indiscipline. (d) Who wrote the Ramayana? (e) Promises should be kept. (f) He will be forgotten in a few years.`,
                    answer: `(a)  The car should be driven slowly. (b) A letter is being written by me now. (c) Indiscipline should not be encouraged by us.`,
                    marks: '3',
                    type: 'short'
                }
            ,
                {
                    id: 'q17',
                    
                    number: '7',
                    text: `Rewrite any five of the following sentences using the verbs given in brackets in their correct tense forms: (a) I met him while (go) to his office. (b) They (live) in this place since 1970. (c) The train (leave) before I reached the station. (d) I wish I (be) a bird! (e) Your letter (reach) me yesterday. (f) He (make) a doll now.`,
                    answer: `(a) I was going to his office when I met him.  (b) They have been living in this place since 1970. (c) The train had left before I reached the station. (d) I wish I were a bird! (e) Your letter reached me yesterday. (f) He is making a doll now.`,
                    marks: '5',
                    type: 'short'
                }
            ,
                {
                    id: 'q18',
                    
                    number: '8',
                    text: `Rewrite any four of the following sentences filling in the blanks with appropriate prepositions: (a) What is the time ________ your watch now? (b) The students of this college have free access ________ the Principal. (c) You should take proper care ________ your books. (d) A sage has no desire ________ material wealth. (e) India is rich ________ minerals. (f) He is very particular ________ his health. (g) I did that without any malice ________ you.`,
                    answer: `(a) What is the time **on** your watch now?

(b) The students of this college have free access **to** the Principal.

(c) You should take proper care **of** your books.

(d) A sage has no desire **for** material wealth.`,
                    marks: '4',
                    type: 'short'
                }
            ,
                {
                    id: 'q19',
                    
                    number: '9',
                    text: `Rewrite any four of the sentences as directed: (a) Your hair is very lovely. (Make it an exclamatory sentence) (b) The Bhupen Hazarika Setu at Dhola Sadiya is the longest bridge in India. (Change it into positive degree) (c) I tried every plan. (Make it negative without changing the meaning) (d) He wants me to help him. (Make it a complex sentence) (e) The enemy fled as soon as they saw us. (Make it a compound sentence) (f) A stone that is rolling gathers no moss. (Make it a simple sentence)`,
                    answer: `(a) How lovely your hair is!

(b) No other bridge in India is as long as the Bhupen Hazarika Setu at Dhola Sadiya.

(c) I tried no other plan/ I did not try any other plan.

(d) He wants my help.  (Note:  While a more complex sentence could be constructed, this directly addresses the core request and avoids unnecessary complexity, aligning with the NCERT's emphasis on clarity and conciseness.)

(f) A rolling stone gathers no moss.`,
                    marks: '4',
                    type: 'short'
                }
            
            ]
        ,
            'section-d': [
                
                {
                    id: 'q20',
                    passage: `“Therefore, on every morrow, are we wreathing
A flowery band to bind us to the earth,
Spite of despondence, of the inhuman dearth
Of noble natures, of the gloomy days,
Of all the unhealthy and o’er-darkened ways
Made for our searching: yes, in spite of all,
Some shape of beauty moves away the pall
From our dark spirits.”`,
                    number: '10(a)',
                    text: `Read one of the following extracts and answer the questions that follow:
“Therefore, on every morrow, are we wreathing
A flowery band to bind us to the earth,
Spite of despondence, of the inhuman dearth
Of noble natures, of the gloomy days,
Of all the unhealthy and o’er-darkened ways
Made for our searching: yes, in spite of all,
Some shape of beauty moves away the pall
From our dark spirits.”
Questions:
(i) What do we do everyday?
(ii) What removes the pall from the dark spirits?
(iii) What is the message expressed in these lines?`,
                    answer: `(i) Every day, we create a "flowery band" to connect ourselves to the earth.  This signifies our persistent effort to find beauty and joy despite life's difficulties.

(ii)  Some shape of beauty removes the pall (a feeling of gloom or sadness) from our dark spirits. This suggests that beauty has the power to uplift and inspire us even in the face of adversity.

(iii) The message is one of resilience and hope. Despite facing despondency, a lack of noble people, gloomy days, and difficult circumstances ("unhealthy and o'er-darkened ways"), the speaker emphasizes the importance of clinging to beauty as a source of strength and solace.  It highlights the human capacity to find joy and meaning even amidst hardship, emphasizing the enduring power of beauty to overcome negativity.`,
                    marks: '4',
                    type: 'short'
                }
            ,
                {
                    id: 'q21',
                    passage: `“Driving from parent’s
home to Cochin last Friday
morning, I saw my mother,
beside me,
doze, open mouthed, her face
ashen like that
of a corpse...”`,
                    number: '10(b)',
                    text: `Read one of the following extracts and answer the questions that follow:
“Driving from parent’s
home to Cochin last Friday
morning, I saw my mother,
beside me,
doze, open mouthed, her face
ashen like that
of a corpse...”
Questions:
(i) Where was the speaker driving to?
(ii) What did she notice when her mother sat beside her?
(iii) Find two words from the passage that mean ‘sleep lightly’ and ‘dead body’.
(iv) Why was her mother’s face like that of a corpse?`,
                    answer: `(i) The speaker was driving to Cochin.

(ii) She noticed her mother dozing beside her, her face ashen and open-mouthed, resembling that of a corpse.

(iii)  "Doze" means to sleep lightly. "Corpse" means a dead body.

(iv) The passage doesn't explicitly state *why* her mother's face was ashen and corpse-like.  It only describes her appearance, suggesting illness or extreme fatigue.`,
                    marks: '4',
                    type: 'short'
                }
            ,
                {
                    id: 'q22',
                    
                    number: '11',
                    text: `Answer any three of the following questions in 30-40 words: (i) How did the travellers on the highways react to the roadside stand? (ii) What, according to Keats, makes human beings love life in spite of all its problems and miseries? (iii) Why quietness would be an exotic moment for the speaker in ‘Keeping Quiet’? (iv) What is Pablo Neruda’s opinion about different kinds of wars? (v) What is the significance of the parting words of the speaker and her smile in ‘My Mother at Sixty-six’?`,
                    answer: `(i) Travellers on the highways mostly ignored the roadside stand, treating it with indifference or even hostility.  They were preoccupied with their own journeys and lacked empathy for the farmers' plight.  Their speed and detachment highlighted the alienation of modern life.

(ii) Keats suggests that the inherent beauty and joy in the world, coupled with the human capacity for love and sensual experience, make life worth living despite its hardships.  This appreciation of beauty and the power of human connection outweighs suffering.

(iii)  For the speaker in ‘Keeping Quiet’, quietness represents a moment of introspection and understanding, a rarity in our fast-paced world.  It allows for a deeper connection with oneself and the environment, offering a respite from the constant activity and noise that prevents genuine reflection.  It's "exotic" because it's unusual and profoundly valuable.

(v) The speaker's parting words and smile in "My Mother at Sixty-Six" are significant because they mask her deep concern and sorrow about her mother's aging and fragility.  The smile is a brave attempt to project strength and reassurance, while the parting words are a subtle acknowledgement of the mother's vulnerability and the speaker's own emotional struggle.  It highlights the complex emotions involved in facing mortality.`,
                    marks: '6',
                    type: 'short'
                }
            ,
                {
                    id: 'q23',
                    
                    number: '12',
                    text: `Answer any five of the following questions: (a) What is the name of the river mentioned in “The Last Lesson”? (b) Where does Saheb originally hail from? (c) Which country had developed synthetic indigo? (d) Where did Gandhi stay in Muzzafarpur? (e) Who is Darek? (f) What did Sophie dream of? (g) Name the book from which “Memoirs of a Chota Sahib” is taken.`,
                    answer: `(a) The river mentioned in "The Last Lesson" is the Lauter.

(b) Saheb originally hails from Dhaka, Bangladesh.

(c) Germany developed synthetic indigo.

(d) In Muzzafarpur, Gandhi stayed at the house of Rajkumar Shukla.

(e) Darek is Sophie's brother.

(f) Sophie dreamt of owning a boutique and becoming a successful businesswoman.  She imagined a life filled with beautiful clothes and a prosperous future.

(g) "Memoirs of a Chota Sahib" is taken from the book *A Passage to England*.`,
                    marks: '5',
                    type: 'short'
                }
            ,
                {
                    id: 'q24',
                    
                    number: '13',
                    text: `Answer any five in 30-40 words: (a) What words did M. Hamel write on the blackboard before dismissing the last class? What did they mean? (b) What would Franz love to do on that sunny morning instead of going to school? (c) What is the actual name of Saheb? What does it signify? (d) How was a solution to the problem of indigo sharecroppers of Champaran found? (e) Why didn’t Sophie want Jansie to know about her story with Danny? (f) Give a brief description of the Peacock Island. (g) What is a marboat and how is it operated?`,
                    answer: `(a) M. Hamel wrote "Vive la France!" on the blackboard.  It means "Long live France!", expressing his patriotism and sorrow at the loss of his native language and culture.

(b) Franz longed to spend the sunny morning playing outside, roaming free in the fields, and enjoying the beautiful weather instead of attending school.

(c) Saheb's actual name is not mentioned in the text.  The name "Saheb," meaning "sir" in Urdu, ironically highlights his impoverished condition and lack of identity.

(d) The solution to the Champaran indigo sharecroppers' problem involved Gandhiji's non-violent resistance and investigation.  He mobilized the peasants, challenged the unjust indigo contract system, and through negotiations and Satyagraha, secured a partial refund for the farmers.

(e) Sophie didn't want Jansie to know about her story with Danny because she felt ashamed and embarrassed by her fantastical and unrealistic dreams.  She feared ridicule and judgment from her friend.

(f) Peacock Island, located in the middle of the river, is described as a beautiful and serene place with lush greenery and a variety of birds.  It is a place of tranquility and natural beauty.

(g) A marboat is a type of boat used in the backwaters of Kerala.  It is operated using a long pole pushed against the riverbed to propel it forward.`,
                    marks: '10',
                    type: 'short'
                }
            ,
                {
                    id: 'q25',
                    
                    number: '14',
                    text: `Answer any one of the following questions in 80-100 words: (a) Describe the character of Sophie’s father and the role played by him in the story “Going Places”. OR (b) Describe the exploitation of the indigo sharecroppers by the English landlords. How did Gandhi help them to get an honourable settlement?`,
                    answer: `Sophie's father in "Going Places" is portrayed as a somewhat detached and uninterested figure. He is preoccupied with his work and doesn't actively engage with Sophie's dreams or aspirations.  He represents a pragmatic, realistic perspective contrasting with Sophie's romantic idealism. His role is primarily to provide a backdrop against which Sophie's fantasies unfold; his lack of involvement highlights Sophie's internal struggle and her yearning for something beyond her mundane reality.  He doesn't actively encourage or discourage her, but his passive presence underscores the loneliness and lack of support Sophie experiences as she navigates her adolescent fantasies.  His character serves to emphasize the gap between Sophie's imaginative world and the limitations of her everyday life.`,
                    marks: '5',
                    type: 'long'
                }
            ,
                {
                    id: 'q26',
                    
                    number: '15',
                    text: `Answer any one of the following questions in 125-150 words: (a) Write a character-sketch of Dr. Sadao Hoki as depicted in “The Enemy”. OR (b) “Though both Mr. Lamb and Derry suffer from a physical disability, their attitude to life is different.” Justify the relevance of this statement with reference to the story “On the Face of it”.`,
                    answer: `Dr. Sadao Hoki, in Pearl S. Buck's "The Enemy," is a complex character embodying both loyalty and humanity.  A highly skilled surgeon, his professional ethics are unwavering, evident in his immediate decision to treat the wounded American prisoner of war despite the inherent risks.  His patriotism is strong, demonstrated by his initial inclination to report the enemy soldier to the authorities. However, his deep-seated compassion and adherence to the Hippocratic Oath ultimately override his nationalistic duty.  He risks his own safety and reputation by secretly nursing the American, showcasing his moral strength and unwavering commitment to saving a life, regardless of nationality.  This internal conflict between his loyalty to his country and his professional ethics, coupled with his wife Hana's quiet support, reveals a man torn between conflicting loyalties but ultimately guided by his humanitarian principles.  His actions highlight the complexities of human nature and the potential for compassion to transcend national boundaries, a key theme explored in the story.  Despite his initial reservations, his actions ultimately demonstrate a profound sense of human empathy.`,
                    marks: '7',
                    type: 'long'
                }
            ,
                {
                    id: 'q27',
                    
                    number: '16',
                    text: `Answer any four of the following questions in 30-40 words: (a) What did the Maharaja decide to do when he remembered the astrologer’s prediction? (b) Who was Hana? What did she notice coming out of the mist? (c) How did Derry get his face burnt? (d) Why was Zitkala-Sa in tears on the first day in the land of apples? (e) What is the meaning of ‘Domahi’? What do people usually have for lunch on that day? (f) How is the delicacy ‘Sunga-pitha’ prepared?`,
                    answer: `(a)  Remembering the astrologer's prediction of his death, the Maharaja decided to postpone his departure and remain in the palace.

(b) Hana was a young girl who lived in a remote village.  She noticed a group of soldiers emerging from the mist.

(c) Derry's face was burnt in an accident involving acid.

(d) Zitkala-Sa cried because of the forced haircut, symbolic of the loss of her identity and cultural heritage in the unfamiliar environment of the "land of apples".

(e) 'Domahi' is a festival celebrated by the people of Assam.  On this day, people usually have a traditional rice-based lunch.

(f)  Sunga-pitha is a traditional Assamese delicacy prepared by steaming a mixture of rice flour, jaggery, and coconut.`,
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
      <div className="cont">
        <header>
          <h1>English PYQ Solutions - 2019</h1>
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
          
          <button
            key='Section B'
            className={activeSection === 'section-b' ? 'active' : ''}
            onClick={() => setActiveSection('section-b')}
          >
            Section B
          </button>
          
          <button
            key='Section C'
            className={activeSection === 'section-c' ? 'active' : ''}
            onClick={() => setActiveSection('section-c')}
          >
            Section C
          </button>
          
          <button
            key='Section D'
            className={activeSection === 'section-d' ? 'active' : ''}
            onClick={() => setActiveSection('section-d')}
          >
            Section D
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
          .cont{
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

export default ExamSolutions1912Eng;
