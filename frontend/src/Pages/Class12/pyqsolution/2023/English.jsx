import React, { useState } from 'react';

const ExamSolutions2312eng = () => {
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
                    passage: `Air pollution is an issue which concerns us all alike. One can willingly choose or reject a food, a drink or a life comfort, but unfortunately there is little choice for the air we breathe. All that is in the air is inhaled by one and all living in those surroundings. An air pollutant is defined as a substance which is present where it is normally not there or present in an amount exceeding normal concentrations. It could either be gaseous or a particulate matter. The important and harmful polluting gases are carbon monoxide, carbon dioxide, ozone and oxides of sulphur and nitrogen. The common particulate pollutants are the dusts of various inorganic or organic origins. Although we often talk of the outdoor air pollution caused by industrial and vehicular exhausts, the indoor pollution may prove to be as or a more important cause of health problems. Recognition of air pollution is relatively recent. It is not uncommon to experience a feeling of ‘suffocation’ in a closed environment. It is often ascribed to the lack of oxygen. Fortunately, however, the composition of air is remarkably constant all over the world. There is about 79 per cent nitrogen and 21 per cent oxygen in the air; the other gases forming a very small fraction. It is true that carbon dioxide exhaled out of lungs may accumulate in a closed and overcrowded place. But such an increase is usually small and temporary unless the room is really airtight. Exposure to poisonous gases such as carbon monoxide may occur in a closed room heated by burning coal inside. This may also prove to be fatal. What is more common in a poorly ventilated home is a vague constellation of symptoms described as the sick-building syndrome. It is characterized by a general feeling of malaise, headache, dizziness and irritation of mucous membranes. It may also be accompanied by nausea, itching, aches, pains and so on. Sick building syndrome is getting commoner in big cities with the small houses, which are generally over-furnished. Some of the important pollutants whose indoor concentrations exceed those of the outdoors include gases such as carbon monoxide, carbon dioxide, oxides of nitrogen and organic substances like spores, formaldehydes, hydrocarbon aerosols and allergens. The sources are attributed to a variety of construction materials, insulations, furnishings, adhesives, cosmetics, house dusts, fungi and other indoor products.`,
                    number: '1(a)',
                    text: `What is an air pollutant?`,
                    answer: `An air pollutant is a substance present where it shouldn't be, or present in amounts exceeding normal concentrations.  It can be gaseous or particulate matter.`,
                    marks: '1',
                    type: 'short'
                }
            ,
                {
                    id: 'q2',
                    passage: `Air pollution is an issue which concerns us all alike. One can willingly choose or reject a food, a drink or a life comfort, but unfortunately there is little choice for the air we breathe. All that is in the air is inhaled by one and all living in those surroundings. An air pollutant is defined as a substance which is present where it is normally not there or present in an amount exceeding normal concentrations. It could either be gaseous or a particulate matter. The important and harmful polluting gases are carbon monoxide, carbon dioxide, ozone and oxides of sulphur and nitrogen. The common particulate pollutants are the dusts of various inorganic or organic origins. Although we often talk of the outdoor air pollution caused by industrial and vehicular exhausts, the indoor pollution may prove to be as or a more important cause of health problems. Recognition of air pollution is relatively recent. It is not uncommon to experience a feeling of ‘suffocation’ in a closed environment. It is often ascribed to the lack of oxygen. Fortunately, however, the composition of air is remarkably constant all over the world. There is about 79 per cent nitrogen and 21 per cent oxygen in the air; the other gases forming a very small fraction. It is true that carbon dioxide exhaled out of lungs may accumulate in a closed and overcrowded place. But such an increase is usually small and temporary unless the room is really airtight. Exposure to poisonous gases such as carbon monoxide may occur in a closed room heated by burning coal inside. This may also prove to be fatal. What is more common in a poorly ventilated home is a vague constellation of symptoms described as the sick-building syndrome. It is characterized by a general feeling of malaise, headache, dizziness and irritation of mucous membranes. It may also be accompanied by nausea, itching, aches, pains and so on. Sick building syndrome is getting commoner in big cities with the small houses, which are generally over-furnished. Some of the important pollutants whose indoor concentrations exceed those of the outdoors include gases such as carbon monoxide, carbon dioxide, oxides of nitrogen and organic substances like spores, formaldehydes, hydrocarbon aerosols and allergens. The sources are attributed to a variety of construction materials, insulations, furnishings, adhesives, cosmetics, house dusts, fungi and other indoor products.`,
                    number: '1(b)',
                    text: `In what forms are the air pollutants present?`,
                    answer: `Air pollutants are present in two forms: gaseous and particulate matter.  Gaseous pollutants include carbon monoxide, carbon dioxide, ozone, and oxides of sulphur and nitrogen. Particulate pollutants are dusts of various inorganic or organic origins.`,
                    marks: '2',
                    type: 'short'
                }
            ,
                {
                    id: 'q3',
                    passage: `Air pollution is an issue which concerns us all alike. One can willingly choose or reject a food, a drink or a life comfort, but unfortunately there is little choice for the air we breathe. All that is in the air is inhaled by one and all living in those surroundings. An air pollutant is defined as a substance which is present where it is normally not there or present in an amount exceeding normal concentrations. It could either be gaseous or a particulate matter. The important and harmful polluting gases are carbon monoxide, carbon dioxide, ozone and oxides of sulphur and nitrogen. The common particulate pollutants are the dusts of various inorganic or organic origins. Although we often talk of the outdoor air pollution caused by industrial and vehicular exhausts, the indoor pollution may prove to be as or a more important cause of health problems. Recognition of air pollution is relatively recent. It is not uncommon to experience a feeling of ‘suffocation’ in a closed environment. It is often ascribed to the lack of oxygen. Fortunately, however, the composition of air is remarkably constant all over the world. There is about 79 per cent nitrogen and 21 per cent oxygen in the air; the other gases forming a very small fraction. It is true that carbon dioxide exhaled out of lungs may accumulate in a closed and overcrowded place. But such an increase is usually small and temporary unless the room is really airtight. Exposure to poisonous gases such as carbon monoxide may occur in a closed room heated by burning coal inside. This may also prove to be fatal. What is more common in a poorly ventilated home is a vague constellation of symptoms described as the sick-building syndrome. It is characterized by a general feeling of malaise, headache, dizziness and irritation of mucous membranes. It may also be accompanied by nausea, itching, aches, pains and so on. Sick building syndrome is getting commoner in big cities with the small houses, which are generally over-furnished. Some of the important pollutants whose indoor concentrations exceed those of the outdoors include gases such as carbon monoxide, carbon dioxide, oxides of nitrogen and organic substances like spores, formaldehydes, hydrocarbon aerosols and allergens. The sources are attributed to a variety of construction materials, insulations, furnishings, adhesives, cosmetics, house dusts, fungi and other indoor products.`,
                    number: '1(c)',
                    text: `Why do we feel suffocated in a closed environment?`,
                    answer: `In a closed environment, the accumulation of carbon dioxide exhaled by people, along with other pollutants from various sources, reduces the oxygen concentration and increases the concentration of harmful gases, leading to a feeling of suffocation.`,
                    marks: '1',
                    type: 'short'
                }
            ,
                {
                    id: 'q4',
                    passage: `Air pollution is an issue which concerns us all alike. One can willingly choose or reject a food, a drink or a life comfort, but unfortunately there is little choice for the air we breathe. All that is in the air is inhaled by one and all living in those surroundings. An air pollutant is defined as a substance which is present where it is normally not there or present in an amount exceeding normal concentrations. It could either be gaseous or a particulate matter. The important and harmful polluting gases are carbon monoxide, carbon dioxide, ozone and oxides of sulphur and nitrogen. The common particulate pollutants are the dusts of various inorganic or organic origins. Although we often talk of the outdoor air pollution caused by industrial and vehicular exhausts, the indoor pollution may prove to be as or a more important cause of health problems. Recognition of air pollution is relatively recent. It is not uncommon to experience a feeling of ‘suffocation’ in a closed environment. It is often ascribed to the lack of oxygen. Fortunately, however, the composition of air is remarkably constant all over the world. There is about 79 per cent nitrogen and 21 per cent oxygen in the air; the other gases forming a very small fraction. It is true that carbon dioxide exhaled out of lungs may accumulate in a closed and overcrowded place. But such an increase is usually small and temporary unless the room is really airtight. Exposure to poisonous gases such as carbon monoxide may occur in a closed room heated by burning coal inside. This may also prove to be fatal. What is more common in a poorly ventilated home is a vague constellation of symptoms described as the sick-building syndrome. It is characterized by a general feeling of malaise, headache, dizziness and irritation of mucous membranes. It may also be accompanied by nausea, itching, aches, pains and so on. Sick building syndrome is getting commoner in big cities with the small houses, which are generally over-furnished. Some of the important pollutants whose indoor concentrations exceed those of the outdoors include gases such as carbon monoxide, carbon dioxide, oxides of nitrogen and organic substances like spores, formaldehydes, hydrocarbon aerosols and allergens. The sources are attributed to a variety of construction materials, insulations, furnishings, adhesives, cosmetics, house dusts, fungi and other indoor products.`,
                    number: '1(d)',
                    text: `What is sick building syndrome? Mention some of its major symptoms.`,
                    answer: `Sick building syndrome is a constellation of symptoms, common in poorly ventilated homes, characterized by a general feeling of malaise, headache, dizziness, and irritation of mucous membranes.  Other symptoms may include nausea, itching, aches, and pains.`,
                    marks: '2',
                    type: 'short'
                }
            ,
                {
                    id: 'q5',
                    passage: `Air pollution is an issue which concerns us all alike. One can willingly choose or reject a food, a drink or a life comfort, but unfortunately there is little choice for the air we breathe. All that is in the air is inhaled by one and all living in those surroundings. An air pollutant is defined as a substance which is present where it is normally not there or present in an amount exceeding normal concentrations. It could either be gaseous or a particulate matter. The important and harmful polluting gases are carbon monoxide, carbon dioxide, ozone and oxides of sulphur and nitrogen. The common particulate pollutants are the dusts of various inorganic or organic origins. Although we often talk of the outdoor air pollution caused by industrial and vehicular exhausts, the indoor pollution may prove to be as or a more important cause of health problems. Recognition of air pollution is relatively recent. It is not uncommon to experience a feeling of ‘suffocation’ in a closed environment. It is often ascribed to the lack of oxygen. Fortunately, however, the composition of air is remarkably constant all over the world. There is about 79 per cent nitrogen and 21 per cent oxygen in the air; the other gases forming a very small fraction. It is true that carbon dioxide exhaled out of lungs may accumulate in a closed and overcrowded place. But such an increase is usually small and temporary unless the room is really airtight. Exposure to poisonous gases such as carbon monoxide may occur in a closed room heated by burning coal inside. This may also prove to be fatal. What is more common in a poorly ventilated home is a vague constellation of symptoms described as the sick-building syndrome. It is characterized by a general feeling of malaise, headache, dizziness and irritation of mucous membranes. It may also be accompanied by nausea, itching, aches, pains and so on. Sick building syndrome is getting commoner in big cities with the small houses, which are generally over-furnished. Some of the important pollutants whose indoor concentrations exceed those of the outdoors include gases such as carbon monoxide, carbon dioxide, oxides of nitrogen and organic substances like spores, formaldehydes, hydrocarbon aerosols and allergens. The sources are attributed to a variety of construction materials, insulations, furnishings, adhesives, cosmetics, house dusts, fungi and other indoor products. Smoking of tobacco in a closed environment is an important source of indoor pollution. It may not be high quantitatively, but significantly hazardous for health. It is because of the fact that there are over 3,000 chemical constituents in tobacco smoke, which have been identified. These are harmful for human health. Obviously, the spectrum of pollution is very wide and our options are limited. Indoor pollution may be handled relatively easily by an individual. Moreover, the good work must start from one’s own house.`,
                    number: '1(e)',
                    text: `How is smoking of tobacco an important source of indoor air pollution?`,
                    answer: `Smoking in a closed environment introduces over 3,000 identified chemical constituents from tobacco smoke into the indoor air.  While not quantitatively high, these chemicals are significantly hazardous to health, making it an important source of indoor air pollution.`,
                    marks: '2',
                    type: 'short'
                }
            ,
                {
                    id: 'q6',
                    passage: `Air pollution is an issue which concerns us all alike. One can willingly choose or reject a food, a drink or a life comfort, but unfortunately there is little choice for the air we breathe. All that is in the air is inhaled by one and all living in those surroundings. An air pollutant is defined as a substance which is present where it is normally not there or present in an amount exceeding normal concentrations. It could either be gaseous or a particulate matter. The important and harmful polluting gases are carbon monoxide, carbon dioxide, ozone and oxides of sulphur and nitrogen. The common particulate pollutants are the dusts of various inorganic or organic origins. Although we often talk of the outdoor air pollution caused by industrial and vehicular exhausts, the indoor pollution may prove to be as or a more important cause of health problems. Recognition of air pollution is relatively recent. It is not uncommon to experience a feeling of ‘suffocation’ in a closed environment. It is often ascribed to the lack of oxygen. Fortunately, however, the composition of air is remarkably constant all over the world. There is about 79 per cent nitrogen and 21 per cent oxygen in the air; the other gases forming a very small fraction. It is true that carbon dioxide exhaled out of lungs may accumulate in a closed and overcrowded place. But such an increase is usually small and temporary unless the room is really airtight. Exposure to poisonous gases such as carbon monoxide may occur in a closed room heated by burning coal inside. This may also prove to be fatal. What is more common in a poorly ventilated home is a vague constellation of symptoms described as the sick-building syndrome. It is characterized by a general feeling of malaise, headache, dizziness and irritation of mucous membranes. It may also be accompanied by nausea, itching, aches, pains and so on. Sick building syndrome is getting commoner in big cities with the small houses, which are generally over-furnished. Some of the important pollutants whose indoor concentrations exceed those of the outdoors include gases such as carbon monoxide, carbon dioxide, oxides of nitrogen and organic substances like spores, formaldehydes, hydrocarbon aerosols and allergens. The sources are attributed to a variety of construction materials, insulations, furnishings, adhesives, cosmetics, house dusts, fungi and other indoor products. Smoking of tobacco in a closed environment is an important source of indoor pollution. It may not be high quantitatively, but significantly hazardous for health. It is because of the fact that there are over 3,000 chemical constituents in tobacco smoke, which have been identified. These are harmful for human health. Obviously, the spectrum of pollution is very wide and our options are limited. Indoor pollution may be handled relatively easily by an individual. Moreover, the good work must start from one’s own house.`,
                    number: '1(f)',
                    text: `Find a word in the passage which means “the state or process of dying from being deprived of air or unable to breathe”.`,
                    answer: `Suffocation`,
                    marks: '1',
                    type: 'short'
                }
            ,
                {
                    id: 'q7',
                    passage: `Air pollution is an issue which concerns us all alike. One can willingly choose or reject a food, a drink or a life comfort, but unfortunately there is little choice for the air we breathe. All that is in the air is inhaled by one and all living in those surroundings. An air pollutant is defined as a substance which is present where it is normally not there or present in an amount exceeding normal concentrations. It could either be gaseous or a particulate matter. The important and harmful polluting gases are carbon monoxide, carbon dioxide, ozone and oxides of sulphur and nitrogen. The common particulate pollutants are the dusts of various inorganic or organic origins. Although we often talk of the outdoor air pollution caused by industrial and vehicular exhausts, the indoor pollution may prove to be as or a more important cause of health problems. Recognition of air pollution is relatively recent. It is not uncommon to experience a feeling of ‘suffocation’ in a closed environment. It is often ascribed to the lack of oxygen. Fortunately, however, the composition of air is remarkably constant all over the world. There is about 79 per cent nitrogen and 21 per cent oxygen in the air; the other gases forming a very small fraction. It is true that carbon dioxide exhaled out of lungs may accumulate in a closed and overcrowded place. But such an increase is usually small and temporary unless the room is really airtight. Exposure to poisonous gases such as carbon monoxide may occur in a closed room heated by burning coal inside. This may also prove to be fatal. What is more common in a poorly ventilated home is a vague constellation of symptoms described as the sick-building syndrome. It is characterized by a general feeling of malaise, headache, dizziness and irritation of mucous membranes. It may also be accompanied by nausea, itching, aches, pains and so on. Sick building syndrome is getting commoner in big cities with the small houses, which are generally over-furnished. Some of the important pollutants whose indoor concentrations exceed those of the outdoors include gases such as carbon monoxide, carbon dioxide, oxides of nitrogen and organic substances like spores, formaldehydes, hydrocarbon aerosols and allergens. The sources are attributed to a variety of construction materials, insulations, furnishings, adhesives, cosmetics, house dusts, fungi and other indoor products. Smoking of tobacco in a closed environment is an important source of indoor pollution. It may not be high quantitatively, but significantly hazardous for health. It is because of the fact that there are over 3,000 chemical constituents in tobacco smoke, which have been identified. These are harmful for human health. Obviously, the spectrum of pollution is very wide and our options are limited. Indoor pollution may be handled relatively easily by an individual. Moreover, the good work must start from one’s own house.`,
                    number: '1(g)',
                    text: `Give an antonym of “reject”.`,
                    answer: `Accept`,
                    marks: '1',
                    type: 'short'
                }
            
            ]
        ,
            'section-b': [
                
                {
                    id: 'q8',
                    
                    number: '2',
                    text: `You are Anwesha/Anirban, Director of “Scholars’ Academy”, an institute that provides coaching to students for appearing in various competitive examinations. Write an advertisement for publication in a newspaper. (Word Limit: 50 words)`,
                    answer: `Scholars’ Academy: Achieve your competitive exam goals!  Expert coaching, personalized attention, proven success rates.  Limited seats available.  Enroll now! Call 9876543210.`,
                    marks: '5',
                    type: 'short'
                }
            ,
                {
                    id: 'q9',
                    
                    number: '2',
                    text: `Design a poster in not more than 50 words to create awareness about the need for energy conservation.`,
                    answer: `Save Energy, Save the Planet!  Switch off lights when leaving a room, unplug chargers, use energy-efficient appliances.  Small changes, big impact! Conserving energy reduces our carbon footprint and protects our environment.  Let's build a sustainable future, together.`,
                    marks: '5',
                    type: 'short'
                }
            ,
                {
                    id: 'q10',
                    
                    number: '3',
                    text: `You attended a Book Fair in your town organized by a local NGO in which a number of reputed publication houses of the country participated. Write a detailed account of the event in 100-125 words to be published in a newspaper.`,
                    answer: `Our town recently hosted a vibrant Book Fair, organised by a local NGO.  Reputed publishers showcased a diverse range of books, reflecting the NCERT's emphasis on promoting literacy and knowledge dissemination.  The fair fostered a strong sense of community, bringing together readers of all ages.  I witnessed enthusiastic participation, with children engrossed in storybooks and adults exploring academic texts and novels.  The event highlighted the importance of accessible and affordable books, aligning with the NCERT's commitment to inclusive education.  The fair's success underscores the vital role of NGOs in supplementing government initiatives to promote reading habits and a love for literature, crucial for holistic development as emphasized by the NCERT.  The experience was enriching, showcasing the power of books to inspire and educate.`,
                    marks: '10',
                    type: 'long'
                }
            ,
                {
                    id: 'q11',
                    
                    number: '3',
                    text: `You are Jahnavi/Javed. Your school has organized a Street Play on the occasion of the International Day Against Drug Abuse and Illicit Trafficking on June 26. Prepare a report on that event in 100-125 words to be published in your school magazine.`,
                    answer: `Our school observed the International Day Against Drug Abuse and Illicit Trafficking on June 26th with a powerful street play.  The performance, sensitively portraying the devastating consequences of drug addiction – from broken families to health deterioration, as highlighted in our NCERT Social Science lessons on social issues – captivated the audience.  Students enacted real-life scenarios, emphasizing the importance of saying no to drugs and seeking help.  The play effectively conveyed the message of prevention and rehabilitation, aligning with the NCERT's emphasis on health and well-being.  The impactful performance generated considerable awareness among students and teachers alike, prompting discussions on responsible citizenship and community support for those struggling with addiction.  The event concluded with a pledge to create a drug-free environment, reflecting the NCERT's focus on creating a healthy and safe society.`,
                    marks: '10',
                    type: 'long'
                }
            ,
                {
                    id: 'q12',
                    
                    number: '4',
                    text: `Write a letter to the Manager of a bank reporting the loss of your passbook and requesting him to issue a duplicate one.`,
                    answer: `[Your Name]
[Your Address]
[Your Phone Number]
[Your Email Address]

[Date]

The Manager
[Bank Name]
[Bank Address]

Subject: Loss of Passbook – Request for Duplicate

Dear Sir/Madam,

I am writing to inform you of the loss of my passbook for account number [Your Account Number]. I believe I lost it on [Date of loss] at [Location of loss, if known].  I am concerned about the security of my account and request you to issue me a duplicate passbook at your earliest convenience.

I understand that I may be required to provide necessary identification and complete the required formalities. I am ready to cooperate fully with your procedures.  I would appreciate it if you could inform me about the process and the documents required for obtaining a duplicate passbook.

Thank you for your time and assistance.

Sincerely,
[Your Signature]
[Your Typed Name]`,
                    marks: '10',
                    type: 'long'
                }
            ,
                {
                    id: 'q13',
                    
                    number: '4',
                    text: `You are President of the English Literary Forum of your college. Write a formal invitation inviting Dr. D. Baruah, a noted scholar to speak on the occasion of the “World Poetry Day” to be held on March 21.`,
                    answer: `The English Literary Forum of [College Name] cordially invites you, Dr. D. Baruah, a distinguished scholar, to be the keynote speaker at our celebration of World Poetry Day on March 21st.  Your expertise in [mention Dr. Baruah's area of expertise, if known, e.g.,  modern Indian poetry or post-colonial literature] would greatly enrich our event.  The program will commence at [Time] in [Venue] and will include [briefly mention one or two other planned activities, e.g., poetry recitation, open mic]. Your insightful address would be highly valued by our students and faculty. We eagerly await your confirmation by [date] at [contact information].  We would be honoured by your presence.  We have enclosed a detailed program schedule for your perusal.  Thank you for considering our invitation.`,
                    marks: '10',
                    type: 'long'
                }
            ,
                {
                    id: 'q14',
                    
                    number: '4',
                    text: `Draft an application for the post of a Sports Teacher in Udayan Girls High School, Dibrugarh in response to their advertisement that appeared in the Assam Tribune dated 10th February, 2023. Prepare a biodata to be enclosed. You are Sunil/Sunita.`,
                    answer: `To,
The Principal,
Udayan Girls High School,
Dibrugarh.

Sir/Madam,

Subject: Application for the post of Sports Teacher.

With reference to your advertisement in the Assam Tribune dated 10th February, 2023, I wish to express my keen interest in the post of Sports Teacher at your esteemed institution.  I possess [mention specific years] of experience in coaching various sports, including [list at least 2-3 sports, e.g., basketball, volleyball, athletics]. My expertise lies in [mention specific coaching skills or methodologies, e.g., developing training programs, fostering teamwork, promoting sportsmanship]. I am confident in my ability to motivate and guide students towards achieving their athletic potential while instilling in them the values of discipline and healthy competition.  I am a certified [mention any relevant certifications, e.g., physical education instructor, sports coach] and possess a deep understanding of sports pedagogy and child psychology.  My resume, enclosed herewith, provides further details of my qualifications and experience. I am eager to contribute to the vibrant sporting culture of Udayan Girls High School.

Thank you for your time and consideration.

Sincerely,

Sunil/Sunita


**Biodata**

**Name:** Sunil/Sunita
**Address:** [Your Address]
**Phone:** [Your Phone Number]
**Email:** [Your Email Address]
**Date of Birth:** [Your Date of Birth]
**Educational Qualifications:**
* [Degree/Diploma in Physical Education or related field] from [University/Institution] with [Percentage/CGPA]
* [Other relevant qualifications, e.g., coaching certifications]
**Experience:**
* [Job Title] at [Institution Name] from [Start Date] to [End Date] – [Brief description of responsibilities and achievements]
* [Job Title] at [Institution Name] from [Start Date] to [End Date] – [Brief description of responsibilities and achievements]
**Skills:**
* Expertise in [List sports and coaching skills]
* Excellent communication and interpersonal skills
* Ability to work independently and as part of a team
* Strong organizational and time management skills
**References:** Available upon request.`,
                    marks: '10',
                    type: 'long'
                }
            
            ]
        ,
            'section-c': [
                
                {
                    id: 'q15',
                    passage: `(a) The gentleman said to the salesman, “What is the price of this dictionary?” The salesman said to him, “It is a bit expensive. But I can give it to you at a 10 per cent discount”.
(b) I asked the old lady where Professor Sarmah lived. The lady replied regretfully that she didn’t know.
(c) The girl said to the teacher, “Madam, I am weak in English and seek your advice.” The teacher said, “Read the text thoroughly and try to express your ideas in simple correct English.”
(d) “Let’s buy some milk and prepare milkshake for us”, said Aruna. “The milkshake we’re drinking now is utterly tasteless.”`,
                    number: '5',
                    text: `Change the form of the narration of any two of the following sentences:`,
                    answer: `(a) The gentleman enquired about the price of the dictionary. The salesman replied that it was expensive but offered a 10% discount.

(b) I asked the old lady about Professor Sarmah's residence.  She sadly replied that she was unaware of his whereabouts.

(c) The girl told the teacher that she was weak in English and requested her advice. The teacher advised her to read the text thoroughly and express her ideas in simple, correct English.

(d) Aruna suggested buying milk to prepare a milkshake, commenting that the current one was tasteless.`,
                    marks: '4',
                    type: 'short'
                }
            ,
                {
                    id: 'q16',
                    passage: `(a) He was instructed by his coach to play that shot.
(b) Please give me some more time.
(c) Is the gardener watering the plants?
(d) Rome was not built in a day.
(e) The girl is reading a novel.
(f) I saw a road accident yesterday.`,
                    number: '6',
                    text: `Change the voice of any three of the following sentences:`,
                    answer: `(a) His coach instructed him to play that shot.  (Active to Passive)

(b)  More time should be given to me. (Active to Passive)

(e) A novel is being read by the girl. (Active to Passive)`,
                    marks: '3',
                    type: 'short'
                }
            ,
                {
                    id: 'q17',
                    passage: `(a) This family (live) in this place since 1970.
(b) She (go) home when we met her.
(c) We reached the stadium after the match (start).
(d) Ice (float) on water.
(e) If I (be) you, I would not do that.
(f) He suddenly realized that he (leave) the bag in the bus.
(g) We already (have) breakfast.`,
                    number: '7',
                    text: `Rewrite any five of the following sentences using the verbs given in brackets in their correct tense forms:`,
                    answer: `(a) has lived (Present Perfect Tense:  indicates an action that started in the past and continues to the present)

(b) was going (Past Continuous Tense: describes an action in progress when another action interrupted it)

(c) had started (Past Perfect Tense: shows an action completed before another action in the past)

(d) floats (Simple Present Tense: expresses a general truth or habitual action)

(e) were (Simple Past Tense: used in the 'if' clause of a second conditional sentence expressing a hypothetical situation)

(f) had left (Past Perfect Tense: indicates an action completed before another action in the past)

(g) have had (Present Perfect Tense: shows an action completed in the past with relevance to the present)`,
                    marks: '5',
                    type: 'short'
                }
            ,
                {
                    id: 'q18',
                    passage: `(a) They will come here ______ a month.
(b) I am sorry ______ what I have done.
(c) She usually falls ______ her bicycle.
(d) He is taller than you ______ three inches.
(e) I am not satisfied ______ my performance.
(f) The police ran ______ the thief.`,
                    number: '8',
                    text: `Rewrite any four of the following sentences filling in the blanks with appropriate prepositions:`,
                    answer: `(a) in
(b) for
(c) off
(d) by
(e) with
(f) after`,
                    marks: '4',
                    type: 'short'
                }
            ,
                {
                    id: 'q19',
                    passage: `(a) This fact is too evident to require any proof. (Use ‘so…that’ instead of ‘too…to’)
(b) I shall remember your help forever. (Make it negative without changing the meaning)
(c) Having completed her project here she returned to her native country. (Change it into a complex sentence)
(d) She is the tallest girl in the classroom. (Change it into comparative degree)
(e) No one can do this. (Make it interrogative)
(f) There is a slight difference between the two shades. (Rewrite the sentence by using the adjective form of ‘difference’)
(g) As he was ill, he could not appear in the examination. (Change it into a simple sentence)`,
                    number: '9',
                    text: `Rewrite any four of the following sentences as directed:`,
                    answer: `(a) The fact is so evident that it requires no proof.

(b) I shall never forget your help.

(c) After she had completed her project here, she returned to her native country.

(d) She is taller than any other girl in the classroom.

(e) Can anyone do this?

(f) There is a slight difference in shade between the two.  or There is a subtle difference of shade between the two.

(g) His illness prevented him from appearing in the examination.`,
                    marks: '4',
                    type: 'short'
                }
            
            ]
        ,
            'section-d': [
                
                {
                    id: 'q20',
                    passage: `“But soon,
I put that thought away and looked out at
Young
Trees sprinting, the merry children spilling
Out of their homes”`,
                    number: '10(a)',
                    text: `Read the following extracts and the questions that follow:
“But soon,
I put that thought away and looked out at
Young
Trees sprinting, the merry children spilling
Out of their homes”
Questions:
(i) Who looked out at the young trees?
(ii) Which thought did the speaker put away?
(iii) What do young sprinting trees signify?
(iv) What did the speaker see the children doing?`,
                    answer: `(i) The speaker, whose identity is not explicitly revealed in this excerpt, looked out at the young trees.

(ii) The poem doesn't explicitly state the thought the speaker put away.  However, the context suggests it was a negative or troubling thought, contrasted by the positive imagery of the sprinting trees and playful children.  The act of putting it away implies a conscious decision to focus on something more uplifting.

(iii) The "young sprinting trees" signify the vibrancy and energy of life, growth, and renewal.  They represent a positive and optimistic outlook, contrasting with whatever negative thought the speaker dismissed.  This imagery evokes a sense of dynamism and forward momentum.

(iv) The speaker saw the children spilling out of their homes, merrily playing. This image reinforces the theme of youthful energy and joy, mirroring the imagery of the sprinting trees.`,
                    marks: '4',
                    type: 'short'
                }
            ,
                {
                    id: 'q21',
                    passage: `“It would be an exotic moment
without rush, without engines;
we would all be together
in a sudden strangeness.”`,
                    number: '10(b)',
                    text: `Read the following extracts and the questions that follow:
“It would be an exotic moment
without rush, without engines;
we would all be together
in a sudden strangeness.”
Questions:
(i) What does ‘it’ refer to?
(ii) To whom is the poet speaking?
(iii) What would the moment be like?`,
                    answer: `(i) 'It' refers to a moment of peace and quietude, a stark contrast to the usual rushed and mechanized life.

(ii) The poet is speaking to all of humanity, inviting a shared experience of tranquility and unity.  The use of "we would all be together" indicates an inclusive address.

(iii) The moment would be characterized by "exotic strangeness," a sense of the unfamiliar and wonderful.  The absence of "rush" and "engines" suggests a peaceful and serene atmosphere, where people are united in a shared experience of quiet contemplation.  It implies a break from the usual noisy and hurried pace of modern life.`,
                    marks: '4',
                    type: 'short'
                }
            ,
                {
                    id: 'q22',
                    passage: `(i) Why was the roadside stand built?
(ii) How did the travellers on the highways react to the roadside stand?
(iii) What does Pablo Neruda wish to achieve by keeping quiet?
(iv) What kind of images does the poet use to signify her mother’s ageing decay in the poem ‘My Mother at Sixty-Six’?
(v) What, according to Keats, makes human beings love life in spite of troubles and sufferings?`,
                    number: '11',
                    text: `Answer any three of the following questions in 30-40 words:`,
                    answer: `(i) The roadside stand was built by the farmers in the hope of selling their produce and earning a livelihood.  It represented their desperate attempt to connect with the passing travellers and improve their economic condition.

(ii) Travellers on the highways largely ignored the roadside stand. They were indifferent to the farmers' plight, rushing past without stopping to buy anything. This highlights the apathy and disconnect between the rural poor and the urban affluent.

(iii) By keeping quiet, Pablo Neruda wishes to achieve a moment of profound understanding and unity.  He envisions a world where people pause from their activities, reflect on their shared humanity, and appreciate the interconnectedness of life.  This quietude allows for a deeper connection with nature and oneself.

(iv) In "My Mother at Sixty-Six," the poet uses images of frailness and decay to depict her mother's ageing.  The comparison of her mother's face to a "late winter's moon" and the description of her as "as a late winter's moon" and the description of her as "thin as a late winter's moon" evokes a sense of paleness and fragility.  The image of her being "as a late winter's moon" highlights the waning of life and the approaching end.

(v) According to Keats, the beauty of nature and the power of imagination are what make human beings love life despite troubles and sufferings.  The experience of beauty and the ability to create and appreciate art provide solace and meaning, enabling humans to transcend their difficulties and find joy in existence.`,
                    marks: '6',
                    type: 'short'
                }
            ,
                {
                    id: 'q23',
                    passage: `(a) What creatures did the writer notice on the Peacock Island?
(b) What are epiphytes?
(c) What did Gandhi do to improve the health condition in the Champaran villages?
(d) Which book by Louis Fischer has been reviewed as one of the best books ever written on Gandhi by Times Educational Supplement?
(e) Whom did Saheb observe standing at the fenced gate of the neighbouring club?
(f) Who is the writer of the story “The Last Lesson”?
(g) Which is the only occasion that Sophie gets to see Casey in person?
(h) Name the sports for which Sophie’s father had a strong passion.`,
                    number: '12',
                    text: `Answer any five of the following questions:`,
                    answer: `(a) On Peacock Island, the writer noticed several creatures including  monkeys,  squirrels, and various birds.

(b) Epiphytes are plants that grow on other plants, especially trees, for support, but do not derive nutrients from them. They obtain moisture and nutrients from the air, rain, and debris that collects around them.

(c) To improve the health condition in Champaran villages, Gandhi focused on improving sanitation and hygiene. He encouraged villagers to clean their surroundings and adopt better sanitation practices.  He also addressed the issue of malnutrition by promoting better dietary habits.

(d)  Louis Fischer's book, *The Life of Mahatma Gandhi*, has been reviewed as one of the best books ever written on Gandhi by the Times Educational Supplement.

(e) Saheb observed the well-dressed members of the neighbouring club standing at the fenced gate.

(f) Alphonse Daudet is the writer of the story "The Last Lesson".

(g) Sophie gets to see Casey in person only during the annual school sports day.

(h) Sophie's father had a strong passion for both cricket and football.`,
                    marks: '5',
                    type: 'short'
                }
            ,
                {
                    id: 'q24',
                    passage: `(a) Why did Sophie share her feelings with her brother Geoff and not with her father?
(b) Why, according to the writer, the advice she gave to Saheb seems hollow?
(c) What explanation does the author offer for the children not wearing footwear?
(d) What does Rowntree talk about often in ‘Memoirs of a Chota Sahib’?
(e) How was a solution to the problems of indigo sharecroppers of Champaran found?
(f) Why did M. Hamel write “Viva La France” before dismissing his class?
(g) What changes came over Frantz after he heard M. Hamel’s announcement?`,
                    number: '13',
                    text: `Answer any five in 30-40 words:`,
                    answer: `(a) Sophie shared her feelings with Geoff because he was closer to her age and understood her anxieties better than her father, who might not have empathized with her teenage concerns.

(b) The writer feels her advice to Saheb is hollow because it's unrealistic;  Saheb's poverty and lack of opportunities make the idea of education for a better future seem unattainable.  The advice ignores the harsh realities of his life.

(c) The author explains that the children don't wear footwear due to poverty; it's a consequence of their deprived circumstances and lack of access to basic necessities.

(d) In ‘Memoirs of a Chota Sahib’, Rowntree frequently discusses the social and economic disparities between the British and Indians, highlighting the exploitative nature of colonial rule.

(e) The solution to the indigo sharecroppers' problems in Champaran was found through Gandhiji's non-violent resistance and investigation.  He exposed the exploitative nature of the indigo contracts, leading to the landlords' compromise and the eventual release of the sharecroppers from unfair agreements.

(f) M. Hamel wrote "Viva La France" to express his patriotism and sorrow at the loss of his native language and culture under Prussian rule. It was a final act of defiance and love for his country.

(g) After M. Hamel's announcement, Frantz experienced a profound change. He regretted his past negligence towards school and his language, realizing the importance of his heritage.  He felt remorse and a newfound respect for his teacher and his native language.`,
                    marks: '10',
                    type: 'short'
                }
            ,
                {
                    id: 'q25',
                    passage: `(a) “Civil disobedience had triumphed, the first time in modern India”—Show, referring to the prose-piece ‘Indigo’, how this had happened?
(b) Describe the author’s experience with bats in the Rajapara forest bungalow as depicted in ‘Memoirs of a Chota Sahib’.`,
                    number: '14',
                    text: `Answer any one of the following questions in 80-100 words:`,
                    answer: `(a) In "Indigo", the triumph of civil disobedience stemmed from the villagers' collective refusal to pay the exorbitant indigo tax imposed by the British.  Their non-violent resistance, spearheaded by Rajkumar Shukla's persistence and Gandhi's leadership, forced the British planters to concede and withdraw the unjust demands.  This successful non-cooperation demonstrated the power of Satyagraha and marked a significant victory for the Indian freedom struggle.  The planters' eventual surrender showcased the effectiveness of mass civil disobedience in achieving political goals.

(b) In "Memoirs of a Chota Sahib," the author describes his Rajapara forest bungalow as being infested with bats.  He recounts their nocturnal activities, their droppings accumulating on the floor, and the unsettling feeling of their presence. The bats, flying in and out of the cracks and crevices, created a constant, eerie atmosphere.  The author's experience highlights the challenges and discomforts of living in a remote, rustic setting during the British Raj, contrasting the idealized image of colonial life with the realities faced by its officials.`,
                    marks: '5',
                    type: 'long'
                }
            ,
                {
                    id: 'q26',
                    passage: `(a) What are the different ways in which Mr. Lamb tries to change Derry’s attitude to life?
(b) Describe the ironical ending of the story, “The Tiger King”.
(c) There are moments in life when we have to make hard choices between our roles as private individuals and as citizens with a sense of national loyalty. Discuss with reference to the story, “The Enemy”.`,
                    number: '15',
                    text: `Answer any one of the following questions in 125-150 words:`,
                    answer: `(a) Mr. Lamb employs several strategies to alter Derry's pessimistic outlook. He initially uses gentle persuasion, challenging Derry's self-deprecating view of his burnt face.  He then employs a subtle shift in focus, diverting Derry's attention from his perceived ugliness to the beauty of nature, specifically his garden.  Finally, he uses his own disability as a counterpoint, demonstrating that physical imperfections do not define a person's worth or happiness.  He encourages Derry to find joy and self-acceptance.

(b) The ironic ending of "The Tiger King" lies in the Maharaja's ultimate demise at the hands of a tiger, ironically fulfilling the prophecy he sought to defy.  He spent his life hunting tigers, believing himself superior, only to be killed by a seemingly insignificant, ordinary tiger. This ironic twist highlights the futility of his arrogance and his inability to control fate, despite his obsessive pursuit of power and control.

(c) In "The Enemy," Dr. Sadao faces a profound conflict between his personal ethics as a doctor and his national loyalty to Japan.  His duty as a physician compels him to save the American soldier's life, regardless of his nationality.  However, his loyalty to his country dictates that he should report the enemy soldier.  He grapples with this dilemma, ultimately choosing to prioritize his professional oath and human compassion, even at the risk of severe consequences.  This internal struggle reveals the complex interplay between personal morality and national duty, highlighting the difficult choices individuals face during times of conflict.`,
                    marks: '7',
                    type: 'long'
                }
            ,
                {
                    id: 'q27',
                    passage: `(a) Why does the Tiger King get his name?
(b) Why did the servants leave Dr. Sadao’s house?
(c) Which trait of Mr. Lamb attracted Derry towards him?
(d) Why did it take Bama to reach home in 30 minutes instead of 10 minutes?
(e) What is the significance of Uruka?
(f) How is the Meji made?`,
                    number: '16',
                    text: `Answer any four of the following questions in 30-40 words:`,
                    answer: `(a) The Tiger King earned his name due to his boastful claim of killing one hundred tigers, fulfilling a prophecy.

(b) Dr. Sadao's servants left because they feared his association with an enemy soldier, jeopardizing their loyalty and safety.  Their ingrained societal prejudices against the American soldier outweighed their loyalty to their employer.

(c) Mr. Lamb's acceptance of his disability, his cheerful and optimistic nature, and his ability to find joy despite his physical limitations attracted Derry.  This contrasted sharply with Derry's own self-consciousness about his facial scar.

(d) Bama's journey home took 30 minutes instead of 10 because she was distracted and delayed by the incident of the caste discrimination she witnessed, leading to a prolonged walk and conversation with Annan.

(e) Uruka is significant as it marks the end of the harvest season in the Mizo society, signifying a time of celebration, feasting, and community bonding. It is a crucial cultural event.

(f) The Meji is made by mixing rice flour, water, and salt, then steaming it in bamboo tubes.  The mixture is then cooked over a fire until it becomes a sticky, sweet delicacy.`,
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
                    {/* <span className="marks-badge">{q.marks} mark{q.marks !== '1' ? 's' : ''}</span> */}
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

       .app header {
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
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          padding: 20px;
          cursor: pointer;
          background: #f8f9fa;
          position: relative;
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
          flex-grow: 1;
        }

        .marks-badge {
          position: absolute;
          top: 10px;
          right: 80px;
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
          border-top: 1px solid #eee;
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
            flex-direction: column;
            align-items: flex-start;
          }
          
          .toggle-btn {
            margin-left: 0;
            margin-top: 10px;
            align-self: flex-end;
          }
          
          .marks-badge {
            position: static;
            margin-top: 10px;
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

export default ExamSolutions2312eng;
