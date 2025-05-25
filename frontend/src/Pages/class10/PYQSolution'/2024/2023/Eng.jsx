import React, { useState } from 'react';

const ExamSolutions2310Eng = () => {
  const [expandedQuestions, setExpandedQuestions] = useState({});
  const [activeSection, setActiveSection] = useState('section--a');
  const [searchTerm, setSearchTerm] = useState('');

  const toggleQuestion = (questionId) => {
    setExpandedQuestions(prev => ({
      ...prev,
      [questionId]: !prev[questionId]
    }));
  };

  const toggleAllQuestions = (expand) => {
    const allQuestionIds = ['q1','q2','q3','q4','q5','q6','q7','q8','q9','q10','q11','q12','q13','q14','q15','q16','q17','q18','q19','q20','q21','q22','q23','q24','q25','q26','q27','q28','q29','q30','q31','q32','q33','q34','q35','q36','q37','q38','q39','q40','q41','q42','q43','q44','q45','q46','q47','q48','q49','q50','q51','q52','q53','q54','q55','q56','q57','q58','q59','q60','q61','q62','q63','q64','q65','q66','q67','q68','q69','q70','q71','q72','q73','q74'];
    const newState = {};
    allQuestionIds.forEach(id => {
      newState[id] = expand;
    });
    setExpandedQuestions(newState);
  };

  const questions = {
    
            'section--a': [
                
                {
                    id: 'q1',
                    
                    number: '1(i)',
                    text: `“A plague of locusts would have left more than this ....” What does the underlined word mean?`,
                    answer: `A large number; a swarm.`,
                    marks: '1',
                    type: 'mcq'
                }
            ,
                {
                    id: 'q2',
                    
                    number: '1(ii)',
                    text: `“The postmaster — a fat, amiable fellow — also broke out laughing —”. Choose from below the word that is same in meaning as ‘amiable’ —`,
                    answer: `Friendly`,
                    marks: '1',
                    type: 'mcq'
                }
            ,
                {
                    id: 'q3',
                    
                    number: '1(iii)',
                    text: `Apartheid is a political system that separates people according to their`,
                    answer: `race.`,
                    marks: '1',
                    type: 'mcq'
                }
            ,
                {
                    id: 'q4',
                    
                    number: '1(iv)',
                    text: `In life, every man has twin obligations — what is another word for ‘obligations’?`,
                    answer: `Responsibilities.`,
                    marks: '1',
                    type: 'mcq'
                }
            ,
                {
                    id: 'q5',
                    
                    number: '1(v)',
                    text: `‘Between Mysore and the coastal town of ______ sits a piece of heaven.’`,
                    answer: `Mangalore`,
                    marks: '1',
                    type: 'mcq'
                }
            ,
                {
                    id: 'q6',
                    
                    number: '1(vi)',
                    text: `Lencho hoped for help from:`,
                    answer: `God.`,
                    marks: '1',
                    type: 'mcq'
                }
            ,
                {
                    id: 'q7',
                    
                    number: '1(vii)',
                    text: `______ has the largest concentration of tea plantations in the world.`,
                    answer: `India`,
                    marks: '1',
                    type: 'mcq'
                }
            ,
                {
                    id: 'q8',
                    
                    number: '1(viii)',
                    text: `Tea was first drunk in ___.`,
                    answer: `China.`,
                    marks: '1',
                    type: 'mcq'
                }
            ,
                {
                    id: 'q9',
                    
                    number: '1(ix)',
                    text: `Despite having a strong desire, what did Valli resist in the fair to save for the bus fare?`,
                    answer: `Despite her strong desire, Valli resisted the temptation of buying anything at the fair to save money for her bus fare.`,
                    marks: '1',
                    type: 'mcq'
                }
            ,
                {
                    id: 'q10',
                    
                    number: '1(x)',
                    text: `For Valli, the most fascinating thing to watch was`,
                    answer: `The bus journey itself.`,
                    marks: '1',
                    type: 'mcq'
                }
            ,
                {
                    id: 'q11',
                    
                    number: '2(i)',
                    text: `The captured tiger is stalking in`,
                    answer: `the jungle.`,
                    marks: '1',
                    type: 'mcq'
                }
            ,
                {
                    id: 'q12',
                    
                    number: '2(ii)',
                    text: `Chocolate was harmful for Amanda’s`,
                    answer: `Health.`,
                    marks: '1',
                    type: 'mcq'
                }
            ,
                {
                    id: 'q13',
                    
                    number: '2(iii)',
                    text: `The word ‘rigid’ means`,
                    answer: `Inflexible or unyielding.`,
                    marks: '1',
                    type: 'mcq'
                }
            ,
                {
                    id: 'q14',
                    
                    number: '2(iv)',
                    text: `Custard was the name of a`,
                    answer: `a dog.`,
                    marks: '1',
                    type: 'mcq'
                }
            ,
                {
                    id: 'q15',
                    
                    number: '2(v)',
                    text: `The world, as mentioned in ‘The Ball Poem’, is one of`,
                    answer: `cruelty and indifference.`,
                    marks: '1',
                    type: 'mcq'
                }
            ,
                {
                    id: 'q16',
                    
                    number: '2(vi)',
                    text: `Griffin was a ______.`,
                    answer: `Scientist.`,
                    marks: '1',
                    type: 'mcq'
                }
            ,
                {
                    id: 'q17',
                    
                    number: '2(vii)',
                    text: `The speaker in ‘The Hack Driver’ was sent to a town ______ miles away in the country.`,
                    answer: `Thirty.`,
                    marks: '1',
                    type: 'mcq'
                }
            ,
                {
                    id: 'q18',
                    
                    number: '2(viii)',
                    text: `Max was like a ______, according to the author of ‘The Midnight Visitor’.`,
                    answer: `A shadow.`,
                    marks: '1',
                    type: 'mcq'
                }
            ,
                {
                    id: 'q19',
                    
                    number: '2(ix)',
                    text: `Mandela’s country is rich in ______.`,
                    answer: `Minerals`,
                    marks: '1',
                    type: 'mcq'
                }
            ,
                {
                    id: 'q20',
                    
                    number: '2(x)',
                    text: `The main crop of Coorg is`,
                    answer: `Coffee`,
                    marks: '1',
                    type: 'mcq'
                }
            ,
                {
                    id: 'q21',
                    
                    number: '3(i)',
                    text: `What is Coorg home to?`,
                    answer: `Coorg is home to coffee plantations.`,
                    marks: '1',
                    type: 'short'
                }
            ,
                {
                    id: 'q22',
                    
                    number: '3(ii)',
                    text: `Name the tea garden where Pranjol’s father was posted as a manager.`,
                    answer: `The tea garden where Pranjol's father was posted as a manager was the Cachar tea estate.`,
                    marks: '1',
                    type: 'short'
                }
            ,
                {
                    id: 'q23',
                    
                    number: '3(iii)',
                    text: `“….there it is in water”. What does ‘it’ refer to here? (‘The Ball Poem’)`,
                    answer: `The ball.`,
                    marks: '1',
                    type: 'short'
                }
            ,
                {
                    id: 'q24',
                    
                    number: '3(iv)',
                    text: `Who is the poet of the poem ‘Animals’?`,
                    answer: `The poet of the poem 'Animals' is Walt Whitman.`,
                    marks: '1',
                    type: 'short'
                }
            ,
                {
                    id: 'q25',
                    
                    number: '3(v)',
                    text: `In the first stanza of the poem ‘Amanda’, what is Amanda told not to do?`,
                    answer: `In the first stanza of ‘Amanda’, Amanda is told not to frown.`,
                    marks: '1',
                    type: 'short'
                }
            ,
                {
                    id: 'q26',
                    
                    number: '3(vi)',
                    text: `Which place was known as the centre of the theatre world? (‘Foot Prints without Feet’)`,
                    answer: `London.`,
                    marks: '1',
                    type: 'short'
                }
            ,
                {
                    id: 'q27',
                    
                    number: '3(vii)',
                    text: `Who was following Ausable in the corridor of the French hotel?`,
                    answer: `Max.`,
                    marks: '1',
                    type: 'short'
                }
            ,
                {
                    id: 'q28',
                    
                    number: '3(viii)',
                    text: `What was people’s opinion about Horace Danby?`,
                    answer: `People considered Horace Danby a respectable and trustworthy member of society, known for his impeccable character and refined tastes.`,
                    marks: '1',
                    type: 'short'
                }
            ,
                {
                    id: 'q29',
                    
                    number: '3(ix)',
                    text: `Why is the boy in ‘The Ball Poem’ upset?`,
                    answer: `The boy is upset because he has lost his ball, something precious and integral to his childhood joy.`,
                    marks: '1',
                    type: 'short'
                }
            ,
                {
                    id: 'q30',
                    
                    number: '3(x)',
                    text: `Why would the poet like to turn and live with the animals?`,
                    answer: `The poet desires to live with animals to escape the complexities and hypocrisies of human society, finding solace in their natural simplicity and freedom from deceit.`,
                    marks: '1',
                    type: 'short'
                }
            ,
                {
                    id: 'q31',
                    passage: `PART-A`,
                    number: '4(i)',
                    text: `Put the cup ______ the dish.`,
                    answer: `on`,
                    marks: '1',
                    type: 'mcq'
                }
            ,
                {
                    id: 'q32',
                    passage: `PART-A`,
                    number: '4(ii)',
                    text: `The cows are ______ the field.`,
                    answer: `in`,
                    marks: '1',
                    type: 'mcq'
                }
            ,
                {
                    id: 'q33',
                    passage: `PART-A`,
                    number: '4(iii)',
                    text: `Lila lives ______ her parents.`,
                    answer: `with`,
                    marks: '1',
                    type: 'mcq'
                }
            ,
                {
                    id: 'q34',
                    passage: `PART-A`,
                    number: '4(iv)',
                    text: `He is fond ______ reading novels.`,
                    answer: `of`,
                    marks: '1',
                    type: 'mcq'
                }
            ,
                {
                    id: 'q35',
                    passage: `PART-A`,
                    number: '4(v)',
                    text: `This shop deals ______ stationery.`,
                    answer: `in`,
                    marks: '1',
                    type: 'mcq'
                }
            ,
                {
                    id: 'q36',
                    passage: `PART -B`,
                    number: '4(vi)',
                    text: `My friend is ______ M.A. in English.`,
                    answer: `an`,
                    marks: '1',
                    type: 'mcq'
                }
            ,
                {
                    id: 'q37',
                    passage: `PART -B`,
                    number: '4(vii)',
                    text: `______ book you have mentioned is out-of-print.`,
                    answer: `The book *India: A History* by Romila Thapar.`,
                    marks: '1',
                    type: 'mcq'
                }
            ,
                {
                    id: 'q38',
                    passage: `PART -B`,
                    number: '4(viii)',
                    text: `Kindness is ______ great virtue.`,
                    answer: `a`,
                    marks: '1',
                    type: 'mcq'
                }
            ,
                {
                    id: 'q39',
                    passage: `PART -B`,
                    number: '4(ix)',
                    text: `The Taj Mahal is one of the wonders of the world.`,
                    answer: `The Taj Mahal, a mausoleum built by Mughal emperor Shah Jahan in memory of his wife Mumtaz Mahal, exemplifies Mughal architecture's fusion of Persian, Indian, and Islamic styles.  Its white marble structure, intricate inlay work, and symmetrical design showcase the pinnacle of craftsmanship during that era.`,
                    marks: '1',
                    type: 'mcq'
                }
            ,
                {
                    id: 'q40',
                    passage: `PART -B`,
                    number: '4(x)',
                    text: `Is there ______ sugar in the pot?`,
                    answer: `any`,
                    marks: '1',
                    type: 'mcq'
                }
            ,
                {
                    id: 'q41',
                    
                    number: '5(i)',
                    text: `Whom did you call? (Change into Passive)`,
                    answer: `Whom was called by you?`,
                    marks: '1',
                    type: 'transformation'
                }
            ,
                {
                    id: 'q42',
                    
                    number: '5(ii)',
                    text: `Ben was not broken by the boy. (Change into Active)`,
                    answer: `The boy did not break Ben.`,
                    marks: '1',
                    type: 'transformation'
                }
            ,
                {
                    id: 'q43',
                    
                    number: '5(iii)',
                    text: `Shillong is colder than Simla. (Rewrite in Positive degree)`,
                    answer: `Simla is not as cold as Shillong.`,
                    marks: '1',
                    type: 'transformation'
                }
            ,
                {
                    id: 'q44',
                    
                    number: '5(iv)',
                    text: `He said, “I can do it.” (Change into Indirect)`,
                    answer: `He said that he could do it.`,
                    marks: '1',
                    type: 'transformation'
                }
            ,
                {
                    id: 'q45',
                    
                    number: '5(v)',
                    text: `Rina asked him politely not to go home then. (Change into Direct)`,
                    answer: `Rina politely said, "Don't go home now."`,
                    marks: '1',
                    type: 'transformation'
                }
            ,
                {
                    id: 'q46',
                    
                    number: '6(i)',
                    text: `What were Lencho’s feelings after the hailstorm was over?`,
                    answer: `After the hailstorm, Lencho felt devastated.  His field, his only source of livelihood, was completely destroyed.  He was filled with despair and grief, seeing his hopes for a good harvest shattered.`,
                    marks: '2',
                    type: 'short'
                }
            ,
                {
                    id: 'q47',
                    
                    number: '6(ii)',
                    text: `Why does the postmaster send money to Lencho?`,
                    answer: `The postmaster, moved by Lencho's faith and his desperate need, sends money to him.  He is impressed by Lencho's simple, unwavering belief in God and feels compelled to help, even though he cannot fulfill Lencho's request completely.`,
                    marks: '2',
                    type: 'short'
                }
            ,
                {
                    id: 'q48',
                    
                    number: '6(iii)',
                    text: `What is courage according to Mandela?`,
                    answer: `According to Mandela, courage is not the absence of fear, but the triumph over it.  It is the ability to rise above fear and act despite it.`,
                    marks: '2',
                    type: 'short'
                }
            ,
                {
                    id: 'q49',
                    
                    number: '6(iv)',
                    text: `Mention a few adventure sports that one can enjoy at Coorg.`,
                    answer: `Coorg offers trekking through its lush forests and hills.  White water rafting in its rivers is also popular.`,
                    marks: '2',
                    type: 'short'
                }
            ,
                {
                    id: 'q50',
                    
                    number: '6(v)',
                    text: `Explain the expression ‘quiet rage’ in the context of the poem ‘A Tiger in the Zoo’.`,
                    answer: `In Leslie Norris's "A Tiger in the Zoo," 'quiet rage' refers to the tiger's suppressed fury and frustration at its confinement.  It's not an outward, violent anger, but a simmering resentment born from the stark contrast between its natural, powerful self and its caged reality.  The tiger's powerful instincts are thwarted, leading to a contained, internalized anger.`,
                    marks: '2',
                    type: 'short'
                }
            ,
                {
                    id: 'q51',
                    
                    number: '6(vi)',
                    text: `What kind of person was the bus conductor? How did he address Valli?`,
                    answer: `The bus conductor was a kind and helpful person. He addressed Valli respectfully, using the Tamil word "Amma," which means "mother."`,
                    marks: '2',
                    type: 'short'
                }
            ,
                {
                    id: 'q52',
                    
                    number: '6(vii)',
                    text: `Why did Rajvir prefer to look out of the train window instead of reading?`,
                    answer: `Rajvir preferred looking out of the train window because the changing landscape fascinated him more than reading.  The sights outside offered a dynamic and engaging experience, unlike the static nature of a book.`,
                    marks: '2',
                    type: 'short'
                }
            ,
                {
                    id: 'q53',
                    
                    number: '6(viii)',
                    text: `Name the pets that Belinda had besides the dragon.`,
                    answer: `Besides the dragon, Belinda had a cat and a dog.`,
                    marks: '2',
                    type: 'short'
                }
            ,
                {
                    id: 'q54',
                    
                    number: '7(i)',
                    text: `Narrate how Ausable managed to make Max believe that there was a balcony attached to his room.`,
                    answer: `Ausable, a secret agent in "The Midnight Visitor" by  R. K. Narayan, cleverly convinced Max that his hotel room had a balcony.  He did this by confidently pointing towards a non-existent balcony, describing its features with such conviction that Max, already nervous and under pressure, readily believed him.  Ausable further reinforced his deception by mentioning the "balcony" as a common feature of the hotel, and by casually mentioning the sounds of the city below, which Max interpreted as coming from the "balcony".  This masterful manipulation of Max's perception, combined with Ausable's calm demeanor, successfully diverted Max's attention and allowed Ausable to gain the upper hand.`,
                    marks: '4',
                    type: 'long'
                }
            ,
                {
                    id: 'q55',
                    
                    number: '7(ii)',
                    text: `What led Horace Danby to break open the safe containing jewellery at Shot-over Grange?`,
                    answer: `Horace Danby's meticulous planning and confidence in his abilities, fueled by his desire to acquire a specific first edition of a book, led him to break open the safe at Shot-over Grange.  He believed his expertise and the seemingly foolproof nature of his plan guaranteed success, overriding any moral reservations.  His ambition, rather than any immediate financial need, was the primary motivator.`,
                    marks: '4',
                    type: 'long'
                }
            ,
                {
                    id: 'q56',
                    
                    number: '7(iii)',
                    text: `Describe, after the narrator in ‘The Hack Driver’, the character of Bill.`,
                    answer: `Bill, as described by the narrator in ‘The Hack Driver’, is a shrewd and cunning individual.  He is presented as a seemingly simple hack driver, but possesses a sharp mind and remarkable ability to manipulate situations to his advantage.  His initial seeming innocence and helpfulness mask a calculating nature, evident in his clever manipulation of the narrator's situation and his ability to extract a higher fare.  He is resourceful, using his knowledge of the local area and his understanding of human psychology to achieve his goals.  His character highlights the complexities of human nature and the deceptive appearances that can mask underlying motivations.`,
                    marks: '4',
                    type: 'long'
                }
            ,
                {
                    id: 'q57',
                    
                    number: '7(iv)',
                    text: `Write about any one incident which proves that Griffin was a lawless person.`,
                    answer: `Griffin's invisibility, while not inherently lawless, enabled his numerous criminal acts.  One clear example is his theft from the shop in the village.  He entered the shop unseen, took what he wanted, and left without paying, demonstrating a blatant disregard for the law and property rights. This act of theft, facilitated by his invisibility, highlights his lawless nature and his willingness to exploit his unique ability for personal gain, regardless of the legal consequences.`,
                    marks: '4',
                    type: 'long'
                }
            ,
                {
                    id: 'q58',
                    
                    number: '8(i)',
                    text: `Science in Daily Life`,
                    answer: `Science plays a crucial role in our daily lives, impacting various aspects from health and hygiene to communication and transportation.  We utilize scientific principles unknowingly in numerous everyday activities. For instance, cooking involves chemical changes like oxidation and reduction, while washing clothes utilizes the principles of surface tension and detergents' action.  Modern technologies like smartphones, computers, and the internet are all products of scientific advancements, revolutionizing communication and information access.  Medical science provides us with vaccines, antibiotics, and diagnostic tools, significantly improving healthcare and lifespan.  Furthermore, advancements in agricultural science have led to increased food production through the use of fertilizers, pesticides, and improved crop varieties.  Even seemingly simple tasks like using electricity or driving a vehicle rely on scientific understanding and engineering.  The development of sustainable energy sources and environmentally friendly technologies is also a crucial area where science is continuously striving to improve our quality of life while minimizing environmental impact.  In essence, science is interwoven into the fabric of our daily existence, making it an indispensable part of modern life.`,
                    marks: '10',
                    type: 'essay'
                }
            ,
                {
                    id: 'q59',
                    
                    number: '8(ii)',
                    text: `A Rainy Day`,
                    answer: `The poem "A Rainy Day" by Ruskin Bond depicts the simple joys and quiet contemplation found in observing nature during rainfall.  The speaker finds pleasure in the sights and sounds of the rain – the patter on the roof, the glistening leaves, and the overall atmosphere of peace and tranquility.  The poem subtly contrasts the indoor stillness with the vibrant activity of the rain outside, creating a sense of peaceful isolation.  The imagery used, such as "the world is a quiet place," and the description of the rain's rhythm, effectively conveys the speaker's contentment and appreciation for the beauty of a rainy day.  The poem's simplicity and evocative language highlight the power of observation and the beauty found in everyday moments, reflecting a theme of finding joy in simple things, a common thread in many NCERT poems.  The poem's structure, with its short stanzas and straightforward language, contributes to its overall effect of calm and reflection.  The use of sensory details, appealing to the senses of sight and sound, immerses the reader in the experience of a rainy day.  The poem's overall tone is one of peaceful contentment and appreciation for the natural world, aligning with the NCERT's emphasis on appreciating nature and finding beauty in simplicity.`,
                    marks: '10',
                    type: 'essay'
                }
            ,
                {
                    id: 'q60',
                    
                    number: '8',
                    text: `Develop a short story with the following hints. Give a suitable title.
Two cats steal a cake — they quarrel over their share — they ask a monkey for making two equal divisions of the cake — cats are deceived.`,
                    answer: `The Two Greedy Cats and the Clever Monkey

Two mischievous cats, Mittens and Whiskers, spotted a delicious cake left unattended on a windowsill.  Driven by their insatiable hunger, they stealthily snatched the cake and scurried away to a quiet corner.  However, their joy was short-lived. A fierce quarrel erupted as they argued over who deserved the larger piece.  Their hisses and growls attracted the attention of a sly monkey, Miko, known for his cunning.  Seeing their predicament, Miko offered his services as an arbitrator, promising to divide the cake fairly.

Trusting Miko's seemingly impartial nature, the cats agreed. Miko, however, had other plans. He cleverly divided the cake into two unequal parts, one significantly larger than the other.  He then, with a mischievous grin, ate the larger portion, claiming it was his fee for the service.  He then presented the remaining, smaller piece to the bewildered cats, declaring it to be their equal shares.  Realizing they had been tricked, Mittens and Whiskers were left with nothing but regret and a much smaller piece of cake than they had initially hoped for.  Their greed and lack of foresight had led to their deception, highlighting the importance of careful consideration and trust in others.  The story teaches a valuable lesson about the dangers of unchecked greed and the importance of critical thinking before accepting help from others, especially those known for their cunning.`,
                    marks: '10',
                    type: 'story'
                }
            ,
                {
                    id: 'q61',
                    
                    number: '9',
                    text: `Write a letter to your friend inviting him/her to your place during the summer vacation.`,
                    answer: `14, Green Street,
New Delhi.
10th July, 2024

Dear Rohan,

How are you? Summer vacation is finally here! I'm writing to invite you to spend a week at my place. We can have so much fun together. We can play cricket in the park, visit the National Museum, and even try out some new recipes in the kitchen.  I'm planning to read some of the books we discussed, like the ones by Ruskin Bond, and we can share our thoughts.  It would be great to catch up and have some quality time together.  Let me know if you can make it.

Your friend,
Rajan.`,
                    marks: '3',
                    type: 'letter'
                }
            ,
                {
                    id: 'q62',
                    
                    number: '9',
                    text: `Use the following information to write a Report on the Prize Distribution ceremony of your school.
Date: Monday, 15th March
Time: 11 am
Place: School Auditorium
President of the function: Headmaster of the school
Details of the event: Recitations, Singing of the School Anthem, Songs by school students, Annual Report by the Headmaster, Distribution of prizes, Address by the Chief Guest, President’s Address, Vote of Thanks by the School Monitor.`,
                    answer: `The annual prize distribution ceremony of our school was held on Monday, 15th March, at 11 am in the school auditorium.  The Headmaster presided over the function. The programme commenced with recitations and singing of the school anthem, followed by melodious songs presented by school students.  The Headmaster then presented the annual report, highlighting the school's achievements throughout the year.  This was followed by the distribution of prizes to deserving students. The Chief Guest addressed the gathering, inspiring students with motivational words. The Headmaster delivered the presidential address, and the School Monitor expressed the vote of thanks, concluding the ceremony.`,
                    marks: '3',
                    type: 'report'
                }
            ,
                {
                    id: 'q63',
                    passage: `The theory of Arab origin draws support from the long, black coat with an embroidered waist-belt worn by the Kodavus. Known as Kuppia, it resembles the Kuffia worn by the Arabs and the Kurds.
Coorgi homes have a tradition of hospitality, and they are more than willing to recount numerous tales of valour related to their sons and fathers. The Coorg Regiment is one of the most decorated in the Indian Army and the first Chief of the Indian Army, General Cariappa, was a Coorgi. Even now Kodavus are the only people in India permitted to carry firearms without a license.
The river Kaveri obtains its water from the hills and forests of Coorg.`,
                    number: '10(i)(a)',
                    text: `Where does Kaveri get its water from?`,
                    answer: `The Kaveri river gets its water from the hills and forests of Coorg.`,
                    marks: '1',
                    type: 'short'
                }
            ,
                {
                    id: 'q64',
                    passage: `The theory of Arab origin draws support from the long, black coat with an embroidered waist-belt worn by the Kodavus. Known as Kuppia, it resembles the Kuffia worn by the Arabs and the Kurds.
Coorgi homes have a tradition of hospitality, and they are more than willing to recount numerous tales of valour related to their sons and fathers. The Coorg Regiment is one of the most decorated in the Indian Army and the first Chief of the Indian Army, General Cariappa, was a Coorgi. Even now Kodavus are the only people in India permitted to carry firearms without a license.
The river Kaveri obtains its water from the hills and forests of Coorg.`,
                    number: '10(i)(b)',
                    text: `Who was the first Chief of the Indian Army?`,
                    answer: `General Cariappa.`,
                    marks: '1',
                    type: 'short'
                }
            ,
                {
                    id: 'q65',
                    passage: `The theory of Arab origin draws support from the long, black coat with an embroidered waist-belt worn by the Kodavus. Known as Kuppia, it resembles the Kuffia worn by the Arabs and the Kurds.
Coorgi homes have a tradition of hospitality, and they are more than willing to recount numerous tales of valour related to their sons and fathers. The Coorg Regiment is one of the most decorated in the Indian Army and the first Chief of the Indian Army, General Cariappa, was a Coorgi. Even now Kodavus are the only people in India permitted to carry firearms without a license.
The river Kaveri obtains its water from the hills and forests of Coorg.`,
                    number: '10(i)(c)',
                    text: `Write briefly about the valour of the people from Coorg.`,
                    answer: `The Coorgis are renowned for their valour.  The Coorg Regiment is one of the most decorated in the Indian Army, and General Cariappa, the first Chief of the Indian Army, was a Coorgi.  This highlights their long history of military prowess and contribution to national defence.`,
                    marks: '2',
                    type: 'short'
                }
            ,
                {
                    id: 'q66',
                    passage: `The theory of Arab origin draws support from the long, black coat with an embroidered waist-belt worn by the Kodavus. Known as Kuppia, it resembles the Kuffia worn by the Arabs and the Kurds.
Coorgi homes have a tradition of hospitality, and they are more than willing to recount numerous tales of valour related to their sons and fathers. The Coorg Regiment is one of the most decorated in the Indian Army and the first Chief of the Indian Army, General Cariappa, was a Coorgi. Even now Kodavus are the only people in India permitted to carry firearms without a license.
The river Kaveri obtains its water from the hills and forests of Coorg.`,
                    number: '10(i)(d)',
                    text: `Why is it believed that Coorgies are of Arab Origin?`,
                    answer: `The belief that Coorgis are of Arab origin stems from the similarity between the Kodavu's Kuppia, a long, black coat with an embroidered waist-belt, and the Kuffia worn by Arabs and Kurds.  This shared garment suggests a possible historical connection.`,
                    marks: '2',
                    type: 'short'
                }
            ,
                {
                    id: 'q67',
                    passage: `Walking is a very good exercise. When we walk in the morning, we feel fresh and it energises us. It is important to develop good habits and a morning walk is one habit that we should have. When we take walks regularly in the morning everyday, our daily routine will also be well organized. As the early morning environment is suited for walking, we will also develop the habit of rising early.`,
                    number: '10(ii)(a)',
                    text: `What is a very good exercise?`,
                    answer: `Walking.`,
                    marks: '1',
                    type: 'short'
                }
            ,
                {
                    id: 'q68',
                    passage: `Walking is a very good exercise. When we walk in the morning, we feel fresh and it energises us. It is important to develop good habits and a morning walk is one habit that we should have. When we take walks regularly in the morning everyday, our daily routine will also be well organized. As the early morning environment is suited for walking, we will also develop the habit of rising early.`,
                    number: '10(ii)(b)',
                    text: `What happens when we take morning walks everyday?`,
                    answer: `Regular morning walks lead to a well-organized daily routine and the development of the habit of rising early, as the passage states.`,
                    marks: '1',
                    type: 'short'
                }
            ,
                {
                    id: 'q69',
                    passage: `Walking is a very good exercise. When we walk in the morning, we feel fresh and it energises us. It is important to develop good habits and a morning walk is one habit that we should have. When we take walks regularly in the morning everyday, our daily routine will also be well organized. As the early morning environment is suited for walking, we will also develop the habit of rising early.`,
                    number: '10(ii)(c)',
                    text: `Name two benefits we derive from a morning walk.`,
                    answer: `Feeling fresh and energized, and developing the habit of rising early.`,
                    marks: '1',
                    type: 'short'
                }
            ,
                {
                    id: 'q70',
                    passage: `Walking is a very good exercise. When we walk in the morning, we feel fresh and it energises us. It is important to develop good habits and a morning walk is one habit that we should have. When we take walks regularly in the morning everyday, our daily routine will also be well organized. As the early morning environment is suited for walking, we will also develop the habit of rising early.`,
                    number: '10(ii)(d)',
                    text: `Which environment is suitable for walking?`,
                    answer: `Early morning environment.`,
                    marks: '1',
                    type: 'short'
                }
            ,
                {
                    id: 'q71',
                    
                    number: '11(i)',
                    text: `Man is mortal.`,
                    answer: `This statement is a categorical proposition, specifically a universal affirmative proposition (A-type).  It asserts that all members of the set "man" are also members of the set "mortal."`,
                    marks: '1',
                    type: 'translation'
                }
            ,
                {
                    id: 'q72',
                    
                    number: '11(ii)',
                    text: `We should respect our elders.`,
                    answer: `Respecting elders is a fundamental value emphasized in Indian culture and reflected in various NCERT texts.  It fosters social harmony and transmits wisdom across generations.`,
                    marks: '1',
                    type: 'translation'
                }
            ,
                {
                    id: 'q73',
                    
                    number: '11(iii)',
                    text: `Kashmir is known as the Heaven on Earth.`,
                    answer: `Kashmir's scenic beauty, encompassing snow-capped mountains, lush valleys, and pristine lakes, earns it the epithet "Heaven on Earth".`,
                    marks: '1',
                    type: 'translation'
                }
            ,
                {
                    id: 'q74',
                    
                    number: '11',
                    text: `Write a substance for the following:
It is easy to acquire bad habits, such as eating too much food or eating too many sweets or drinking too much fluid of any kind or smoking. The more we do a thing, the more we tend to like doing it; and if we do not continue to do it, we feel unhappy. This is called the force of habit and the force of habit should be fought against. Things which may be very good when only done from time to time, tend to become harmful when done too often, too much. This applies even to such good things as work or rest. Some people form a habit of working too much and others of idling too much. The wise man always remembers that this is true about himself, and he checks if he has any bad habit. He says to himself, “I am now becoming idle” or “I smoke too much”, and then he adds, “I will get myself out of this bad habit at once.”`,
                    answer: `The passage highlights the concept of habit formation.  It explains that repeated actions, even positive ones like work or rest, can become harmful if done excessively. This aligns with the psychological principle of reinforcement, where repeated behaviours are strengthened. The passage emphasizes self-awareness and the importance of combating bad habits to maintain well-being.  The wise individual recognizes the detrimental effects of excessive indulgence and actively works to break free from such habits.`,
                    marks: '3',
                    type: 'summary'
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
          <h1>English PYQ Solutions - 2023</h1>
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
            key='SECTION -A'
            className={activeSection === 'section--a' ? 'active' : ''}
            onClick={() => setActiveSection('section--a')}
          >
            SECTION -A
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

      .cont  h1 {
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

export default ExamSolutions2310Eng;
