import React, { useState } from 'react';

const ExamSolutions2212philosophy = () => {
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
    const allQuestionIds = ['q1','q2','q3','q4','q5','q6','q7','q8','q9','q10','q11','q12','q13','q14','q15','q16','q17','q18','q19','q20','q21','q22','q23','q24','q25','q26','q27','q28','q29','q30','q31','q32','q33','q34','q35','q36','q37','q38','q39','q40','q41','q42','q43','q44','q45','q46','q47','q48','q49','q50','q51','q52','q53','q54'];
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
                    passage: `Give very short answers : 1x12=12`,
                    number: '1(a)',
                    text: `What is the ideal of Logic?`,
                    answer: `The ideal of Logic is to arrive at certain and demonstrably true conclusions through valid reasoning from premises.`,
                    marks: '1',
                    type: 'short'
                }
            ,
                {
                    id: 'q2',
                    passage: `Give very short answers : 1x12=12`,
                    number: '1(b)',
                    text: `Is the conclusion of Analogy certain?`,
                    answer: `No, the conclusion of an analogy is not certain.  It is a probable inference based on similarity, not a guaranteed truth.`,
                    marks: '1',
                    type: 'short'
                }
            ,
                {
                    id: 'q3',
                    passage: `Give very short answers : 1x12=12`,
                    number: '1(c)',
                    text: `Give an example of Unscientific Induction.`,
                    answer: `Assuming all ravens are black because all observed ravens are black.`,
                    marks: '1',
                    type: 'short'
                }
            ,
                {
                    id: 'q4',
                    passage: `Give very short answers : 1x12=12`,
                    number: '1(d)',
                    text: `On which Law is the Quantitative mark of a cause based?`,
                    answer: `The quantitative mark of a cause is based on the Law of Definite Proportions.`,
                    marks: '1',
                    type: 'short'
                }
            ,
                {
                    id: 'q5',
                    passage: `Give very short answers : 1x12=12`,
                    number: '1(e)',
                    text: `What was the hypothesis with the help of which the ‘Law of Gravitation’ discovered?`,
                    answer: `Newton's hypothesis that a force of attraction exists between any two objects in the universe, directly proportional to the product of their masses and inversely proportional to the square of the distance between their centers, led to the discovery of the Law of Gravitation.`,
                    marks: '1',
                    type: 'short'
                }
            ,
                {
                    id: 'q6',
                    passage: `Give very short answers : 1x12=12`,
                    number: '1(f)',
                    text: `What is the meaning of the Greek word ‘Ethos’?`,
                    answer: `Ethos, a Greek word, means character or moral nature.`,
                    marks: '1',
                    type: 'short'
                }
            ,
                {
                    id: 'q7',
                    passage: `Give very short answers : 1x12=12`,
                    number: '1(g)',
                    text: `What, according to Indian Philosophy, is the Supreme and Ultimate end of human life?`,
                    answer: `Moksha, liberation from the cycle of birth and death (samsara), is the supreme and ultimate end of human life according to Indian philosophy.`,
                    marks: '1',
                    type: 'short'
                }
            ,
                {
                    id: 'q8',
                    passage: `Give very short answers : 1x12=12`,
                    number: '1(h)',
                    text: `Write the name of the Inductive Method which enables us to proceed ‘from cause to effect and effect to cause.`,
                    answer: `Method of Concomitant Variation.`,
                    marks: '1',
                    type: 'short'
                }
            ,
                {
                    id: 'q9',
                    passage: `Give very short answers : 1x12=12`,
                    number: '1(i)',
                    text: `Give an example of Secondary Quality.`,
                    answer: `Colour`,
                    marks: '1',
                    type: 'short'
                }
            ,
                {
                    id: 'q10',
                    passage: `Give very short answers : 1x12=12`,
                    number: '1(j)',
                    text: `Is Ethics a positive science?`,
                    answer: `No, ethics is not a positive science.  Positive sciences deal with observable phenomena and establish verifiable laws, while ethics deals with moral principles and values, which are subjective and not empirically verifiable.`,
                    marks: '1',
                    type: 'short'
                }
            ,
                {
                    id: 'q11',
                    passage: `Give very short answers : 1x12=12`,
                    number: '1(k)',
                    text: `Who has defined religion in terms of value?`,
                    answer: `Max Weber.`,
                    marks: '1',
                    type: 'short'
                }
            ,
                {
                    id: 'q12',
                    passage: `Give very short answers : 1x12=12`,
                    number: '1(l)',
                    text: `Which theory of Truth does Naive Realism support?`,
                    answer: `Correspondence theory.`,
                    marks: '1',
                    type: 'short'
                }
            ,
                {
                    id: 'q13',
                    
                    number: '2',
                    text: `Give an example of Good Analogy.`,
                    answer: `A good analogy compares two dissimilar things to explain a complex concept using a familiar one.  For example, comparing the flow of electricity in a circuit to the flow of water in a pipe is a good analogy.  It helps understand the concept of current, resistance, and voltage more easily.`,
                    marks: '2',
                    type: 'short'
                }
            ,
                {
                    id: 'q14',
                    
                    number: '3',
                    text: `What is ‘Hypothesis concerning Agent’?`,
                    answer: `The hypothesis concerning the agent, in the context of disease causation, posits that a specific agent is responsible for causing a particular disease.  This agent could be a biological entity like a bacterium, virus, or parasite, or a chemical or physical factor.  The hypothesis needs to be tested through scientific investigation to establish a causal link.`,
                    marks: '2',
                    type: 'short'
                }
            ,
                {
                    id: 'q15',
                    
                    number: '4',
                    text: `Give an example of ‘Plurality of causes’.`,
                    answer: `Pneumonia is an example of plurality of causes.  It can be caused by various factors, including bacterial infections (like *Streptococcus pneumoniae*), viral infections, fungal infections, or even aspiration of foreign material into the lungs.  This illustrates that a single effect (pneumonia) can have multiple causes.`,
                    marks: '2',
                    type: 'short'
                }
            ,
                {
                    id: 'q16',
                    passage: `Or / 72`,
                    number: '4',
                    text: `What do you mean by ‘Conjunction of causes’?`,
                    answer: `Conjunction of causes refers to the simultaneous occurrence of multiple factors that contribute to a particular event or outcome.  It emphasizes that historical events are rarely caused by a single factor but rather a combination of interacting causes.  These causes can be political, economic, social, or environmental, and their interplay shapes the course of history.`,
                    marks: '2',
                    type: 'short'
                }
            ,
                {
                    id: 'q17',
                    
                    number: '5',
                    text: `Explain the moral condition of observation.`,
                    answer: `The moral condition of observation, as understood within the context of scientific inquiry (though not explicitly termed as such in NCERT), emphasizes objectivity and impartiality.  A good observer must remain unbiased, avoiding preconceived notions or personal beliefs that might influence their observations and interpretations.  This requires careful attention to detail and rigorous recording of data, ensuring that the observations accurately reflect the phenomena being studied, rather than reflecting the observer's biases.`,
                    marks: '2',
                    type: 'short'
                }
            ,
                {
                    id: 'q18',
                    passage: `Or/ wear`,
                    number: '5',
                    text: `State two advantages of simple observation.`,
                    answer: `Simple observation allows for direct interaction with the subject, providing firsthand experience and immediate data.  It also requires minimal equipment, making it a cost-effective and accessible method for preliminary investigations.`,
                    marks: '2',
                    type: 'short'
                }
            ,
                {
                    id: 'q19',
                    
                    number: '6',
                    text: `Give a concrete example of the Joint Method of Agreement and Difference.`,
                    answer: `Let's consider the example of people developing a headache.  Using the Joint Method of Agreement and Difference, we observe that several individuals who consumed caffeine and skipped breakfast developed headaches.  This establishes agreement (all cases share caffeine consumption and skipped breakfast). However, individuals who only skipped breakfast or only consumed caffeine did *not* always develop headaches. This difference shows that neither factor alone is sufficient.  Therefore, the joint occurrence of caffeine consumption and skipping breakfast is the likely cause of the headache in this instance.`,
                    marks: '2',
                    type: 'short'
                }
            ,
                {
                    id: 'q20',
                    
                    number: '7',
                    text: `Mention any two characteristics of Scientific Realism.`,
                    answer: `Two characteristics of Scientific Realism are:  1)  The belief that the world exists independently of our minds and that scientific theories aim to describe this independent reality. 2)  The acceptance that scientific theories, while always subject to revision, can provide approximately true descriptions of the world.`,
                    marks: '2',
                    type: 'short'
                }
            ,
                {
                    id: 'q21',
                    
                    number: '8',
                    text: `What do you mean by ‘moral obligation’?`,
                    answer: `Moral obligation refers to a sense of duty or responsibility to act in a certain way, based on ethical principles and societal norms, even if there's no legal compulsion.  It involves acting according to what is considered right and just, guided by one's conscience and a commitment to well-being of others and society.`,
                    marks: '2',
                    type: 'short'
                }
            ,
                {
                    id: 'q22',
                    passage: `Or/ mar`,
                    number: '8',
                    text: `What is voluntary action?`,
                    answer: `Voluntary actions are actions that are under the conscious control of our brain.  These are movements we consciously decide to make, unlike involuntary actions which happen automatically, like breathing or heartbeat.  They involve the brain sending signals through the nervous system to the muscles, causing them to contract and produce movement.`,
                    marks: '2',
                    type: 'short'
                }
            ,
                {
                    id: 'q23',
                    
                    number: '9',
                    text: `Give a concrete example of Inverse variation.`,
                    answer: `If a car travels at a speed of 60 km/hr, it takes 2 hours to cover 120 km.  If the speed is increased to 120 km/hr, the time taken reduces to 1 hour.  This shows an inverse variation: as speed increases, time taken decreases, and their product (speed × time = distance) remains constant.`,
                    marks: '2',
                    type: 'short'
                }
            ,
                {
                    id: 'q24',
                    
                    number: '10',
                    text: `Why is the idealism of Leibnitz called ‘Pluralistic Idealism’?`,
                    answer: `Leibniz's idealism is termed 'Pluralistic Idealism' because, unlike the monistic idealism of Spinoza which posits a single, all-encompassing substance (God), Leibniz believed in a plurality of independent, simple substances called monads.  Each monad mirrors the entire universe from its unique perspective, yet they are all coordinated by God's pre-established harmony. This multiplicity of independent yet interconnected entities is the core of his pluralistic approach.`,
                    marks: '2',
                    type: 'short'
                }
            ,
                {
                    id: 'q25',
                    passage: `Or / 72`,
                    number: '10',
                    text: `‘Esse Est Percipi’ — What is the meaning of this statement?`,
                    answer: `'Esse est percipi' is a Latin phrase meaning "to be is to be perceived".  It's a central tenet of George Berkeley's idealism, discussed in NCERT philosophy textbooks.  It suggests that objects only exist if they are perceived by a mind;  without perception, they cease to exist.`,
                    marks: '2',
                    type: 'short'
                }
            ,
                {
                    id: 'q26',
                    
                    number: '11',
                    text: `State two characteristics of Primary Quality.`,
                    answer: `Primary qualities are independent of the observer and are inherent properties of the object itself.  They are measurable and quantifiable.`,
                    marks: '2',
                    type: 'short'
                }
            ,
                {
                    id: 'q27',
                    
                    number: '12',
                    text: `What is ‘Working Hypothesis’?`,
                    answer: `A working hypothesis is a tentative explanation or prediction that is formulated during the initial stages of scientific inquiry.  It serves as a guide for further investigation and is subject to modification or rejection based on the evidence gathered.  It is not a final conclusion but a tool to direct research.`,
                    marks: '2',
                    type: 'short'
                }
            ,
                {
                    id: 'q28',
                    passage: `Or/ at`,
                    number: '12',
                    text: `What do you mean by ‘Vera Cause’?`,
                    answer: `Vera causa, a term used in scientific reasoning, refers to a true cause.  It signifies that a proposed cause must be demonstrably capable of producing the observed effect, and that no other plausible alternative explanations exist.  It emphasizes the need for empirical evidence and rigorous testing to establish causality.`,
                    marks: '2',
                    type: 'short'
                }
            ,
                {
                    id: 'q29',
                    
                    number: '13',
                    text: `Why is habitual action considered as an object of moral judgement?`,
                    answer: `Habitual actions are considered objects of moral judgment because they reflect ingrained character traits and dispositions.  These ingrained patterns of behavior, whether virtuous or vicious, reveal a person's moral character, making them suitable for ethical evaluation.  Repeated actions shape our moral character, and thus, habitual actions become a significant indicator of our moral worth.`,
                    marks: '2',
                    type: 'short'
                }
            ,
                {
                    id: 'q30',
                    passage: `Or/ Wet`,
                    number: '13',
                    text: `What is the meaning of ‘intention’ in Ethics?`,
                    answer: `In ethics, 'intention' refers to the mental state or purpose behind an action.  It's the conscious aim or objective that motivates a person to act in a particular way.  A morally significant action is judged not only by its consequences but also by the agent's intention.  A good intention doesn't necessarily guarantee a good outcome, and a bad intention can sometimes lead to an unintended good outcome.  However, the intention significantly influences the moral evaluation of the action.`,
                    marks: '2',
                    type: 'short'
                }
            ,
                {
                    id: 'q31',
                    
                    number: '14',
                    text: `What is induction? State two differences between deduction and induction.`,
                    answer: `Induction is a type of reasoning that moves from specific observations to a general conclusion.  Unlike deduction, which starts with a general principle and applies it to specific cases, induction infers a general principle from specific instances.  Two key differences are:  Deduction guarantees the truth of the conclusion if the premises are true, while induction only provides probable support for the conclusion; and deduction moves from general to specific, while induction moves from specific to general.`,
                    marks: '4',
                    type: 'long'
                }
            ,
                {
                    id: 'q32',
                    passage: `Or/ aeat`,
                    number: '14',
                    text: `Write any four characteristics of Unscientific Induction.`,
                    answer: `Unscientific induction relies on hasty generalizations, lacking systematic observation and verification.  It often involves biased selection of instances, confirming pre-conceived notions rather than objectively evaluating evidence.  Furthermore, it ignores contradictory evidence and fails to consider alternative explanations. Finally, it lacks the rigorous testing and falsifiability crucial for scientific methods.`,
                    marks: '4',
                    type: 'long'
                }
            ,
                {
                    id: 'q33',
                    
                    number: '15',
                    text: `State the advantages of Experiment.`,
                    answer: `Experiments offer several advantages in scientific inquiry.  Firstly, they allow for controlled observation, enabling scientists to isolate variables and establish cause-and-effect relationships. This contrasts with observational studies where such relationships are harder to determine conclusively. Secondly, experiments allow for replication, a crucial aspect of the scientific method.  Repeating an experiment under similar conditions helps to confirm the validity and reliability of the results, reducing the impact of random errors.  Finally, experiments can be designed to test specific hypotheses, providing direct evidence to support or refute a scientific claim.  This targeted approach enhances the efficiency of scientific investigation compared to purely observational methods.`,
                    marks: '4',
                    type: 'long'
                }
            ,
                {
                    id: 'q34',
                    passage: `Or/ 2a`,
                    number: '15',
                    text: `What, according to Aristotle, are the different kinds of cause? — Discuss briefly.`,
                    answer: `Aristotle identified four types of causes: material, formal, efficient, and final.  The material cause refers to the substance or matter from which something is made (e.g., bronze for a statue). The formal cause is the shape, structure, or pattern that gives something its identity (e.g., the design of a statue). The efficient cause is the agent or force that brings about a change (e.g., the sculptor's work). Finally, the final cause is the purpose or goal for which something exists (e.g., to honor a god).  These causes are interconnected and help explain the existence and nature of things.`,
                    marks: '4',
                    type: 'long'
                }
            ,
                {
                    id: 'q35',
                    
                    number: '16',
                    text: `Write any four characteristics of Naive Realism.`,
                    answer: `Naive realism assumes that perception directly reflects reality without any mediation or interpretation.  It believes that what we perceive is exactly what exists in the world, independent of our minds.  This leads to a belief in the immediate and unproblematic access to reality.  Finally, it often lacks awareness of the role of individual perspectives and biases in shaping our understanding of the world.`,
                    marks: '4',
                    type: 'long'
                }
            ,
                {
                    id: 'q36',
                    
                    number: '17',
                    text: `Explain briefly the nature of ‘Monad’ as depicted by Leibnitz.`,
                    answer: `For Leibniz, a monad is a simple, indivisible substance, the ultimate constituent of reality.  It is a metaphysical entity, not a physical one, possessing perception and appetite.  Perception refers to the monad's capacity to represent the universe from its unique perspective, while appetite is its inherent striving, its dynamic aspect driving change within itself.  Monads are created and annihilated by God, existing in a pre-established harmony, meaning their individual developments are coordinated without direct causal interaction.  They are windowless, meaning they do not interact directly with each other, but reflect the entire universe in a unique and pre-determined way.`,
                    marks: '4',
                    type: 'long'
                }
            ,
                {
                    id: 'q37',
                    passage: `Or/ wet`,
                    number: '17',
                    text: `What is the essence of Berkeley’s Subjective Idealism?`,
                    answer: `Berkeley's Subjective Idealism posits that reality is fundamentally mental.  He argues that "to be is to be perceived" (esse est percipi), meaning that objects exist only insofar as they are perceived by a mind.  This doesn't imply that objects disappear when unobserved; rather, their existence is dependent on God's continuous perception, ensuring their permanence even when no human mind is aware of them.  This contrasts with material realism, which claims an independent material world exists regardless of perception.  Therefore, the essence lies in the primacy of mind over matter, with God acting as the ultimate perceiver guaranteeing the continued existence of the world.`,
                    marks: '4',
                    type: 'long'
                }
            ,
                {
                    id: 'q38',
                    
                    number: '18',
                    text: `Write a brief note on non-moral action.`,
                    answer: `Non-moral actions are actions that fall outside the realm of morality.  They are neither morally right nor morally wrong; they are simply actions that do not have a moral dimension.  These actions are typically neutral in their moral implications, such as choosing between different brands of toothpaste or deciding what to wear.  They lack the intention or consequence of affecting the well-being or rights of others.  The key is the absence of a moral consideration; they don't involve issues of right or wrong, good or bad, justice or injustice.`,
                    marks: '4',
                    type: 'long'
                }
            ,
                {
                    id: 'q39',
                    
                    number: '19',
                    text: `What is ‘Crucial instance’? Give an example of crucial instance obtained by experiment.`,
                    answer: `A crucial instance, in the context of scientific experimentation, refers to a specific observation or experimental result that is critical in supporting or refuting a hypothesis.  It's a single, decisive piece of evidence that significantly impacts the overall conclusion.  For example,  Mendel's experiments with pea plants provided crucial instances.  The consistent 3:1 ratio of dominant to recessive traits in the F2 generation, across multiple traits, served as a crucial instance supporting his hypothesis of independent assortment and the particulate nature of inheritance.  This single, repeatable observation was pivotal in establishing his laws of inheritance.`,
                    marks: '4',
                    type: 'long'
                }
            ,
                {
                    id: 'q40',
                    
                    number: '20',
                    text: `Write any four definitions of Religion.`,
                    answer: `Religion can be defined as a system of beliefs and practices that relate humanity to spirituality and morality.  Another definition focuses on religion as a set of shared beliefs and rituals that create a sense of community and belonging among its followers.  It can also be understood as a system of faith and worship centered around a supernatural power or powers, often involving sacred texts and practices. Finally, religion can be defined as a cultural system that provides explanations for the meaning of life, suffering, and death, offering guidance for ethical conduct and social order.`,
                    marks: '4',
                    type: 'long'
                }
            ,
                {
                    id: 'q41',
                    passage: `Or / 74`,
                    number: '20',
                    text: `Write four characteristics of Religion.`,
                    answer: `Religions typically involve a belief in a supernatural power or powers, often involving a creator god or gods.  They provide a framework of moral values and codes of conduct, guiding believers' actions and shaping their worldview.  Rituals and practices, such as prayer, worship, or sacrifice, are central to religious expression and maintaining a connection with the divine. Finally, religions often foster a sense of community and belonging among believers, creating social structures and support networks.`,
                    marks: '4',
                    type: 'long'
                }
            ,
                {
                    id: 'q42',
                    
                    number: '21',
                    text: `What is ‘Practical imperfection’ of the Method of Agreement?`,
                    answer: `The practical imperfection of the Method of Agreement lies in the difficulty of ensuring that only one circumstance is common to all instances where the phenomenon occurs.  It's often challenging to identify and control all possible factors.  We might overlook a crucial common factor, leading to a false conclusion about the cause.  Furthermore, even if we identify a common factor, it doesn't guarantee that it is the *cause*.  There might be other, unnoticed factors that are equally or more important.  The method relies heavily on observation and the completeness of that observation, which is often imperfect in practice.`,
                    marks: '4',
                    type: 'long'
                }
            ,
                {
                    id: 'q43',
                    passage: `Or/ At`,
                    number: '21',
                    text: `Mention two advantages and two disadvantages of the Method of Difference.`,
                    answer: `Two advantages of the Method of Difference are its ability to establish a strong causal link between variables by comparing situations where only one factor differs and its relative simplicity in design and execution, making it suitable for initial investigations.  Two disadvantages are its reliance on the assumption of *ceteris paribus* (all other things being equal), which is often unrealistic in complex social phenomena, and the difficulty in controlling all extraneous variables, potentially leading to spurious correlations.`,
                    marks: '4',
                    type: 'long'
                }
            ,
                {
                    id: 'q44',
                    
                    number: '22',
                    text: `‘Idealism is best expressed in Hegel’s Objective Idealism.’ — Explain briefly.`,
                    answer: `Hegel's objective idealism posits that reality is fundamentally spiritual or ideal, but not subjective or dependent on individual minds.  Unlike subjective idealism, which sees reality as a construct of the mind, Hegel argues that reality is a rational, self-developing Spirit (Geist) unfolding through history. This Spirit manifests itself in the objective world, including nature and human institutions, which are expressions of its rational structure.  Hegel's dialectical method, where ideas develop through thesis, antithesis, and synthesis, explains this unfolding of Spirit.  Therefore, his system exemplifies idealism not as a subjective experience but as an objective, evolving reality.`,
                    marks: '4',
                    type: 'long'
                }
            ,
                {
                    id: 'q45',
                    
                    number: '23',
                    text: `Distinguish between religion and morality.`,
                    answer: `Religion and morality, while often intertwined, are distinct concepts. Religion typically involves a belief system centered around a supernatural power or powers, often with associated rituals, practices, and scriptures.  It provides a framework for understanding the world, one's place in it, and often dictates codes of conduct. Morality, on the other hand, refers to principles concerning the distinction between right and wrong or good and bad behavior.  Moral principles can be derived from various sources, including religion, reason, societal norms, and personal experiences.  While religious beliefs may inform moral choices, a person can be moral without adhering to any specific religion, and religious adherence doesn't guarantee moral behavior.  For example, a religious person might steal, contradicting moral principles, while a non-religious person might act selflessly, demonstrating strong moral character.  The key difference lies in the source and focus: religion centers on faith and the divine, while morality focuses on ethical conduct and human interaction.`,
                    marks: '4',
                    type: 'long'
                }
            ,
                {
                    id: 'q46',
                    passage: `Or/ Rat`,
                    number: '23',
                    text: `‘Morality is the source of religion’ — Discuss the view.`,
                    answer: `The statement "Morality is the source of religion" suggests that religious beliefs and practices stem from inherent human moral intuitions and the need to establish ethical guidelines for social living.  While NCERT doesn't explicitly state this as a definitive claim,  we can analyze it through the lens of sociological and anthropological perspectives on religion's origins.  Early human societies likely developed rudimentary moral codes based on survival and cooperation, fostering a sense of community and shared values.  These codes, emphasizing reciprocity, fairness, and social harmony, could be seen as precursors to formalized religious systems.  The development of religious institutions often involved codifying these existing moral norms, attributing them to divine authority, and reinforcing them through rituals and beliefs.  For example, the concept of karma in Hinduism or the Golden Rule in Christianity reflect the societal need for moral order, which religions then institutionalized and sanctified.  However, it's crucial to note that the relationship is complex; religion also shapes and influences morality, creating a reciprocal dynamic rather than a purely linear causal relationship.  Therefore, while morality may have played a significant role in the genesis of religious beliefs and practices, it's not solely the source, but rather a crucial contributing factor.`,
                    marks: '4',
                    type: 'long'
                }
            ,
                {
                    id: 'q47',
                    
                    number: '24',
                    text: `What is Scientific Induction? Mention the characteristics of Scientific Induction.`,
                    answer: `Scientific induction is a method of reasoning that involves drawing general conclusions from specific observations.  It proceeds from particular instances to a general proposition.  Unlike deduction, which moves from general principles to specific cases, induction infers a general principle based on observed instances.  Characteristics of scientific induction include:  (i) Observation of a large number of instances:  A sufficient number of observations are needed to establish a pattern. (ii)  Absence of contradictory instances: No observed instance should contradict the general conclusion. (iii)  The conclusion is probable, not certain:  Induction provides a high degree of probability but does not guarantee absolute certainty. (iv)  The conclusion is subject to revision:  New evidence may necessitate modification or rejection of the initially induced conclusion.  For example, observing numerous swans that are white might lead to the inductive conclusion that "all swans are white," but the discovery of a black swan would falsify this conclusion.  The strength of an inductive conclusion depends on the number and variety of observations, and the absence of contradictory evidence.`,
                    marks: '6',
                    type: 'long'
                }
            ,
                {
                    id: 'q48',
                    passage: `Or/ a2at`,
                    number: '24',
                    text: `Define Analogy with an example. Mention its characteristics.`,
                    answer: `Analogy is a cognitive process that involves identifying similarities between two seemingly different things or situations.  It's based on the principle of resemblance or correspondence between relationships. For example,  "Hand is to arm as foot is to leg" is an analogy because it highlights the part-whole relationship.  The characteristics of a good analogy include:  a clear and identifiable relationship between the compared elements;  a meaningful and insightful comparison that reveals something new about the target concept; and a degree of similarity that is both relevant and striking, avoiding superficial or misleading comparisons.  A strong analogy facilitates understanding by transferring knowledge from a familiar domain (the source) to a less familiar one (the target).  It helps in learning and problem-solving by making abstract concepts more concrete and accessible.`,
                    marks: '6',
                    type: 'long'
                }
            ,
                {
                    id: 'q49',
                    
                    number: '25',
                    text: `Write a note on ‘Paradox of Induction’.`,
                    answer: `The paradox of induction, a problem discussed in philosophy of science, questions the justification of inductive reasoning.  Inductive reasoning involves drawing general conclusions from specific observations.  For example, observing many white swans leads to the conclusion "all swans are white."  The paradox highlights that no matter how many instances of a pattern we observe (e.g., white swans), we cannot logically guarantee that the next instance will follow the same pattern (a black swan could exist).  There's no logical necessity connecting past observations to future occurrences.  This challenges the reliability of inductive inferences, which are fundamental to scientific inquiry and everyday life, as they form the basis of predictions and generalizations.  The problem lies in the inability to definitively prove the universality of a generalization based solely on a finite number of observations.  While inductive reasoning is practically useful, its inherent limitations, as highlighted by the paradox of induction, mean its conclusions remain probabilistic rather than certain.`,
                    marks: '6',
                    type: 'long'
                }
            ,
                {
                    id: 'q50',
                    passage: `Or/ m2`,
                    number: '25',
                    text: `What do you mean by Experiment? Describe its characteristics.`,
                    answer: `An experiment is a planned investigation designed to test a hypothesis or answer a scientific question.  It involves manipulating one or more variables (independent variables) to observe their effect on another variable (dependent variable) while controlling other factors (controlled variables).  Characteristics of a good experiment include:  a clearly defined hypothesis, a controlled environment to minimize extraneous variables,  replicable procedures allowing for repeated trials, objective data collection using quantitative measurements whenever possible, and a valid conclusion based on the analysis of the data.  For example, to test the effect of fertilizer on plant growth (hypothesis: fertilizer increases plant growth), one might set up several groups of plants, giving different amounts of fertilizer to each group (independent variable) while keeping factors like sunlight, water, and soil type constant (controlled variables).  The height of the plants after a set period would be measured (dependent variable).  The results would then be analyzed to determine if the hypothesis is supported.  A well-designed experiment minimizes bias and allows for drawing reliable conclusions about cause-and-effect relationships.`,
                    marks: '6',
                    type: 'long'
                }
            ,
                {
                    id: 'q51',
                    
                    number: '26',
                    text: `What are the stages of Hypothesis? — Explain with examples.`,
                    answer: `The NCERT does not explicitly detail "stages of a hypothesis" as a discrete, numbered process.  However, the scientific method, as described in NCERT textbooks, implicitly covers the development and testing of a hypothesis.  This involves several steps:

1. **Observation and Problem Identification:**  This initial stage involves observing a phenomenon and formulating a question about it. For example, observing that plants grow taller in sunlight leads to the question: "Does sunlight affect plant growth?"

2. **Hypothesis Formulation:** Based on the observation and question, a testable hypothesis is proposed. This is a tentative explanation that can be verified or refuted.  A possible hypothesis would be: "Plants exposed to sunlight will grow taller than plants kept in the dark."  This is a statement that predicts a relationship between sunlight exposure and plant height.

3. **Experimental Design and Data Collection:**  A controlled experiment is designed to test the hypothesis. This involves identifying variables (independent – sunlight exposure, dependent – plant height, controlled – type of plant, amount of water), creating experimental and control groups, and collecting data through measurements.

4. **Analysis and Interpretation:** The collected data is analyzed statistically to determine if there is a significant difference between the experimental and control groups.  This might involve calculating averages, standard deviations, and performing t-tests.

5. **Conclusion and Generalization:** Based on the data analysis, a conclusion is drawn about whether the hypothesis is supported or refuted. If supported, the findings can be generalized, but further research might be needed to confirm the results. If refuted, the hypothesis needs to be revised or a new hypothesis formulated.  For example, if the data shows a significant difference in plant height between the sun-exposed and dark groups, the hypothesis is supported.  However, this conclusion needs to be considered within the limitations of the experiment.

The process is iterative; results may lead to refining the hypothesis or designing new experiments.  The NCERT emphasizes the importance of objectivity, repeatability, and the limitations of scientific conclusions throughout this process.`,
                    marks: '6',
                    type: 'long'
                }
            ,
                {
                    id: 'q52',
                    passage: `Or/ wea`,
                    number: '26',
                    text: `What are the conditions of a legitimate or valid hypothesis? Explain any two of them.`,
                    answer: `A legitimate or valid hypothesis must be testable and falsifiable.  Testability means that it must be possible to design an experiment or observation that could potentially disprove the hypothesis.  A hypothesis that cannot be tested is not scientific. Falsifiability implies that the hypothesis must be stated in a way that allows for the possibility of it being wrong.  If no conceivable observation could ever contradict the hypothesis, it is not falsifiable and therefore not a valid scientific hypothesis. For example, a hypothesis stating "Plants grow better with sunlight" is testable because we can design experiments comparing plant growth in sunlight and shade. It is also falsifiable because we could find that plants grow equally well or better in the shade, thus disproving the hypothesis.  Conversely, a statement like "God created the universe" is not scientifically testable or falsifiable, and therefore not a valid scientific hypothesis.`,
                    marks: '6',
                    type: 'long'
                }
            ,
                {
                    id: 'q53',
                    
                    number: '27',
                    text: `Define the Method of Agreement with concrete examples. State two advantages of this method.`,
                    answer: `The Method of Agreement, a method of inductive reasoning, states that if two or more instances of a phenomenon have only one circumstance in common, the circumstance in which alone all the instances agree, is the cause (or effect) of the given phenomenon.  For example, if we observe that people who eat peanuts, cashew nuts, and almonds all develop a rash, and the only common element is the consumption of nuts, we might conclude that nut consumption is the cause of the rash.  Another example:  If several individuals contract malaria after visiting a swampy area, and the only common factor is exposure to the swamp, we might hypothesize that the swamp is the source of the infection.

Two advantages of this method are:  Firstly, it helps identify potential causal factors by focusing on commonalities across different instances of an event. Secondly, it provides a relatively simple and intuitive approach to identifying possible causal relationships, making it accessible even without sophisticated statistical tools.  However, it's crucial to note that the method doesn't guarantee causality;  correlation does not equal causation.  Further investigation is often needed to confirm the causal link.`,
                    marks: '6',
                    type: 'long'
                }
            ,
                {
                    id: 'q54',
                    passage: `Or/ azar`,
                    number: '27',
                    text: `Define the Method of Residues with examples. State two disadvantages of this method.`,
                    answer: `The method of residues, also known as the residue method, is a technique used to evaluate definite integrals, particularly those involving trigonometric or rational functions.  It relies on Cauchy's Residue Theorem, which states that the integral of a complex function around a closed curve is equal to 2πi times the sum of the residues at the poles enclosed by the curve.  A residue is the coefficient of (z-z₀)⁻¹ in the Laurent series expansion of a function around an isolated singularity z₀. For example, consider the integral ∫(1/(z²+1))dz around a contour enclosing the pole at z=i. The residue at z=i is calculated by finding the limit as z approaches i of (z-i)(1/(z-i)(z+i)) which simplifies to 1/(2i).  Therefore, the integral is 2πi * (1/(2i)) = π.  Another example could involve integrating a function with multiple poles within the contour, requiring calculation of residues at each pole and summing them.

Two disadvantages of the method of residues are:  Firstly, it requires a good understanding of complex analysis and the ability to identify and classify singularities. Secondly, the method can become computationally intensive for integrals with many poles or complex pole structures, making it less efficient than other methods in such cases.`,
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
      <div className="container">
        <header>
          <h1>Logic and Philosophy PYQ Solutions - 2022</h1>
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

export default ExamSolutions2212philosophy;
