import React, { useState } from 'react';

const ExamSolutions2212socio = () => {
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
    const allQuestionIds = ['q1','q2','q3','q4','q5','q6','q7','q8','q9','q10','q11','q12','q13','q14','q15','q16','q17','q18','q19','q20','q21','q22','q23','q24','q25','q26','q27','q28','q29','q30','q31','q32','q33','q34','q35','q36','q37','q38','q39','q40','q41','q42','q43','q44','q45','q46','q47','q48','q49','q50','q51'];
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
                    text: `What do you mean by fertility rate?`,
                    answer: `Fertility rate refers to the average number of children born to a woman during her reproductive years (typically 15-49 years).`,
                    marks: '1',
                    type: 'short'
                }
            ,
                {
                    id: 'q2',
                    
                    number: '1(b)',
                    text: `Who is Yangkoli?`,
                    answer: `Yangkoli is a character in the NCERT textbook's chapter on oral traditions.  He is a mischievous spirit.`,
                    marks: '1',
                    type: 'short'
                }
            ,
                {
                    id: 'q3',
                    
                    number: '1(c)',
                    text: `Choose the correct one : Social stratification, social process is a system/a process.`,
                    answer: `A process.`,
                    marks: '1',
                    type: 'mcq'
                }
            ,
                {
                    id: 'q4',
                    
                    number: '1(d)',
                    text: `What do you mean by exterior caste?`,
                    answer: `Exterior castes refer to groups positioned outside the traditional four-fold varna system (Brahmin, Kshatriya, Vaishya, Shudra) in the Indian social hierarchy.  They were often subjected to social discrimination and exclusion.`,
                    marks: '1',
                    type: 'short'
                }
            ,
                {
                    id: 'q5',
                    
                    number: '1(e)',
                    text: `Who mentioned that Harijans are the ‘Man of God’?`,
                    answer: `Mahatma Gandhi.`,
                    marks: '1',
                    type: 'short'
                }
            ,
                {
                    id: 'q6',
                    
                    number: '1(f)',
                    text: `Who first used the term ‘Dalit’?`,
                    answer: `B.R. Ambedkar.`,
                    marks: '1',
                    type: 'short'
                }
            ,
                {
                    id: 'q7',
                    
                    number: '1(g)',
                    text: `Who wrote the book ‘Stree Purush Tulana’?`,
                    answer: `Tarabai Shinde.`,
                    marks: '1',
                    type: 'short'
                }
            ,
                {
                    id: 'q8',
                    
                    number: '1(h)',
                    text: `What do you mean by social action?`,
                    answer: `Social action refers to actions of individuals that are oriented towards the actions of others.  It implies that an individual's behaviour is influenced by and influences the behaviour of others in a social context.`,
                    marks: '1',
                    type: 'short'
                }
            ,
                {
                    id: 'q9',
                    
                    number: '1(i)',
                    text: `Where is the birth place of dassnccaty?`,
                    answer: `The provided question is incomplete and contains a misspelling ("dassnccaty").  Therefore, it's impossible to provide an NCERT-centric answer.  A correctly spelled and contextually relevant location is needed to answer the question.`,
                    marks: '1',
                    type: 'short'
                }
            ,
                {
                    id: 'q10',
                    
                    number: '1(j)',
                    text: `Write the name of the novelist of the novel “Invisible Man”.`,
                    answer: `Ralph Ellison`,
                    marks: '1',
                    type: 'short'
                }
            ,
                {
                    id: 'q11',
                    
                    number: '1(k)',
                    text: `What is colonialism?`,
                    answer: `Colonialism is the policy or practice of acquiring full or partial political control over another country, occupying it with settlers, and exploiting it economically.`,
                    marks: '1',
                    type: 'short'
                }
            ,
                {
                    id: 'q12',
                    
                    number: '1(l)',
                    text: `What is ‘Tebhenga’?`,
                    answer: `Tebhenga is a system of land ownership and cultivation prevalent among the Santhals of Jharkhand.  It involves the collective ownership and use of land by a village community.`,
                    marks: '1',
                    type: 'short'
                }
            ,
                {
                    id: 'q13',
                    
                    number: '2',
                    text: `Express the meaning of the types of demography.`,
                    answer: `Demography encompasses the study of population characteristics.  Its types include formal demography, which focuses on quantitative aspects like population size, density, growth rates, and age-sex structure using statistical methods.  Social demography, on the other hand, examines the social and economic factors influencing these population characteristics, such as migration patterns, fertility rates, mortality rates, and their relationship with social structures and economic development.`,
                    marks: '2',
                    type: 'long'
                }
            ,
                {
                    id: 'q14',
                    
                    number: '3',
                    text: `Mention two importance of kinship system in society.`,
                    answer: `Kinship systems provide social solidarity and regulate social behaviour.  They define roles and responsibilities within families and wider kin groups, contributing to social order.`,
                    marks: '2',
                    type: 'long'
                }
            ,
                {
                    id: 'q15',
                    
                    number: '4',
                    text: `Why inequality, exclusion and stratification is called ‘Social’?`,
                    answer: `Inequality, exclusion, and stratification are termed 'social' because they are created and maintained through social processes and interactions, rather than being solely based on individual attributes.  They involve the unequal distribution of resources, opportunities, and power within a society, shaping social relationships and impacting individuals' life chances based on their social position.  These phenomena are embedded in social structures, institutions, and cultural norms.`,
                    marks: '2',
                    type: 'long'
                }
            ,
                {
                    id: 'q16',
                    
                    number: '5',
                    text: `What do you mean by commodification? Write with examples.`,
                    answer: `Commodification refers to the transformation of goods and services, previously not considered as commodities, into objects of trade.  It involves assigning a monetary value to things that were previously valued differently, like relationships or cultural practices. For example, the commodification of water transforms it from a basic human right into a marketable product,  while the commodification of traditional art forms turns them into mass-produced souvenirs, often losing their original cultural significance.`,
                    marks: '2',
                    type: 'long'
                }
            ,
                {
                    id: 'q17',
                    
                    number: '6',
                    text: `What do you mean by Prejudice? Write with examples.`,
                    answer: `Prejudice refers to pre-conceived opinions or attitudes, usually negative, towards a group or its members.  It involves judging individuals based on stereotypes rather than on their individual merits. For example, assuming all members of a particular religious group are terrorists is a prejudice.  Another example is believing that all people from a specific region are lazy.  These are generalizations that ignore individual differences and perpetuate unfair judgments.`,
                    marks: '2',
                    type: 'long'
                }
            ,
                {
                    id: 'q18',
                    
                    number: '7',
                    text: `Mention two types of mass media.`,
                    answer: `Print media and electronic media.`,
                    marks: '2',
                    type: 'short'
                }
            ,
                {
                    id: 'q19',
                    
                    number: '8',
                    text: `Where and when the Naxalist movement took place?`,
                    answer: `The Naxalite movement originated in Naxalbari, West Bengal, in 1967.`,
                    marks: '2',
                    type: 'short'
                }
            ,
                {
                    id: 'q20',
                    
                    number: '9',
                    text: `Mention two remedial measures of Indian Constitution for development of Dalits.`,
                    answer: `The Indian Constitution incorporates several measures for Dalit development.  Two key remedial measures are: (i) reservation of seats for Scheduled Castes (SCs) in Parliament and state legislatures, and in educational institutions and government jobs; and (ii) the prohibition of untouchability and the enactment of laws to protect Dalits from discrimination and atrocities, such as the Scheduled Castes and Scheduled Tribes (Prevention of Atrocities) Act.`,
                    marks: '2',
                    type: 'short'
                }
            ,
                {
                    id: 'q21',
                    
                    number: '10',
                    text: `Write the types of culture with examples.`,
                    answer: `Material culture includes tangible objects like tools, clothing, and buildings, for example, handloom sarees from Banaras or the architecture of Khajuraho temples.  Non-material culture encompasses intangible aspects such as beliefs, values, and norms; examples include the practice of yoga or the celebration of Diwali.`,
                    marks: '2',
                    type: 'long'
                }
            ,
                {
                    id: 'q22',
                    
                    number: '11',
                    text: `In which State of NE, has the highest literacy rate and which State has the lowest population density, according to 2011 census?`,
                    answer: `According to the 2011 census, Mizoram had the highest literacy rate among the North Eastern states.  Arunachal Pradesh had the lowest population density.`,
                    marks: '2',
                    type: 'short'
                }
            ,
                {
                    id: 'q23',
                    
                    number: '12',
                    text: `What do you mean by ‘status symbol’? Write with examples.`,
                    answer: `A status symbol is a possession or achievement that indicates a person's high social status or prestige within a society.  It's often a visible marker of wealth, power, or success, used to impress others and signal one's position in the social hierarchy. Examples include expensive cars, designer clothing, or a large house in an affluent neighbourhood.  These items are not necessarily essential for survival but serve to communicate social standing.`,
                    marks: '2',
                    type: 'long'
                }
            ,
                {
                    id: 'q24',
                    
                    number: '13',
                    text: `What are the two types of social class as mentioned by Karl Marx?`,
                    answer: `According to Karl Marx, the two main classes in capitalist society are the bourgeoisie and the proletariat.  The bourgeoisie are the owners of the means of production (factories, land, etc.), while the proletariat are the workers who sell their labour to the bourgeoisie.`,
                    marks: '2',
                    type: 'short'
                }
            ,
                {
                    id: 'q25',
                    
                    number: '14(a)',
                    text: `What is demography? Write the main principle of Malthus - demographic theory.`,
                    answer: `Demography is the statistical study of human populations, their size, composition, distribution, and changes over time.  Malthus's main principle, central to his demographic theory, posits that population grows geometrically (e.g., 2, 4, 8, 16) while food production increases arithmetically (e.g., 2, 4, 6, 8). This disparity leads to inevitable resource scarcity, resulting in checks on population growth, such as famine, disease, and war.  These checks, according to Malthus, are necessary to prevent the population from exceeding the carrying capacity of the environment.`,
                    marks: '4',
                    type: 'long'
                }
            ,
                {
                    id: 'q26',
                    
                    number: '14(b)',
                    text: `Write a note on Indian Family Planning programme.`,
                    answer: `The Indian Family Planning Programme, initiated in 1952, aimed to reduce population growth through various methods.  Initially focusing on promoting family limitation through sterilization, it later diversified to include contraceptive methods like condoms, pills, and IUDs.  The programme faced challenges including lack of awareness, cultural resistance, and inadequate infrastructure in rural areas.  Over time, the approach shifted towards promoting reproductive health and providing wider choices to couples, emphasizing informed consent and access to quality services.  While achieving significant success in reducing fertility rates, challenges remain in ensuring universal access and addressing unmet needs, particularly among marginalized communities.`,
                    marks: '4',
                    type: 'long'
                }
            ,
                {
                    id: 'q27',
                    
                    number: '15(a)',
                    text: `Write the principal characteristics of Indian caste system.`,
                    answer: `The Indian caste system is characterized by its hierarchical structure, with Brahmins at the top and Dalits (formerly known as "untouchables") at the bottom.  It is based on birth, with individuals inheriting their caste from their parents.  Endogamy, or marriage within one's caste, is strictly enforced.  Each caste has its own traditional occupation, though this has been changing over time.  Social interaction between castes is often restricted, leading to social stratification and inequality.  The system also involves a concept of ritual purity and pollution, with certain castes considered ritually superior or inferior to others.  Finally, the caste system is deeply embedded in Indian society and has historically influenced various aspects of life, including social relations, economic opportunities, and political power.`,
                    marks: '4',
                    type: 'long'
                }
            ,
                {
                    id: 'q28',
                    
                    number: '15(b)',
                    text: `Justify capitalism as a social process.`,
                    answer: `Capitalism, as a social process, can be justified based on its potential to foster economic growth and individual freedom.  It promotes competition, leading to innovation and efficiency in production, ultimately benefiting consumers through lower prices and a wider variety of goods and services.  The pursuit of profit incentivizes individuals to work hard, take risks, and invest in new ventures, driving economic expansion.  Furthermore, capitalism allows for individual initiative and entrepreneurship, empowering individuals to pursue their economic goals and improve their standard of living.  However, it's crucial to acknowledge that unchecked capitalism can lead to inequalities and market failures, necessitating government intervention to ensure social justice and economic stability.`,
                    marks: '4',
                    type: 'long'
                }
            ,
                {
                    id: 'q29',
                    
                    number: '16(a)',
                    text: `Mention two merits and demerits of globalization.`,
                    answer: `Globalization has led to increased competition, resulting in better quality goods and services at lower prices for consumers, a major merit.  It has also facilitated the flow of technology and knowledge across borders, boosting innovation and economic growth.  However, a demerit is the increased vulnerability of domestic industries to foreign competition, potentially leading to job losses in certain sectors. Another demerit is the exploitation of labour in developing countries due to the search for cheaper production costs by multinational corporations.`,
                    marks: '4',
                    type: 'long'
                }
            ,
                {
                    id: 'q30',
                    
                    number: '16(b)',
                    text: `Write with examples the forms of social stratification.`,
                    answer: `Social stratification refers to the hierarchical arrangement of individuals and groups in society based on various criteria.  NCERT highlights three main forms:  (i) Slavery:  a system where individuals are owned as property, lacking freedom and rights (e.g., historical slavery in the US or ancient Rome). (ii) Caste: a rigid system of social hierarchy based on birth, with limited social mobility and prescribed roles and occupations (e.g., the caste system in India). (iii) Class: a system of stratification based primarily on economic factors like income, wealth, and occupation, allowing for greater social mobility than caste (e.g., the upper, middle, and lower classes in modern industrial societies).  These systems often overlap and interact, creating complex patterns of inequality.`,
                    marks: '4',
                    type: 'long'
                }
            ,
                {
                    id: 'q31',
                    
                    number: '17(a)',
                    text: `Write a short note on the constitutional provision for welfare of the minorities in India.`,
                    answer: `The Indian Constitution guarantees the welfare of minorities through several provisions.  Article 29 protects the right of any section of citizens residing in India having a distinct language, script, or culture to conserve the same. Article 30 grants minorities—whether based on religion or language—the right to establish and administer educational institutions of their choice.  These articles ensure that minorities are not discriminated against and can preserve their unique identities and educational needs.  The state is obligated to protect these rights and prevent any infringement.`,
                    marks: '4',
                    type: 'long'
                }
            ,
                {
                    id: 'q32',
                    
                    number: '17(b)',
                    text: `What is Secularism? What are the characteristics of secular society?`,
                    answer: `Secularism, as understood in the Indian context, means the state's neutrality towards all religions.  It ensures that the state does not favour any particular religion and treats all religions equally.  A secular society is characterized by freedom of religion for all citizens,  absence of state religion,  equal treatment of all religions by the state, and the separation of religious institutions from the state.  This allows individuals to practice, propagate, or not practice any religion without fear of discrimination or coercion by the state.  Furthermore, a secular society fosters tolerance and respect among different religious communities, promoting peaceful coexistence.`,
                    marks: '4',
                    type: 'long'
                }
            ,
                {
                    id: 'q33',
                    
                    number: '18(a)',
                    text: `Mention two merits and demerits of British colonialism in India.`,
                    answer: `One merit of British colonialism was the introduction of a unified administrative system and infrastructure, including railways and communication networks, which facilitated trade and connected different parts of India.  However, a major demerit was the economic exploitation of India through the drain of wealth, leading to deindustrialisation and impoverishment of the Indian population.  The British pursued policies that favoured British industries at the expense of Indian ones.`,
                    marks: '4',
                    type: 'long'
                }
            ,
                {
                    id: 'q34',
                    
                    number: '18(b)',
                    text: `Write the differences between culture and civilization.`,
                    answer: `Culture and civilization are often used interchangeably, but they have distinct meanings.  Culture refers to the shared beliefs, values, customs, behaviours, and material objects that characterize a group or society. It encompasses the way of life of a people, including their language, religion, art, music, and social institutions.  Civilization, on the other hand, is a more advanced stage of societal development, characterized by features like urban centers, complex social organization, specialized labor, and technological advancements.  While civilization can be seen as a product of cultural development, culture is a broader concept encompassing the totality of a people's way of life, including aspects that may not be directly related to a high level of technological or societal complexity.  Essentially, culture is the foundation upon which civilizations are built.`,
                    marks: '4',
                    type: 'long'
                }
            ,
                {
                    id: 'q35',
                    
                    number: '19(a)',
                    text: `Mention the merits and demerits of democracy.`,
                    answer: `Democracy, despite its flaws, is considered the best form of government.  Its merits include promoting equality through the principle of one person, one vote, ensuring that the government is accountable to the people, and protecting the rights of minorities.  It allows for peaceful change of power and encourages public participation in decision-making. However, democracies can be inefficient due to lengthy decision-making processes involving consultations and debates.  They may also suffer from corruption and lack of strong leadership at times, leading to instability.  Furthermore,  majoritarian rule can sometimes lead to the marginalization of minority interests.`,
                    marks: '4',
                    type: 'long'
                }
            ,
                {
                    id: 'q36',
                    
                    number: '19(b)',
                    text: `What is Pressure group? Write the characteristics of pressure group.`,
                    answer: `A pressure group is an organised group of individuals who share common interests and try to influence government policies and decisions without directly contesting elections.  They exert pressure through various means like lobbying, media campaigns, and public protests.  Characteristics of pressure groups include organised membership, shared interests, aiming to influence government policy, employing various methods of pressure, and often lacking direct electoral ambitions.`,
                    marks: '4',
                    type: 'long'
                }
            ,
                {
                    id: 'q37',
                    
                    number: '20(a)',
                    text: `Write a note on Swaraj Movement of India.`,
                    answer: `The Swaraj movement, encompassing various phases from the late 19th century onwards, aimed at achieving self-rule or Swaraj in India.  Initially, it involved moderate demands for greater Indian participation in the government, as seen in the early Congress's petitions and constitutional methods.  However, following the partition of Bengal in 1905, the movement gained momentum with the rise of assertive nationalism.  The Swadeshi movement, a key component of the Swaraj movement, promoted the boycott of British goods and the adoption of Indian-made products, fostering economic self-reliance.  Gandhi's leadership significantly transformed the movement, introducing methods of mass civil disobedience like the Non-Cooperation Movement (1920-22) and the Civil Disobedience Movement (1930-34).  These campaigns involved widespread participation, employing techniques like non-violent resistance, satyagraha, and the defiance of unjust laws, significantly impacting the British Raj and shaping the Indian struggle for independence.  The movement's success lay in its ability to mobilize diverse sections of Indian society, from peasants and workers to intellectuals and professionals, under a common goal of self-rule.`,
                    marks: '4',
                    type: 'long'
                }
            ,
                {
                    id: 'q38',
                    
                    number: '20(b)',
                    text: `Mention four causes of ethnic identity crisis.`,
                    answer: `Four causes of ethnic identity crisis include:  1)  Domination and discrimination by a majority ethnic group, leading to feelings of marginalization and resentment, as seen historically with many minority groups. 2)  Erosion of traditional culture and language due to globalization and modernization, resulting in a loss of cultural identity and a sense of rootlessness. 3)  Internal divisions within an ethnic group itself, based on class, caste, or religious differences, weakening collective identity and creating internal conflict. 4)  Political manipulation and the use of ethnic identity for political mobilization, leading to heightened ethnic tensions and conflicts, often exacerbating existing grievances.`,
                    marks: '4',
                    type: 'short'
                }
            ,
                {
                    id: 'q39',
                    
                    number: '21(a)',
                    text: `Mention the principles of liberalization.`,
                    answer: `Liberalization in India, as per NCERT, primarily involved dismantling the License Raj.  This meant reducing the role of the government in industrial licensing, removing restrictions on the private sector, and promoting competition.  Key principles included deregulation, privatization, and globalization.  Deregulation involved reducing government control over industries, allowing for greater flexibility and efficiency. Privatization involved transferring ownership and management of public sector undertakings to the private sector. Globalization involved integrating the Indian economy with the global economy through increased trade and foreign investment.  These policies aimed to boost economic growth and efficiency.`,
                    marks: '4',
                    type: 'long'
                }
            ,
                {
                    id: 'q40',
                    
                    number: '21(b)',
                    text: `Mention the merits and demerits of television as a mass media.`,
                    answer: `Television, as a mass medium, offers several merits.  It provides wide reach and accessibility, disseminating information and entertainment to a vast audience simultaneously.  Its visual nature makes it engaging and impactful, facilitating better understanding and retention of information compared to purely audio mediums.  It also plays a crucial role in shaping public opinion and driving social change, influencing attitudes and behaviours on a large scale. However, television also has demerits.  It can be a source of passive consumption, potentially leading to reduced physical activity and social interaction.  The content can be biased, promoting stereotypes and unrealistic ideals, and excessive exposure can negatively impact children's development and learning.  Furthermore, the pervasive nature of advertising can influence consumer behaviour and promote materialism.`,
                    marks: '4',
                    type: 'long'
                }
            ,
                {
                    id: 'q41',
                    
                    number: '22(a)',
                    text: `Write short note on ‘Chipko Movement’.`,
                    answer: `The Chipko movement, meaning ‘to hug’ in Hindi, was a non-violent forest conservation movement originating in the Himalayan region of Uttarakhand in the 1970s.  It involved local villagers, primarily women, embracing trees to prevent their felling by contractors.  The movement highlighted the dependence of rural communities on forests for their livelihoods and the importance of ecological balance.  It successfully raised awareness about deforestation and its environmental consequences, promoting participatory forest management and the concept of people's participation in environmental conservation.  The movement's success stemmed from its grassroots mobilization and its emphasis on Gandhian principles of non-violent resistance.`,
                    marks: '4',
                    type: 'long'
                }
            ,
                {
                    id: 'q42',
                    
                    number: '22(b)',
                    text: `Show the difference between caste and social class.`,
                    answer: `Caste is a system of social stratification based on birth, with rigid social hierarchy and endogamy (marriage within the caste).  Membership is hereditary and largely determines one's occupation, social status, and access to resources.  Social class, on the other hand, is a system of stratification based on economic factors like wealth, occupation, and income.  Social class is more fluid, allowing for social mobility based on individual achievement and circumstances.  Unlike caste, social class does not necessarily involve hereditary membership or restrictions on social interaction.  While both systems create social inequalities, the basis and rigidity of these inequalities differ significantly.`,
                    marks: '4',
                    type: 'long'
                }
            ,
                {
                    id: 'q43',
                    
                    number: '23',
                    text: `Mention four factors for disorganisation of joint family in India.`,
                    answer: `The disintegration of the joint family system in India can be attributed to several factors.  Firstly, industrialization and urbanization have led to increased geographical mobility, with individuals migrating to cities for better employment opportunities, thus weakening family ties. Secondly, the influence of Western ideas, promoting individualism and nuclear families, has challenged the traditional joint family structure.  Thirdly, changes in property laws and inheritance practices have facilitated the division of joint property, leading to the separation of family units. Finally, the rising cost of living and changing economic realities often make it difficult to maintain a large joint family, pushing members towards independent living arrangements.`,
                    marks: '4',
                    type: 'short'
                }
            ,
                {
                    id: 'q44',
                    
                    number: '24(a)',
                    text: `What are the roles of population in changing society? Discuss.`,
                    answer: `Population plays a crucial role in societal transformation.  A growing population increases demand for resources like food, water, and land, leading to pressure on the environment and potentially triggering conflicts over resource allocation.  This pressure can drive technological innovation and economic growth as societies strive to meet the increased demands.  Conversely, a shrinking or aging population can lead to a decline in the workforce, impacting economic productivity and potentially straining social security systems.  Population distribution also influences societal development; uneven distribution can lead to regional disparities in access to resources and opportunities, impacting social equity and potentially causing internal migration.  Furthermore, demographic changes, such as shifts in age structure or gender ratios, can significantly alter social norms, family structures, and political landscapes.  For example, a young population might be more prone to social unrest while an aging population might necessitate changes in healthcare and pension systems.  The interplay between population dynamics and societal change is complex and multifaceted, influencing everything from economic development to political stability and cultural evolution.`,
                    marks: '6',
                    type: 'long'
                }
            ,
                {
                    id: 'q45',
                    
                    number: '24(b)',
                    text: `Write about the constitutional measures of Government of India for solving the problems of scheduled caste.`,
                    answer: `The Indian Constitution incorporates several measures to address the historical injustices faced by Scheduled Castes (SCs).  These include the abolition of untouchability (Article 17), prohibiting its practice in any form.  Further, Article 15 prohibits discrimination on grounds of religion, race, caste, sex, or place of birth, offering legal recourse against caste-based discrimination.  Article 16 guarantees equality of opportunity in matters of public employment, including reservation of seats and posts for SCs to ensure their representation in government services.  Article 246 empowers the Parliament to make laws regarding SCs' welfare.  Article 330 and 332 mandate reserved seats for SCs in the Lok Sabha and State Legislative Assemblies respectively, ensuring their political participation.  Article 335 directs the state to consider the claims of SCs and STs in making appointments to services and posts, while ensuring efficiency.  These constitutional provisions form the bedrock of government policies and programmes aimed at uplifting SCs and promoting social justice.  Beyond these articles, various other provisions and subsequent legislation, such as the Scheduled Castes and Scheduled Tribes (Prevention of Atrocities) Act, 1989, further strengthen the constitutional commitment to SC welfare.`,
                    marks: '6',
                    type: 'long'
                }
            ,
                {
                    id: 'q46',
                    
                    number: '25(a)',
                    text: `What are the types of rural society? Discuss the changing pattern of rural society of India.`,
                    answer: `Rural society in India is diverse and can be broadly classified based on various factors like caste, occupation, land ownership, and social stratification.  We can identify types like the traditional village community with its hierarchical structure and caste-based occupations, and newer forms emerging due to modernization.  These newer forms might include villages with significant out-migration leading to a predominantly elderly population, or villages experiencing rapid economic growth due to industrialization or proximity to urban centers.

The changing pattern of rural society in India is significantly influenced by factors like globalization, technological advancements, and government policies.  Traditional occupations like agriculture are undergoing transformation with the adoption of modern farming techniques and increased mechanization.  This leads to a shift in the rural workforce, with some moving to urban areas for employment or engaging in non-agricultural activities within their villages.  Increased access to education and communication technologies is also changing social structures and values, leading to greater awareness and aspirations among rural youth.  Government initiatives like rural development programs and poverty alleviation schemes aim to improve the quality of life in rural areas and address issues like inequality and access to basic amenities. However, challenges remain, including the persistence of social inequalities, uneven development, and the need for sustainable rural livelihoods.  The impact of these changes is uneven across different regions and communities, leading to a complex and dynamic rural landscape.`,
                    marks: '6',
                    type: 'long'
                }
            ,
                {
                    id: 'q47',
                    
                    number: '25(b)',
                    text: `What is Sanskritization? Discuss the impact of Sanskritization in Indian society.`,
                    answer: `Sanskritization is a process by which members of lower castes try to adopt the customs, rituals, and practices of the higher castes, particularly the Brahmins, in order to improve their social status.  This involves emulating their lifestyle, claiming higher caste ancestry, adopting their religious practices, and even changing their names.  The impact of Sanskritization has been significant. It has led to a blurring of caste lines, as some lower castes have successfully moved up the social hierarchy through this process.  However, it has also been criticized for reinforcing the hierarchical nature of the caste system, as it perpetuates the dominance of the upper castes and their cultural practices.  The adoption of vegetarianism, the use of Sanskrit terms, and the performance of Brahminical rituals are common examples of Sanskritization.  This process has been particularly evident in certain regions and among specific communities, leading to a complex and dynamic social landscape.  It's important to note that Sanskritization is not a uniform process and its impact varies across different social groups and geographical locations.  The success of Sanskritization also depends on factors like economic resources and political power.`,
                    marks: '6',
                    type: 'long'
                }
            ,
                {
                    id: 'q48',
                    
                    number: '26(a)',
                    text: `Write briefly about Panchayati Raj system of India.`,
                    answer: `The Panchayati Raj system is a three-tier system of local self-government in India, established to empower rural areas.  It comprises Gram Panchayats at the village level, Panchayat Samitis at the block level, and Zila Parishads at the district level.  These bodies are responsible for planning and implementing development programs related to agriculture, irrigation, rural infrastructure, education, and health at the local level.  Elections are held regularly to ensure democratic participation.  The 73rd Constitutional Amendment Act of 1992 provided constitutional status to Panchayati Raj institutions, guaranteeing their existence and powers.  This system aims to decentralize power and bring governance closer to the people, promoting participatory democracy and grassroots development.  However, challenges remain in terms of effective functioning, resource allocation, and capacity building.`,
                    marks: '6',
                    type: 'long'
                }
            ,
                {
                    id: 'q49',
                    
                    number: '26(b)',
                    text: `What is culture? Write about the elements of culture.`,
                    answer: `Culture is a complex whole which includes knowledge, belief, art, morals, law, custom, and any other capabilities and habits acquired by man as a member of society.  It encompasses shared patterns of behaviour, beliefs, and values that are learned and transmitted across generations within a particular group or society.  Elements of culture include material culture (tangible objects like tools, clothing, and buildings), non-material culture (intangible aspects like beliefs, values, norms, and language), symbols (objects, gestures, or words that carry meaning), norms (rules of behaviour), values (shared ideas about what is good or bad), and sanctions (rewards and punishments for conforming to or violating norms).  These elements interact and influence each other, shaping the way people live and interact within a specific cultural context. For example, the material culture of a farming community might include ploughs and irrigation systems, reflecting their values of hard work and self-sufficiency, while their norms might dictate communal sharing of resources.  Language, as a crucial element, transmits cultural knowledge and values across generations, shaping perceptions and worldviews.`,
                    marks: '6',
                    type: 'long'
                }
            ,
                {
                    id: 'q50',
                    
                    number: '27(a)',
                    text: `Discuss about birth and development of cinema as a mass media.`,
                    answer: `Cinema's birth can be traced back to the late 19th and early 20th centuries with the invention of devices like the kinetoscope and cinematographe, enabling the projection of moving images.  Initially, films were short and silent, focusing on simple actions and events.  The development of narrative techniques, special effects, and sound revolutionized cinema, transforming it into a powerful mass medium.  The growth of studio systems and the establishment of distribution networks facilitated its widespread reach.  Hollywood's emergence as a major film production center significantly impacted global cinema, establishing particular narrative styles and genres.  The affordability of cinema tickets and its ability to cater to diverse audiences contributed to its popularity as a mass medium, offering escapism and entertainment to a wide spectrum of society.  The development of genres like melodrama, comedy, and action further broadened its appeal, solidifying its position as a dominant form of mass communication.  Technological advancements, like colour film and widescreen formats, enhanced the cinematic experience, further cementing its status as a powerful and pervasive mass medium.`,
                    marks: '6',
                    type: 'long'
                }
            ,
                {
                    id: 'q51',
                    
                    number: '27(b)',
                    text: `What do you mean by Social Movement? Write about the types of social movement.`,
                    answer: `A social movement is a collective action aimed at bringing about social change.  It involves sustained, organized efforts by a group of people to promote or resist social change.  These movements are typically driven by shared beliefs and grievances, and they employ various strategies to achieve their goals, ranging from peaceful protests to more radical actions.

Social movements can be categorized in various ways. One common classification is based on their objectives: reformative movements seek to change specific aspects of society, while revolutionary movements aim for a fundamental transformation of the social order.  For example, the women's suffrage movement was reformative, seeking to extend voting rights, while the French Revolution was revolutionary, aiming to overthrow the existing political system.  Another classification considers the scope of change: redemptive movements focus on transforming individuals, like religious revival movements, while alternative movements target specific groups and their behaviors, such as the environmental movement advocating for sustainable practices.  Finally, resistance movements aim to block or undo social change, such as movements opposing globalization or specific government policies.  The specific type of social movement depends on its goals, strategies, and the extent of social change it seeks to achieve.`,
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
          <h1>sociology PYQ Solutions - 2022</h1>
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

export default ExamSolutions2212socio;
