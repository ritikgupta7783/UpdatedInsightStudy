import React, { useState } from 'react';

const ExamSolutions212history = () => {
  const [expandedQuestions, setExpandedQuestions] = useState({});
  const [activeSection, setActiveSection] = useState('section-1');
  const [searchTerm, setSearchTerm] = useState('');

  const toggleQuestion = (questionId) => {
    setExpandedQuestions(prev => ({
      ...prev,
      [questionId]: !prev[questionId]
    }));
  };

  const toggleAllQuestions = (expand) => {
    const allQuestionIds = ['q1','q2','q3','q4','q5','q6','q7','q8','q9','q10','q11','q12','q13','q14','q15','q16','q17','q18','q19','q20','q21','q22','q23','q24','q25','q26','q27','q28','q29','q30','q31','q32','q33','q34','q35','q36','q37','q38','q39','q40','q41','q42','q43','q44','q45','q46','q47','q48','q49','q50','q51','q52','q53','q54','q55'];
    const newState = {};
    allQuestionIds.forEach(id => {
      newState[id] = expand;
    });
    setExpandedQuestions(newState);
  };

  const questions = {
    
            'section-1': [
                
                {
                    id: 'q1',
                    
                    number: '1(a)',
                    text: `Where was the Indus Valley Civilization discovered first?`,
                    answer: `Harappa.`,
                    marks: '1',
                    type: 'short'
                }
            ,
                {
                    id: 'q2',
                    
                    number: '1(b)',
                    text: `Name the first Mahajanapada.`,
                    answer: `Magadha.`,
                    marks: '1',
                    type: 'short'
                }
            ,
                {
                    id: 'q3',
                    
                    number: '1(c)',
                    text: `Name one of the grains found at the Harappan sites.`,
                    answer: `Wheat.`,
                    marks: '1',
                    type: 'short'
                }
            ,
                {
                    id: 'q4',
                    
                    number: '1(d)',
                    text: `Who authored ‘Chakaripheti Buranji’?`,
                    answer: `'Chakaripheti Buranji' was authored by  Sukha Upadhyaya.`,
                    marks: '1',
                    type: 'short'
                }
            ,
                {
                    id: 'q5',
                    
                    number: '1(e)',
                    text: `During whose reign was the Umananda temple at Guwahati built?`,
                    answer: `The Umananda temple at Guwahati was built during the reign of Ahom king  Gadadhar Singha.`,
                    marks: '1',
                    type: 'short'
                }
            ,
                {
                    id: 'q6',
                    
                    number: '1(f)',
                    text: `Who was the first woman Bhikkhuni?`,
                    answer: `Mahaprajapati Gotami.`,
                    marks: '1',
                    type: 'short'
                }
            ,
                {
                    id: 'q7',
                    
                    number: '1(g)',
                    text: `Who was the first woman ruler of the Ahom Kingdom?`,
                    answer: `Queen Kunti was the first woman ruler of the Ahom Kingdom.`,
                    marks: '1',
                    type: 'short'
                }
            ,
                {
                    id: 'q8',
                    
                    number: '1(h)',
                    text: `Who was the author of ‘Rihla’?`,
                    answer: `Ibn Battuta`,
                    marks: '1',
                    type: 'short'
                }
            ,
                {
                    id: 'q9',
                    
                    number: '1(i)',
                    text: `Who was the physician of Mughal Prince Dara Shukoh?`,
                    answer: `François Bernier.`,
                    marks: '1',
                    type: 'short'
                }
            ,
                {
                    id: 'q10',
                    
                    number: '1(j)',
                    text: `Name the favourite calligraphy of Akbar.`,
                    answer: `Nasta'liq.`,
                    marks: '1',
                    type: 'short'
                }
            ,
                {
                    id: 'q11',
                    
                    number: '1(k)',
                    text: `Name the first British colony in India.`,
                    answer: `Surat.`,
                    marks: '1',
                    type: 'short'
                }
            ,
                {
                    id: 'q12',
                    
                    number: '1(l)',
                    text: `In which year did the British government abolish the sati system in India?`,
                    answer: `1829`,
                    marks: '1',
                    type: 'short'
                }
            ,
                {
                    id: 'q13',
                    
                    number: '1(m)',
                    text: `Who termed the Revolt of 1857 as the first war of Indian Independence?`,
                    answer: `V.D. Savarkar.`,
                    marks: '1',
                    type: 'short'
                }
            ,
                {
                    id: 'q14',
                    
                    number: '1(n)',
                    text: `In which year was the capital of India shifted to Delhi from Calcutta?`,
                    answer: `1911`,
                    marks: '1',
                    type: 'short'
                }
            ,
                {
                    id: 'q15',
                    
                    number: '1(o)',
                    text: `Who was the first editor of ‘Junaki’?`,
                    answer: `Raja Ram Mohan Roy`,
                    marks: '1',
                    type: 'short'
                }
            ,
                {
                    id: 'q16',
                    
                    number: '1(p)',
                    text: `When was the first railway started in India?`,
                    answer: `The first railway line in India was started in 1853.`,
                    marks: '1',
                    type: 'short'
                }
            
            ]
        ,
            'section-2': [
                
                {
                    id: 'q17',
                    
                    number: '2(a)',
                    text: `Mention any two characteristics of the Harappan Civilization.`,
                    answer: `Two characteristics of the Harappan Civilization are its well-planned cities with sophisticated drainage systems and standardized weights and measures.`,
                    marks: '2',
                    type: 'short'
                }
            ,
                {
                    id: 'q18',
                    
                    number: '2(b)',
                    text: `Name any two important sites of the Harappan Civilization.`,
                    answer: `Mohenjo-daro and Harappa.`,
                    marks: '2',
                    type: 'short'
                }
            ,
                {
                    id: 'q19',
                    
                    number: '2(c)',
                    text: `What metals did the Harappans procure from ‘Khetri region of Rajasthan and Kolar of Karnataka?`,
                    answer: `Copper and possibly some lead.`,
                    marks: '2',
                    type: 'short'
                }
            ,
                {
                    id: 'q20',
                    
                    number: '2(d)',
                    text: `Where and when did the peasant revolt first take place in Assam?`,
                    answer: `The first peasant revolt in Assam took place in the 1860s in the Goalpara district.`,
                    marks: '2',
                    type: 'short'
                }
            ,
                {
                    id: 'q21',
                    
                    number: '2(e)',
                    text: `What is Mahayana?`,
                    answer: `Mahayana Buddhism, meaning "Great Vehicle,"  emphasized the Bodhisattva ideal.  Bodhisattvas are enlightened beings who postpone their own Nirvana to help others achieve enlightenment.  This contrasted with Theravada Buddhism's focus on individual enlightenment.`,
                    marks: '2',
                    type: 'short'
                }
            ,
                {
                    id: 'q22',
                    
                    number: '2(f)',
                    text: `When did Mirjumla invade Assam? Which author accompanied him?`,
                    answer: `Mir Jumla invaded Assam in 1662.  The author, Kālidāsa, accompanied him.`,
                    marks: '2',
                    type: 'short'
                }
            ,
                {
                    id: 'q23',
                    
                    number: '2(g)',
                    text: `What were the right occupations of the Kshayatriyas?`,
                    answer: `According to the NCERT, the Kshatriyas were the warrior class.  Their primary occupation was warfare and protecting the kingdom.  They also held administrative positions.`,
                    marks: '2',
                    type: 'short'
                }
            ,
                {
                    id: 'q24',
                    
                    number: '2(h)',
                    text: `Write any two limitations of inscriptional evidence.`,
                    answer: `Firstly, inscriptions are not always easily decipherable, especially those written in less-known scripts or damaged over time.  Secondly, they often represent the perspective of the ruling elite, neglecting the voices and experiences of ordinary people.`,
                    marks: '2',
                    type: 'short'
                }
            ,
                {
                    id: 'q25',
                    
                    number: '2(i)',
                    text: `Why did Abul Fazal describe painting as magical art?`,
                    answer: `Abul Fazl described painting as a magical art because it could depict the unseen, the impossible, and the divine.  It possessed the power to transcend reality and create illusions, capturing the essence of a subject beyond mere physical representation.`,
                    marks: '2',
                    type: 'short'
                }
            ,
                {
                    id: 'q26',
                    
                    number: '2(j)',
                    text: `What do you understand by ‘Kitabkhana’?`,
                    answer: `Kitabkhana refers to a royal library, particularly prevalent during the Mughal period.  It housed a vast collection of manuscripts, often including religious texts, historical chronicles, and literary works.  These libraries were not just repositories of books but also centers of intellectual activity and scholarship.`,
                    marks: '2',
                    type: 'short'
                }
            ,
                {
                    id: 'q27',
                    
                    number: '2(k)',
                    text: `Name any two Sufi saints of Medieval India.`,
                    answer: `Khwaja Moinuddin Chishti and Nizamuddin Auliya.`,
                    marks: '2',
                    type: 'short'
                }
            ,
                {
                    id: 'q28',
                    
                    number: '2(l)',
                    text: `What were ‘zimma’ and ‘jizya’?`,
                    answer: `‘Zimmis’ were non-Muslim subjects of the Islamic empire who were granted protection under the *dhimmi* system in exchange for paying a tax called *jizya*.  Jizya was a poll tax levied on adult male non-Muslims.`,
                    marks: '2',
                    type: 'short'
                }
            ,
                {
                    id: 'q29',
                    
                    number: '2(m)',
                    text: `Who established the Vijaynagar Empire and when?`,
                    answer: `Harihara I and Bukka Raya established the Vijayanagara Empire in 1336.`,
                    marks: '2',
                    type: 'short'
                }
            ,
                {
                    id: 'q30',
                    
                    number: '2(n)',
                    text: `What are White Town and Black Town?`,
                    answer: `White Town and Black Town were segregated residential areas in colonial Indian cities, particularly prevalent in Madras (Chennai).  White Town housed the British and other European officials, characterized by wide roads, large bungalows, and European-style architecture. Black Town, in contrast, was densely populated by Indians, with narrow streets and traditional Indian houses.  This segregation reflected the racial hierarchy of colonial society.`,
                    marks: '2',
                    type: 'short'
                }
            ,
                {
                    id: 'q31',
                    
                    number: '2(o)',
                    text: `Why did Mahatma Gandhi consider Hindustani to be the national language of India?`,
                    answer: `Gandhiji considered Hindustani, a blend of Hindi and Urdu, as the national language because it was understood by a large section of the Indian population, transcending regional linguistic barriers.  He believed it could foster national unity and communication amongst diverse communities.`,
                    marks: '2',
                    type: 'short'
                }
            ,
                {
                    id: 'q32',
                    
                    number: '2(p)',
                    text: `Mention two women leaders of the Revolt of 1857.`,
                    answer: `Rani Lakshmibai of Jhansi and Begum Hazrat Mahal of Awadh.`,
                    marks: '2',
                    type: 'short'
                }
            ,
                {
                    id: 'q33',
                    
                    number: '2(q)',
                    text: `Who called for ‘Direct Action’ and which day was chosen for it?`,
                    answer: `The Muslim League, under the leadership of Muhammad Ali Jinnah, called for 'Direct Action'.  August 16, 1946 was chosen as the day for this action.`,
                    marks: '2',
                    type: 'short'
                }
            
            ]
        ,
            'section-3': [
                
                {
                    id: 'q34',
                    
                    number: '3(a)',
                    text: `Give a description of the town planning of the Harappan Civilization.`,
                    answer: `Harappan towns were meticulously planned, exhibiting remarkable urban design.  They were characterized by a grid pattern of streets, intersecting at right angles, dividing the city into rectangular blocks.  Major streets were wider than smaller lanes, suggesting a sophisticated understanding of traffic management.  The cities were divided into two main parts: the citadel, a raised area possibly used for administrative and religious purposes, and the lower town, where most people lived.  Evidence suggests the presence of public baths, granaries, and drainage systems, indicating a high level of civic planning and sanitation.  Standardized bricks were used in construction, demonstrating advanced technological skills and efficient resource management.  The uniformity in town planning across different sites suggests a centralized authority overseeing urban development.`,
                    marks: '4',
                    type: 'long'
                }
            ,
                {
                    id: 'q35',
                    
                    number: '3(b)',
                    text: `Give a brief description of the administrative system of the Ahoms.`,
                    answer: `The Ahom administrative system was a complex hierarchical structure.  At its apex was the *Swargadeo*, the king, who held absolute power.  Below him were various officials, including the *Borphukan* (military commander), *Borbarua* (revenue minister), and *Saikia* (district officer).  The kingdom was divided into administrative units, with officials responsible for revenue collection, law and order, and military affairs.  The system relied heavily on a combination of hereditary and appointed officials, ensuring a blend of loyalty and competence.  A strong military organization supported the administration, crucial for maintaining control over a large and diverse population.`,
                    marks: '4',
                    type: 'long'
                }
            ,
                {
                    id: 'q36',
                    
                    number: '3(c)',
                    text: `How could men and women acquire wealth according to “Manusmriti”?`,
                    answer: `According to the Manusmriti, men could acquire wealth through inheritance, performing their prescribed duties (dharma),  and through various occupations like agriculture, trade, and service. Women, however, primarily acquired wealth through marriage, as their inheritance rights were significantly restricted.  They could receive gifts or inheritances from their fathers or husbands, but their control over property was generally limited.  Their primary economic role was within the domestic sphere.`,
                    marks: '4',
                    type: 'long'
                }
            ,
                {
                    id: 'q37',
                    
                    number: '3(d)',
                    text: `Make a note on the social system seen in the Mahabharata.`,
                    answer: `The Mahabharata depicts a complex social system rooted in the *varna* system,  with Brahmins (priests), Kshatriyas (warriors and rulers), Vaishyas (merchants and traders), and Shudras (labourers) forming the four main *varnas*.  The epic showcases the ideal of *dharma* (righteous conduct) within this framework, but also highlights its inherent inequalities and contradictions.  We see instances of *Kshatriya* dharma being prioritized, with warfare and political maneuvering central to the narrative.  However, the characters' actions often deviate from ideal *varna* duties, revealing the system's limitations and the fluidity of social boundaries.  For example, Krishna, a *Kshatriya*, acts as a charioteer and advisor, transcending strict occupational roles.  The epic also portrays the plight of those outside the *varna* system, the *untouchables*, highlighting the social injustices prevalent in the society.  The Mahabharata thus presents a nuanced picture of the *varna* system, showcasing both its idealized structure and its practical complexities and inconsistencies.`,
                    marks: '4',
                    type: 'long'
                }
            ,
                {
                    id: 'q38',
                    
                    number: '3(e)',
                    text: `Mention the causes of the rise of Magadha.`,
                    answer: `The rise of Magadha was due to several factors.  Its fertile land, located in the Ganga valley, provided ample agricultural resources supporting a large population.  The strategic location at the confluence of major rivers facilitated trade and communication.  The use of iron technology gave Magadha a military advantage, enabling them to conquer neighboring kingdoms.  Finally, strong and ambitious rulers like Bimbisara and Ajatashatru implemented effective administrative and military strategies, consolidating power and expanding the kingdom's territory.`,
                    marks: '4',
                    type: 'long'
                }
            ,
                {
                    id: 'q39',
                    
                    number: '3(f)',
                    text: `Make a note on the teaching of the Buddha.`,
                    answer: `The Buddha's teachings, primarily found in the Pali Canon, centre around the Four Noble Truths.  These truths explain the nature of suffering (dukkha), its origin (samudaya), its cessation (nirodha), and the path to its cessation (magga).  The path, the Eightfold Path, involves right understanding, thought, speech, action, livelihood, effort, mindfulness, and concentration.  This path emphasizes ethical conduct, mental discipline, and wisdom to overcome craving and attachment, the root causes of suffering.  The concept of karma and rebirth is also central, highlighting the consequences of actions and the cyclical nature of existence unless one achieves Nirvana, the ultimate liberation from this cycle.  His teachings rejected the Vedic rituals and emphasized personal spiritual development through self-discipline and meditation.`,
                    marks: '4',
                    type: 'long'
                }
            ,
                {
                    id: 'q40',
                    
                    number: '3(g)',
                    text: `Discuss about the fortification of Vijaynagar.`,
                    answer: `Vijayanagara's fortifications were a crucial aspect of its military strength and urban planning.  They consisted of massive stone walls, often several kilometres long, with strategically placed gateways, bastions, and watchtowers.  These walls, built using sophisticated techniques, were designed to withstand siege warfare.  The city's location, often on a strategically advantageous site, further enhanced its defensibility.  The fortifications were not merely defensive structures; they also served to demarcate the city's boundaries and project an image of power and grandeur.  The impressive scale of these fortifications reflects the kingdom's advanced engineering capabilities and its commitment to security.`,
                    marks: '4',
                    type: 'long'
                }
            ,
                {
                    id: 'q41',
                    
                    number: '3(h)',
                    text: `Make a note on the sources to reconstruct the Sufi tradition.`,
                    answer: `Sufi tradition is reconstructed using diverse sources.  These include hagiographies (accounts of saints' lives), which often blend historical details with legendary elements.  Secondly,  the works of Sufi poets like Rumi and Kabir provide insights into their beliefs and practices.  Thirdly,  the writings of scholars and travellers who interacted with Sufi orders offer valuable perspectives. Finally,  architectural remains like shrines and khanqahs (Sufi monasteries) also contribute to our understanding of the tradition's spatial and social dimensions.`,
                    marks: '4',
                    type: 'long'
                }
            ,
                {
                    id: 'q42',
                    
                    number: '3(i)',
                    text: `Who coined the terms ‘great’ and ‘little’ traditions and why? What do ‘great’ and ‘little’ traditions mean?`,
                    answer: `Robert Redfield coined the terms 'great' and 'little' traditions.  He used them to distinguish between the religious and cultural traditions of the elite (great tradition) and the folk traditions of the common people (little tradition).  The 'great tradition' refers to the codified, often written, religious and philosophical systems of the elite, usually associated with urban centers and powerful institutions.  Examples include Brahmanical Hinduism or the teachings of major religious figures. The 'little tradition' encompasses the local, often oral, customs, beliefs, and practices of the common people in rural areas. These traditions are often syncretic, blending elements from the great tradition with local beliefs and practices.  Redfield believed these traditions interacted and influenced each other, with the great tradition often providing a framework for the little tradition, while the little tradition contributed to the dynamism and adaptation of the great tradition.  However, this model has been criticized for its inherent hierarchical structure and its tendency to essentialize both traditions.`,
                    marks: '7',
                    type: 'long'
                }
            ,
                {
                    id: 'q43',
                    
                    number: '3(j)',
                    text: `Discuss about the role of the zamindars in the Mughal period.`,
                    answer: `Zamindars in the Mughal period played a crucial role in the administration and revenue collection system.  They were essentially intermediaries between the peasantry and the state.  Their responsibilities included collecting land revenue from the peasants and remitting it to the Mughal emperor.  However, their power varied across regions and time periods.  Some zamindars were powerful local elites who wielded considerable influence, while others were appointed by the state.  The Mughal emperors attempted to control the zamindars through various measures, including periodic surveys and assessments of land revenue (like the *Zabt* and *Bandobast* systems).  Despite these efforts, zamindars often enjoyed considerable autonomy and sometimes even challenged the authority of the state, leading to conflicts and rebellions.  Their role, therefore, was complex, encompassing both cooperation and conflict with the Mughal administration.`,
                    marks: '4',
                    type: 'long'
                }
            ,
                {
                    id: 'q44',
                    
                    number: '3(k)',
                    text: `How did the Paharias use the forests for their livelihood?`,
                    answer: `The Paharias, a tribal group, depended heavily on the forests for their subsistence.  They practiced shifting cultivation, clearing patches of forest for cultivation and then moving on after a few years when the soil's fertility declined.  Forest products like mahua flowers, sal seeds, and various fruits and roots formed a crucial part of their diet.  Hunting and gathering of forest produce supplemented their agricultural activities.  The forests also provided them with materials for building their houses and making tools.  Essentially, the forest was the source of their food, shelter, and livelihood.`,
                    marks: '4',
                    type: 'long'
                }
            ,
                {
                    id: 'q45',
                    
                    number: '3(l)',
                    text: `What were the concerns that influenced the British in their town planning in India in the 19th century?`,
                    answer: `British town planning in 19th century India was driven by several concerns.  Firstly, the need for efficient administration and military control influenced the layout of cities.  New cantonments and administrative centres were built with wide roads and open spaces to facilitate troop movement and prevent rebellions, as seen in the planned cities like Shimla. Secondly,  public health concerns, particularly regarding sanitation and disease prevention, played a significant role.  The British aimed to improve hygiene by introducing improved drainage systems and water supply, though often neglecting the needs of the local population.  Finally, the desire to create a visual representation of British power and imperial dominance shaped urban design.  European architectural styles were adopted, creating a stark contrast with existing Indian urban forms, reflecting the colonial power dynamic.`,
                    marks: '4',
                    type: 'long'
                }
            ,
                {
                    id: 'q46',
                    
                    number: '3(m)',
                    text: `How did the Indians carry out the programme of the Quit India Movement?`,
                    answer: `The Quit India Movement, launched in August 1942, saw Indians employing a variety of methods.  It wasn't a centrally organised, top-down movement, but rather a spontaneous upsurge of defiance.  People from all walks of life participated, including students, peasants, and workers.  They employed methods like strikes, boycotts of British goods and institutions, and the disruption of government services.  Many formed parallel governments in rural areas, showcasing self-governance.  The movement also witnessed acts of sabotage and non-violent resistance, though some instances of violence did occur.  The participation of women was significant, with many actively participating in protests and demonstrations.  The movement, though brutally suppressed by the British, demonstrated the widespread desire for independence and the capacity of Indians to organise and resist colonial rule.`,
                    marks: '4',
                    type: 'long'
                }
            ,
                {
                    id: 'q47',
                    
                    number: '3(n)',
                    text: `What was Permanent Settlement? Why did the zamindars fail to meet the revenue demand?`,
                    answer: `Permanent Settlement, introduced by Lord Cornwallis in 1793, was a revenue system in Bengal, Bihar, and parts of Uttar Pradesh.  It granted zamindars (landlords) permanent rights to their land in exchange for a fixed revenue payment to the British East India Company.  Zamindars failed to meet the revenue demand primarily due to several factors.  Firstly, the fixed revenue demand was often very high, leaving little for the zamindars after collecting rent from peasants.  Secondly,  many zamindars were inefficient in collecting rent, facing resistance from peasants who were often impoverished and unable to pay.  Thirdly,  the system encouraged zamindars to focus on maximizing short-term profits rather than long-term improvements in agriculture, leading to land degradation and reduced productivity.  Finally,  natural calamities like floods and famines severely impacted agricultural output, making it difficult for zamindars to meet their fixed revenue obligations.`,
                    marks: '4',
                    type: 'long'
                }
            ,
                {
                    id: 'q48',
                    
                    number: '3(o)',
                    text: `What do you mean by Oral Sources? How does it help in writing history of the partition of India?`,
                    answer: `Oral sources refer to accounts of the past that are transmitted through speech, rather than written documents.  These include personal narratives, eyewitness testimonies, songs, folktales, and interviews.  For the history of the Partition of India, oral sources are crucial because they offer firsthand experiences and perspectives often missing from official records.  They help historians understand the lived realities of individuals during the Partition – the violence, displacement, and trauma experienced by ordinary people.  For example, oral accounts can reveal the emotional impact of Partition on families, the strategies used for survival, and the diverse ways in which communities coped with the upheaval.  These personal narratives supplement official documents, providing a richer and more nuanced understanding of this complex historical event.  The limitations of official records, which may be biased or incomplete, are overcome by the richness and detail provided by oral accounts.`,
                    marks: '4',
                    type: 'long'
                }
            ,
                {
                    id: 'q49',
                    
                    number: '3(p)',
                    text: `Discuss the role of women in the Mughal Royal family.`,
                    answer: `Women in the Mughal royal family held significant, albeit often confined, roles.  While their public lives were restricted, they wielded considerable influence within the harem.  Empresses and princesses often acted as patrons of the arts, commissioning paintings, literature, and architecture.  Their opinions and advice were sought by emperors, particularly in matters of courtly life and family affairs.  For example, Nur Jahan's influence on Jahangir's reign is well documented, showcasing their involvement in political decision-making.  However, their power was largely indirect and dependent on their relationship with the emperor.  Their lives were also shaped by the norms of purdah, limiting their direct participation in public affairs.  The extent of their influence varied across different reigns and individual personalities, but their presence and impact on Mughal culture and politics cannot be ignored.`,
                    marks: '4',
                    type: 'long'
                }
            
            ]
        ,
            'section-4': [
                
                {
                    id: 'q50',
                    passage: `For men, the Manusmriti declares, there are seven means of acquiring wealth: inheritance, finding, purchase, conquest, investment, work and acceptance of gifts from good people. For women, there are six means of acquiring wealth: What was given in front of the fire (marriage) or the bridal procession, or as a token of affection, and what she got from her brother, mother or father. She could also acquire wealth through any subsequent gift and whatever her ‘affectionate’ husband might give her.`,
                    number: '4(a)',
                    text: `How could men and women acquire wealth?`,
                    answer: `Men could acquire wealth through seven means: inheritance, finding lost property, purchase, conquest (through war or other means), investment, their own work, and accepting gifts from respectable individuals.  Women, according to the Manusmriti, had six ways:  wealth received during the wedding ceremony (marriage), gifts from her family (brother, mother, father), subsequent gifts, and gifts from her husband.  The text highlights a significant difference in the number and types of avenues available to men and women for acquiring wealth, reflecting the patriarchal social structure of the time.  The limited options for women emphasize their dependence on male relatives and husbands.`,
                    marks: '6',
                    type: 'long'
                }
            ,
                {
                    id: 'q51',
                    passage: `Most Asokan inscriptions were in the Prakrit language while those in the northwest of the subcontinent were in Aramaic and Greek. Most Prakrit inscriptions were written in the Brahmi script; however, some, in the northwest, were written in Kharosthi. The Aramaic and Greek scripts were used for inscriptions in Afghanistan.`,
                    number: '4(b)',
                    text: `Language and Scripts`,
                    answer: `Asoka's inscriptions reveal the multilingual and multicultural nature of his empire.  The majority were in Prakrit, a language derived from Sanskrit and widely spoken across the subcontinent, primarily using the Brahmi script.  This reflects the widespread use of Prakrit and Brahmi in the Mauryan empire's core regions. However,  in the northwestern provinces, bordering regions like Afghanistan, the inscriptions were in Aramaic and Greek, reflecting the influence of earlier empires and the diverse linguistic landscape of the region.  The Kharosthi script, also used in the northwest, further highlights the regional variations in script usage. The use of different languages and scripts in Asoka's inscriptions demonstrates the administrative reach of the Mauryan empire and its interaction with diverse cultural and linguistic groups.  The choice of language and script was strategically adapted to suit the local population, showcasing a pragmatic approach to governance.`,
                    marks: '6',
                    type: 'long'
                }
            ,
                {
                    id: 'q52',
                    passage: `The Ain-t-Akbari on land revenue collection : Let him (the Amil-guzar) not make it a practice of taking only in cash but also in kind. The latter is effected several ways. First, Kankut in Hindi language ‘kan’ signifies grain, and ‘kut’ estimates... If any doubts arise, the crops should be cut and estimated in three lots, the good, the middling, and the inferior, and the hesitation removed. Often too, the land taken by appraisement, gives a sufficiently accurate return. Secondly, batai, also called bhaoli, the crops are reaped and stacked and divided by agreement in the presence of the parties. But in this case several intelligent inspectors are required ; otherwise, the evil minded and false are given to deception. Thirdly, khetbatai, when they divide the fields after they are sown. Fourthly, lang batai, after cutting the grains, they form it in heaps and divide it among themselves, and each takes his share home and turns it to profit.`,
                    number: '4(c)',
                    text: `Land Revenue: Cash or Kind`,
                    answer: `The Ain-i-Akbari describes various methods of land revenue collection, both in cash and kind.  The passage details four methods of collecting revenue in kind:  Kankut involved estimating the harvest (grain) through measurement or, if disputes arose, dividing the crop into three quality categories (good, middling, inferior) for accurate assessment. Batai (or bhaoli) involved dividing the harvested and stacked crop between the peasant and the state after a mutual agreement, requiring supervision to prevent deception. Khetbatai entailed dividing the fields after sowing, while Lang batai involved dividing the harvested grain in heaps before taking it home.  These methods highlight the flexibility of the Mughal revenue system, adapting to local conditions and agricultural practices, although they also reveal potential for exploitation without proper supervision.  The preference for cash or kind varied depending on the region and the nature of the harvest.`,
                    marks: '6',
                    type: 'long'
                }
            ,
                {
                    id: 'q53',
                    passage: `Gifting of precious manuscripts was an established diplomatic custom under the Mughals. In emulation of this, the Nawab of Awadh gifted the illustrated Badshah Nama to King George III in 1799. Since then it has been preserved in the English Royal collections, now at Windsor Castle. In 1994, conservation work required the bound manuscript to be taken apart. This made it possible to exhibit the paintings, and in 1997 for the first time, the Badshah Nama paintings were shown in exhibitions in New Delhi, London and Washington.`,
                    number: '4(d)',
                    text: `Travels of the ‘Badsha Nama’`,
                    answer: `The Badshah Nama, initially a gift from the Nawab of Awadh to King George III in 1799, reflecting the Mughal tradition of gifting precious manuscripts as diplomatic gestures, remained in the British Royal Collection at Windsor Castle.  Its journey involved a significant conservation effort in 1994, requiring disassembly of the bound manuscript. This allowed for the first public exhibition of its paintings in 1997, showcasing the artwork in New Delhi, London, and Washington.  This international exhibition marked a crucial stage in the manuscript's journey, highlighting its historical and artistic significance beyond its initial location in the British Royal Collection.  The travels of the Badshah Nama thus reflect both its diplomatic origins and its subsequent journey through conservation and international display.`,
                    marks: '6',
                    type: 'long'
                }
            ,
                {
                    id: 'q54',
                    passage: `Welcoming the Objective Resolution introduced by Jawaharlal Nehru, N. G. Ranga said : Sir, there is a lot of talk about minorities. Who are the real minorities? Not the Hindus in the so-called Pakistan provinces, nor the Sikhs, not even the Muslims. No, the real minorities are the Masses of this country. These people are so depressed and oppressed and suppressed till now that they are not able to take advantage of the ordinary civil rights. What is the position? You go to the tribal areas. According to law, their own traditional law, their tribal law, their lands can not be alienated. Yet our merchants go there, and in the so-called free market they are able to snatch their lands. Thus, even though the law goes against this snatching away of their lands, still the merchants are able to turn the tribal people into veritable slaves by various kinds of bonds, and make them hereditary bondslaves. Let us go to the ordinary villagers. There goes the money-lender with his money and he is able to get the villagers in his pocket. There is a landlord himself, the zamindar, and the malguzar and there are various other people who are able to exploit these poor villagers. There is no elementary education even among these people. These are the real minorities that need protection and assurance of protection. In order to give them the necessary protection, we will need much more than this Resolution.`,
                    number: '4(e)',
                    text: `"The real minorities are the masses of this country."`,
                    answer: `N.G. Ranga, in his speech, highlighted the plight of the Indian masses, arguing that the true minorities were not religious groups but the impoverished and exploited sections of society.  He pointed to the systematic dispossession of tribal lands despite legal protections, the pervasive influence of moneylenders and landlords over villagers, and the lack of basic education as evidence of widespread oppression.  These marginalized groups, he argued, faced far greater injustice than any religious minority and required far stronger protective measures than those outlined in the Objective Resolution.  His statement underscores the socio-economic inequalities prevalent in India at the time of independence and the need for addressing them alongside religious concerns.  The lack of access to basic rights, land alienation, and indebtedness were key factors contributing to the continued subjugation of these "real minorities".`,
                    marks: '6',
                    type: 'long'
                }
            ,
                {
                    id: 'q55',
                    passage: `From the mid eighteenth century, there was a new phase of change. Commercial centers such as Surat, Masulipatanam and Dhaka, which had grown in the seventeenth century, declined when trade shifted to other places. As the British gradually acquired political control after the Battle of Plassey in 1757, and the trade of the English East India Company expanded, colonial port cities such as Madras, Calcutta and Bombay rapidly emerged as the new economic capitals. They also became centers of colonial administration and military power. New buildings and institutions developed, and urban spaces were ordered in new ways. New occupations developed and people flocked to these colonial cities. By about 1800, they were the biggest cities in terms of population.`,
                    number: '4(f)',
                    text: `From the mid eighteenth century, there was a new phase of change.`,
                    answer: `From the mid-eighteenth century, the shift in trade routes led to the decline of existing commercial centers like Surat, Masulipatam, and Dhaka, which had flourished in the seventeenth century.  This was due to the growing dominance of the British East India Company and the subsequent establishment of new colonial port cities – Madras, Calcutta, and Bombay.  These cities became centers of colonial administration, military power, and burgeoning trade, attracting large populations and leading to significant urban development.  The growth of these colonial cities marked a new phase of economic and political change in India, transforming its urban landscape and social structure.  The establishment of new institutions and occupations further fueled this transformation, making these colonial cities the largest in India by 1800.`,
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
          <h1>History PYQ Solutions - 2022</h1>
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
            key='Section 1'
            className={activeSection === 'section-1' ? 'active' : ''}
            onClick={() => setActiveSection('section-1')}
          >
            Section 1
          </button>
          
          <button
            key='Section 2'
            className={activeSection === 'section-2' ? 'active' : ''}
            onClick={() => setActiveSection('section-2')}
          >
            Section 2
          </button>
          
          <button
            key='Section 3'
            className={activeSection === 'section-3' ? 'active' : ''}
            onClick={() => setActiveSection('section-3')}
          >
            Section 3
          </button>
          
          <button
            key='Section 4'
            className={activeSection === 'section-4' ? 'active' : ''}
            onClick={() => setActiveSection('section-4')}
          >
            Section 4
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

export default ExamSolutions212history;
