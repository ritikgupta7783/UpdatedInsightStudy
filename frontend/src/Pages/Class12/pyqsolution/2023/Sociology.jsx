import React, { useState } from 'react';

const ExamSolutions2312socio = () => {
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
                    text: `Give an example of “Closed Stratification”.`,
                    answer: `The caste system in India.`,
                    marks: '1',
                    type: 'short'
                }
            ,
                {
                    id: 'q2',
                    
                    number: '1(b)',
                    text: `What is the name of the Dormitory of Naga?`,
                    answer: `The NCERT does not specify the name of a Naga dormitory.  Therefore, this question cannot be answered using only NCERT material.`,
                    marks: '1',
                    type: 'short'
                }
            ,
                {
                    id: 'q3',
                    
                    number: '1(c)',
                    text: `Who was the founder of “Arya Samaj”?`,
                    answer: `Dayanand Saraswati`,
                    marks: '1',
                    type: 'short'
                }
            ,
                {
                    id: 'q4',
                    
                    number: '1(d)',
                    text: `Where did Jyotiba Phule open the first school for women?`,
                    answer: `Pune.`,
                    marks: '1',
                    type: 'short'
                }
            ,
                {
                    id: 'q5',
                    
                    number: '1(e)',
                    text: `Which city is known as the “Financial Capital” of India?`,
                    answer: `Mumbai.`,
                    marks: '1',
                    type: 'short'
                }
            ,
                {
                    id: 'q6',
                    
                    number: '1(f)',
                    text: `What is meant by ‘Infant Mortality Rate’?`,
                    answer: `Infant Mortality Rate (IMR) is the number of deaths of infants under one year old per 1000 live births in a given year.`,
                    marks: '1',
                    type: 'short'
                }
            ,
                {
                    id: 'q7',
                    
                    number: '1(g)',
                    text: `Write the full form of “AIDS”.`,
                    answer: `Acquired Immuno Deficiency Syndrome`,
                    marks: '1',
                    type: 'short'
                }
            ,
                {
                    id: 'q8',
                    
                    number: '1(h)',
                    text: `Who is the writer of the book, Marriage and Family in India?`,
                    answer: `I.P. Desai`,
                    marks: '1',
                    type: 'short'
                }
            ,
                {
                    id: 'q9',
                    
                    number: '1(i)',
                    text: `When was the “National Commission for Minorities Act” passed?`,
                    answer: `The National Commission for Minorities Act was passed in 1992.`,
                    marks: '1',
                    type: 'short'
                }
            ,
                {
                    id: 'q10',
                    
                    number: '1(j)',
                    text: `In which year did India introduce the “National Family Planning Programme”?`,
                    answer: `1952`,
                    marks: '1',
                    type: 'short'
                }
            ,
                {
                    id: 'q11',
                    
                    number: '1(k)',
                    text: `Who was the leader of the “Chipko Movement”?`,
                    answer: `Chandi Prasad Bhatt.`,
                    marks: '1',
                    type: 'short'
                }
            ,
                {
                    id: 'q12',
                    
                    number: '1(l)',
                    text: `Name the first Newspaper published in India.`,
                    answer: `Bengal Gazette.`,
                    marks: '1',
                    type: 'short'
                }
            ,
                {
                    id: 'q13',
                    
                    number: '1(m)',
                    text: `Who was the leader of the Social Movement in Jharkhand?`,
                    answer: `Birsa Munda.`,
                    marks: '1',
                    type: 'short'
                }
            ,
                {
                    id: 'q14',
                    
                    number: '1(n)',
                    text: `Who formed the ‘All India Scheduled Caste Federation’?`,
                    answer: `B.R. Ambedkar.`,
                    marks: '1',
                    type: 'short'
                }
            ,
                {
                    id: 'q15',
                    
                    number: '1(o)',
                    text: `Who put forwarded the ‘Occupational Theory of Caste’?`,
                    answer: `G.S. Ghurye.`,
                    marks: '1',
                    type: 'short'
                }
            
            ]
        ,
            'section-2': [
                
                {
                    id: 'q16',
                    
                    number: '2(a)',
                    text: `Write any two demerits of population growth.`,
                    answer: `Increased pressure on natural resources like land and water, leading to scarcity and environmental degradation.  Unemployment and poverty due to inability to provide sufficient jobs and resources for a rapidly growing population.`,
                    marks: '2',
                    type: 'short'
                }
            ,
                {
                    id: 'q17',
                    
                    number: '2(b)',
                    text: `What is “Cooperative Farming”?`,
                    answer: `Cooperative farming is a type of farming where farmers voluntarily pool their resources like land, labour, and capital to carry out farming activities jointly.  They share the profits and losses proportionally.  This aims to increase efficiency and productivity by utilizing resources more effectively than individual farming.`,
                    marks: '2',
                    type: 'short'
                }
            ,
                {
                    id: 'q18',
                    
                    number: '2(c)',
                    text: `What is meant by ‘Corporate Culture’?`,
                    answer: `Corporate culture refers to the shared values, beliefs, and norms that govern the behavior of employees within an organization.  It shapes the work environment and influences how employees interact with each other, customers, and stakeholders.`,
                    marks: '2',
                    type: 'short'
                }
            ,
                {
                    id: 'q19',
                    
                    number: '2(d)',
                    text: `Name two social reformers who carried out Social Reform Movements during the British Colonialism in India.`,
                    answer: `Raja Ram Mohan Roy and Ishwar Chandra Vidyasagar.`,
                    marks: '2',
                    type: 'short'
                }
            ,
                {
                    id: 'q20',
                    
                    number: '2(e)',
                    text: `Write two characteristics of Capitalism.`,
                    answer: `Private ownership of the means of production and the profit motive.`,
                    marks: '2',
                    type: 'short'
                }
            ,
                {
                    id: 'q21',
                    
                    number: '2(f)',
                    text: `Write two demerits of the Green Revolution.`,
                    answer: `Increased use of chemical fertilizers led to soil degradation and water pollution.  High cost of inputs made farming unsustainable for small and marginal farmers.`,
                    marks: '2',
                    type: 'short'
                }
            ,
                {
                    id: 'q22',
                    
                    number: '2(g)',
                    text: `Define Westernisation.`,
                    answer: `Westernisation is the adoption of Western culture, including its values, beliefs, and practices, by societies outside of the West.  It involves the influence of Western ideas, technologies, and social structures on non-Western cultures.`,
                    marks: '2',
                    type: 'short'
                }
            ,
                {
                    id: 'q23',
                    
                    number: '2(h)',
                    text: `Write two advantages of Liberalisation.`,
                    answer: `Increased competition and greater choice of goods and services for consumers;  and  higher efficiency and increased productivity due to the removal of unnecessary restrictions on businesses.`,
                    marks: '2',
                    type: 'short'
                }
            ,
                {
                    id: 'q24',
                    
                    number: '2(i)',
                    text: `What is the “Zamindari System”?`,
                    answer: `The Zamindari system was a land revenue system prevalent in British India.  Under this system, Zamindars, who were essentially intermediaries, collected land revenue from peasants and remitted a portion to the British government.  They held considerable power over the peasants, often exploiting them through high taxes and other exploitative practices.`,
                    marks: '2',
                    type: 'short'
                }
            ,
                {
                    id: 'q25',
                    
                    number: '2(j)',
                    text: `Why did Tribal Movements start in India?`,
                    answer: `Tribal movements in India stemmed from the alienation and exploitation faced by tribal communities due to British policies.  These policies included the loss of forest rights, the introduction of revenue systems that disrupted traditional economies, and the encroachment of their lands by outsiders.  This led to widespread resentment and ultimately, armed resistance.`,
                    marks: '2',
                    type: 'short'
                }
            ,
                {
                    id: 'q26',
                    
                    number: '2(k)',
                    text: `Write two obstacles in National integration.`,
                    answer: `Communalism and regionalism.  Communalism refers to the feeling of superiority of one's own religious community over others, leading to conflict and hindering national unity. Regionalism, on the other hand, prioritizes the interests of a specific region over the nation as a whole, creating divisions and undermining national integration.`,
                    marks: '2',
                    type: 'short'
                }
            ,
                {
                    id: 'q27',
                    
                    number: '2(l)',
                    text: `Name any two Women’s Organisations of Modern India.`,
                    answer: `The All India Women's Conference and the National Federation of Indian Women.`,
                    marks: '2',
                    type: 'short'
                }
            ,
                {
                    id: 'q28',
                    
                    number: '2(m)',
                    text: `Mention any two characteristics of the Indian Constitution.`,
                    answer: `Two characteristics of the Indian Constitution are its federal structure and its commitment to fundamental rights.  The federal structure divides power between the Union and the States, ensuring a balance of authority.  Fundamental rights, enshrined in Part III, guarantee basic human freedoms and liberties to all citizens.`,
                    marks: '2',
                    type: 'short'
                }
            ,
                {
                    id: 'q29',
                    
                    number: '2(n)',
                    text: `Write two demerits of Democracy.`,
                    answer: `Democracies can be slow and inefficient in decision-making as reaching a consensus among diverse groups takes time.  Also, leaders may be held accountable to the public, but this can lead to instability if the public is easily swayed by short-term interests rather than long-term planning.`,
                    marks: '2',
                    type: 'short'
                }
            ,
                {
                    id: 'q30',
                    
                    number: '2(o)',
                    text: `Write the names of any two regional political parties of Assam.`,
                    answer: `Asom Gana Parishad (AGP) and Bodoland People's Front (BPF).`,
                    marks: '2',
                    type: 'short'
                }
            ,
                {
                    id: 'q31',
                    
                    number: '2(p)',
                    text: `Write two differences between Social Demography and Formal Demography.`,
                    answer: `Social demography focuses on the social aspects of population, examining how social factors like class, caste, gender, and religion influence population processes like fertility, mortality, and migration.  Formal demography, on the other hand, primarily deals with the quantitative aspects of population, using statistical methods to analyze population size, distribution, and change over time, often without explicitly considering social context.`,
                    marks: '2',
                    type: 'short'
                }
            
            ]
        ,
            'section-3': [
                
                {
                    id: 'q32',
                    
                    number: '3(a)',
                    text: `Write any four impacts of Colonialism on Indian Society.`,
                    answer: `Colonialism had profound and lasting impacts on Indian society. Firstly, it led to the destruction of traditional crafts and industries, as British policies favoured the import of British manufactured goods, leading to the decline of indigenous production.  Secondly, it created a new class structure, with the emergence of a wealthy, Westernized elite and a vast impoverished peasantry.  Thirdly, it introduced new administrative systems and legal frameworks, often undermining existing social structures and power dynamics. Finally, colonialism resulted in the growth of a nationalist movement, as Indians increasingly resisted British rule and sought self-governance.`,
                    marks: '4',
                    type: 'long'
                }
            ,
                {
                    id: 'q33',
                    
                    number: '3(b)',
                    text: `Write a note on the Indian Family Planning Programme.`,
                    answer: `The Indian Family Planning Programme, initiated in 1952, aimed to reduce the country's high population growth rate.  Initially focusing on promoting family limitation through various methods like sterilization, IUDs, and condoms, it faced challenges in achieving its goals due to factors like low awareness, lack of access to services, and cultural resistance.  Later phases incorporated greater emphasis on educating the public about reproductive health, including family planning, maternal and child health, and sexually transmitted infections.  The programme has evolved over time, incorporating a more comprehensive approach to reproductive and sexual health, shifting from a purely quantitative target-oriented approach to a qualitative one focused on informed choices and empowerment.  However, challenges related to accessibility, affordability, and social acceptance of various methods continue to exist.`,
                    marks: '4',
                    type: 'long'
                }
            ,
                {
                    id: 'q34',
                    
                    number: '3(c)',
                    text: `What are the common characteristics of a tribe?`,
                    answer: `Tribes typically share common characteristics such as a strong sense of community and shared identity based on kinship, common ancestry, and a shared culture.  They often have their own distinct language or dialect, customs, traditions, and social structures, often organized around lineage and clan systems.  Economic activities are frequently based on traditional practices like hunting, gathering, pastoralism, or shifting cultivation, though this can vary significantly depending on the specific tribe and its environment.  A relatively egalitarian social structure, with less pronounced social stratification compared to many other societies, is also often observed, although power structures and hierarchies can exist within tribal communities.  Finally, a close relationship with their natural environment and a strong belief in traditional religious and spiritual practices are common features.`,
                    marks: '4',
                    type: 'long'
                }
            ,
                {
                    id: 'q35',
                    
                    number: '3(d)',
                    text: `Explain Market as a Social Institution.`,
                    answer: `A market, as a social institution, is a system of social relations that facilitates exchange of goods and services.  It's not merely a physical place but a complex network of interactions governed by social norms, rules, and regulations.  These interactions involve buyers and sellers, influenced by factors like supply and demand, price mechanisms, and competition.  The market's structure, whether perfectly competitive, monopolistic, or oligopolistic, shapes the power dynamics between participants and influences resource allocation within society.  Furthermore, the market's functioning is embedded within a broader social context, influenced by government policies, cultural values, and technological advancements.  Its efficiency and fairness are subject to ongoing social debate and regulation.`,
                    marks: '4',
                    type: 'long'
                }
            ,
                {
                    id: 'q36',
                    
                    number: '3(e)',
                    text: `Analyse the Indian Caste System as a Discriminatory System.`,
                    answer: `The Indian caste system, a hierarchical social structure, is inherently discriminatory.  It's based on birth, assigning individuals to specific groups (Brahmins, Kshatriyas, Vaishyas, Shudras, and Dalits/Untouchables) with predetermined social roles and status.  This system perpetuates social inequality by restricting social mobility and access to resources, education, and opportunities based solely on one's birth.  Dalits, for instance, historically faced severe discrimination, including social exclusion, forced labour, and violence, denied basic human rights and dignity.  Even though legally abolished, the system's legacy continues through social practices and prejudices, leading to continued discrimination and marginalization of lower castes.  The system's rigidity and the associated stigma create a discriminatory environment that limits social and economic advancement for those born into lower castes, violating principles of equality and justice.`,
                    marks: '4',
                    type: 'long'
                }
            ,
                {
                    id: 'q37',
                    
                    number: '3(f)',
                    text: `“Inequalities between men and women are social rather than natural.” Explain with the help of examples.`,
                    answer: `The statement "Inequalities between men and women are social rather than natural" highlights that differences in the roles, opportunities, and status of men and women are primarily constructed by society and culture, not determined by biological differences.  Natural differences exist, but these are often exaggerated and used to justify social inequalities. For example,  NCERT texts discuss how societal norms dictate that women are primarily responsible for domestic work, limiting their participation in the public sphere and economic activities. This division of labour is not biologically determined; it's a social construct that varies across cultures and time periods.  Similarly, unequal access to education, healthcare, and political representation are not based on inherent biological differences but are the result of discriminatory social practices and norms.  The concept of patriarchy, as explained in NCERT, reinforces male dominance and female subordination through social structures and institutions, further illustrating how gender inequality is socially constructed.  These inequalities are perpetuated through various social mechanisms, including gender stereotypes, biased laws, and unequal distribution of resources, all of which are socially created and maintained.`,
                    marks: '4',
                    type: 'long'
                }
            ,
                {
                    id: 'q38',
                    
                    number: '3(g)',
                    text: `What is meant by Patriarchy? Write any three characteristics of a Patriarchal System. (1+3=4)`,
                    answer: `Patriarchy refers to a social system where men hold primary power and predominate in roles of political leadership, moral authority, social privilege, and control of property.  Three characteristics of a patriarchal system are:  (i) Male dominance in decision-making within families and communities; (ii) Unequal access to resources and opportunities, favouring men over women; (iii)  Perpetuation of gender stereotypes and roles that subordinate women.`,
                    marks: '4',
                    type: 'long'
                }
            ,
                {
                    id: 'q39',
                    
                    number: '3(h)',
                    text: `What is meant by Regionalism? Write any three causes of Regionalism in India.`,
                    answer: `Regionalism refers to the feeling of regional identity and loyalty, sometimes leading to demands for greater autonomy or even separation from the larger nation.  It is a manifestation of diverse cultural, linguistic, and economic interests within a country. Three causes of regionalism in India are:  (i)  Uneven development leading to inter-regional disparities in economic opportunities and infrastructure, creating resentment among less developed regions. (ii)  Linguistic and cultural differences, with distinct regional identities and aspirations sometimes leading to demands for separate states or greater regional autonomy. (iii)  Political factors, such as the dominance of particular regions or groups in national politics, can fuel regional grievances and demands for a greater share of power and resources.`,
                    marks: '4',
                    type: 'long'
                }
            ,
                {
                    id: 'q40',
                    
                    number: '3(i)',
                    text: `Write any four negative impacts of Modernization.`,
                    answer: `Modernization, while bringing progress, also led to several negative impacts.  Firstly, it resulted in the widening gap between the rich and the poor, creating social inequalities as benefits were not equally distributed. Secondly, environmental degradation increased due to rapid industrialization and urbanization, leading to pollution and resource depletion. Thirdly, the traditional social structures and values were disrupted, causing social alienation and a loss of cultural identity in some communities. Finally, modernization often led to the exploitation of labor, with workers facing poor working conditions and low wages in the pursuit of industrial growth.`,
                    marks: '4',
                    type: 'long'
                }
            ,
                {
                    id: 'q41',
                    
                    number: '3(j)',
                    text: `Write a note on Sanskritisation.`,
                    answer: `Sanskritisation is a process by which members of lower castes adopt the customs, rituals, and practices of the higher castes, particularly the Brahmins, in an attempt to improve their social status.  This involves adopting Sanskrit-based names, performing Brahminical rituals, and claiming higher caste ancestry.  It's not a wholesale adoption but a selective process, often focusing on aspects that confer prestige.  This process, described by M.N. Srinivas, is not necessarily a complete transformation, and the extent of Sanskritisation varies across different groups and regions.  It's a significant aspect of social mobility in India, illustrating the fluidity and dynamism of the caste system, even while acknowledging its inherent inequalities.`,
                    marks: '4',
                    type: 'long'
                }
            ,
                {
                    id: 'q42',
                    
                    number: '3(k)',
                    text: `Write four functions of Panchayat.`,
                    answer: `Panchayats perform several crucial functions at the village level.  They are responsible for implementing government schemes related to rural development, such as the Mahatma Gandhi National Rural Employment Guarantee Act (MGNREGA).  They also play a vital role in managing local resources like land and water, ensuring equitable distribution and preventing conflicts.  Furthermore, they are involved in the maintenance of local infrastructure, including roads, schools, and other public amenities. Finally, they settle local disputes and conflicts through traditional methods of conflict resolution, promoting social harmony within the village.`,
                    marks: '4',
                    type: 'long'
                }
            ,
                {
                    id: 'q43',
                    
                    number: '3(l)',
                    text: `Define Democracy. What were the three conditions forwarded by John Stuart Mill for the success of Democracy? (1+3=4)`,
                    answer: `Democracy is a form of government where supreme power is vested in the people and exercised by them directly or indirectly through a system of representation, typically involving periodic free and fair elections.  John Stuart Mill, a prominent advocate of democracy, identified three crucial conditions for its success: Firstly, a widespread distribution of political knowledge and awareness among citizens is essential for informed decision-making. Secondly, a culture of discussion, debate, and compromise is necessary to facilitate peaceful conflict resolution and consensus-building.  Finally, the existence of a strong and independent civil society, including active participation of citizens in various social and political organizations, is vital for holding the government accountable and ensuring its responsiveness to the needs of the people.`,
                    marks: '4',
                    type: 'long'
                }
            ,
                {
                    id: 'q44',
                    
                    number: '3(m)',
                    text: `Write a note on the Green Revolution.`,
                    answer: `The Green Revolution, primarily in the 1960s and 70s, involved the introduction of high-yielding variety (HYV) seeds of wheat and rice, along with the use of chemical fertilizers, pesticides, and irrigation.  This led to increased food production, significantly impacting India's food security.  However, it also had negative consequences, including increased dependence on chemical inputs, environmental damage, and regional disparities in its benefits.  The use of HYV seeds required greater irrigation, impacting water resources, and the increased use of pesticides led to soil and water contamination.  While it addressed food shortages, the Green Revolution highlighted the need for sustainable agricultural practices.`,
                    marks: '4',
                    type: 'long'
                }
            ,
                {
                    id: 'q45',
                    
                    number: '3(n)',
                    text: `Write two merits and two demerits of Industrialisation.`,
                    answer: `Industrialisation led to increased production and the growth of new industries, creating employment opportunities and raising the standard of living for some.  However, it also resulted in environmental degradation through pollution and resource depletion.  Furthermore, industrialisation often led to the exploitation of workers with low wages and poor working conditions, creating social inequalities.  Finally, the concentration of industries in certain areas led to uneven development across regions.`,
                    marks: '4',
                    type: 'long'
                }
            ,
                {
                    id: 'q46',
                    
                    number: '3(o)',
                    text: `Name four newspapers which are published in India.`,
                    answer: `The Hindu, The Times of India, Indian Express, and Hindustan Times.`,
                    marks: '4',
                    type: 'long'
                }
            ,
                {
                    id: 'q47',
                    
                    number: '3(p)',
                    text: `Give four features of a Social Movement.`,
                    answer: `Social movements are collective actions aimed at bringing about social change.  Four key features are: (1) Collective action: They involve the participation of a large number of people working together towards a shared goal, unlike individual actions. (2) Shared beliefs and objectives: Participants share a common understanding of the problem and a vision for a better future, fostering a sense of solidarity. (3) Organized structure: Though often informal, social movements develop some form of organization, including leadership, communication networks, and strategies for action. (4)  Use of various methods:  They employ diverse methods to achieve their goals, ranging from peaceful protests and petitions to more confrontational tactics, depending on the context and the movement's objectives.`,
                    marks: '4',
                    type: 'long'
                }
            
            ]
        ,
            'section-4': [
                
                {
                    id: 'q48',
                    
                    number: '4(a)',
                    text: `What type of changes did Colonialism bring about in the Caste System of India? Explain.`,
                    answer: `Colonialism significantly altered the caste system in India.  Firstly, it introduced new hierarchies based on economic status and occupation, challenging the traditional social order.  For example, the British created new categories like "depressed classes" encompassing various marginalized groups, thereby impacting the existing caste structure. Secondly, colonial policies, like the census and land revenue systems, formalized and codified caste identities, leading to their increased rigidity.  The British often used caste divisions to their advantage, employing them for administrative purposes and manipulating inter-caste relations.  Thirdly, the rise of new professions and economic opportunities created by colonialism led to social mobility for some castes, while others experienced further marginalization.  Missionary activities also challenged traditional caste norms, advocating for social reform and equality.  However, it's crucial to note that while colonialism impacted the caste system, it did not create it; pre-existing social hierarchies were manipulated and reshaped by colonial policies.  The colonial legacy continues to influence caste dynamics in contemporary India.`,
                    marks: '6',
                    type: 'long'
                }
            ,
                {
                    id: 'q49',
                    
                    number: '4(b)',
                    text: `Discuss the role of Colonialism in the emergence of the New Market.`,
                    answer: `Colonialism played a crucial role in shaping the New Market.  It created a global network of trade and production, driven by the needs of European powers.  Colonial economies were restructured to serve the metropole, focusing on the extraction of raw materials like cotton, spices, and minerals. This led to the development of plantation agriculture and mining, often involving forced labor and exploitation.  The colonies became captive markets for manufactured goods from Europe, while simultaneously supplying raw materials at low prices. This unequal exchange fueled industrial growth in Europe and the expansion of global capitalism.  The establishment of colonial infrastructure, such as railways and ports, further facilitated the movement of goods and people, integrating colonial economies into the global market.  The imposition of free trade policies, often against the interests of local producers, further solidified the dominance of European powers in the New Market.  Examples include the British East India Company's control over Indian textile production and the exploitation of African resources for European industries.  This system of unequal exchange and exploitation was a fundamental aspect of the New Market's emergence.`,
                    marks: '6',
                    type: 'long'
                }
            ,
                {
                    id: 'q50',
                    
                    number: '4(c)',
                    text: `What is Land Reform? Discuss Land Reform Policy before and after Independence of India. (1+5=6)`,
                    answer: `Land reform refers to the changes in the ownership, tenure, and management of land with the goal of improving agricultural productivity and equity.  Before independence, land ownership was highly concentrated in the hands of a few landlords (Zamindars, Jagirdars, etc.), leaving a large section of the peasantry landless or with insecure tenancy rights.  This resulted in widespread poverty and exploitation.  Post-independence land reforms aimed to redistribute land to landless and marginal farmers, abolish intermediaries like Zamindars, and improve tenancy rights.  The major steps included the abolition of Zamindari and other intermediary tenures, tenancy reforms to provide security of tenure and fair rent to tenants, and land ceiling laws to limit the maximum amount of land an individual could own.  However, the implementation of these reforms faced several challenges, including resistance from landlords, loopholes in legislation, and lack of effective enforcement.  While some success was achieved in certain regions, the overall impact varied across states.  For instance, the abolition of Zamindari was relatively successful in some states, while tenancy reforms often remained ineffective due to weak implementation.  The land ceiling laws also faced significant challenges in implementation, with many loopholes allowing wealthy landowners to retain large tracts of land.  Despite these limitations, land reforms remain a crucial aspect of India's agricultural development policy, aiming to create a more equitable and productive agrarian system.`,
                    marks: '6',
                    type: 'long'
                }
            ,
                {
                    id: 'q51',
                    
                    number: '4(d)',
                    text: `What do you mean by Minority? State the Constitutional provisions to protect Minority Rights. (1+5=6)`,
                    answer: `A minority is a group of people who are numerically smaller than the majority population in a particular region or country and who may also have different religious or linguistic identities.  The Indian Constitution doesn't define 'minority' explicitly but protects minorities based on religion and language.  Constitutional provisions safeguarding minority rights include: Article 29, which guarantees the right to conserve their distinct language, script, or culture; and Article 30, which grants minorities the right to establish and administer educational institutions of their choice.  Furthermore, the Constitution prohibits discrimination on grounds of religion, race, caste, sex, or place of birth (Article 15) and guarantees equality before the law and equal protection of the laws (Article 14).  These articles, along with other provisions like those related to freedom of religion (Articles 25-28), collectively ensure the protection of minority rights.  The Supreme Court has also played a crucial role in interpreting and enforcing these provisions, ensuring the effective protection of minority rights in various contexts, including education and cultural practices.  The National Commission for Minorities further acts as a statutory body to safeguard the interests of minorities.`,
                    marks: '6',
                    type: 'long'
                }
            ,
                {
                    id: 'q52',
                    
                    number: '4(e)',
                    text: `Define Globalisation. Write a note on the effects of Globalisation on different sections of Society. (1+5=6)`,
                    answer: `Globalisation is the increasing interconnectedness and interdependence of countries through the exchange of goods, services, information, and ideas.  It involves the integration of economies across national borders.

Globalisation has had varied effects on different sections of society.  For the wealthy, it has often meant increased opportunities and higher incomes due to access to wider markets and greater investment flows.  However, it has also led to increased competition, potentially impacting some businesses negatively.  The middle class has experienced both benefits, such as access to a wider range of goods and services at competitive prices, and challenges, including job insecurity due to increased competition from global markets and the pressure to constantly upgrade skills.  For the poor, globalisation's impact is complex. While it can create new job opportunities in certain sectors, it can also lead to exploitation and displacement in others, particularly in industries facing global competition.  Furthermore, the benefits of globalisation may not always reach the most vulnerable sections of society, leading to increased inequality.  The impact on farmers is particularly noteworthy; while some benefit from access to global markets, many face intense competition from subsidized agricultural products from developed countries, leading to economic hardship.  Ultimately, the effects of globalisation are unevenly distributed, highlighting the need for policies that ensure its benefits are shared more equitably.`,
                    marks: '6',
                    type: 'long'
                }
            ,
                {
                    id: 'q53',
                    
                    number: '4(f)',
                    text: `Define Media. Write a note on the role of Social Media as an Agent of Social Change. (1+5=6)`,
                    answer: `Media refers to all the means by which information is disseminated to a large number of people.  Social media, a subset of media, utilizes digital technologies to create and share information, ideas, and personal messages.  It acts as an agent of social change by facilitating communication and mobilization across geographical boundaries.  Firstly, social media platforms provide a space for marginalized voices to be heard, challenging dominant narratives and promoting inclusivity.  For example, movements like #MeToo and #BlackLivesMatter gained significant momentum through social media, raising awareness about social injustices and prompting widespread discussions. Secondly, social media enables rapid dissemination of information, facilitating collective action and awareness campaigns on various social issues.  This can range from organizing protests against government policies to raising funds for disaster relief.  Thirdly, social media fosters the creation of online communities built around shared interests and goals, strengthening social bonds and enabling collaborative efforts towards social change.  However, it's crucial to acknowledge that social media also presents challenges, including the spread of misinformation and the potential for online harassment.  Despite these limitations, its role in amplifying marginalized voices, facilitating collective action, and fostering community building makes it a powerful agent of social change in the contemporary world.`,
                    marks: '6',
                    type: 'long'
                }
            ,
                {
                    id: 'q54',
                    
                    number: '4(g)',
                    text: `Define Peasant Movement. Explain the Peasant Movements that started in India. (1+5=6)`,
                    answer: `A peasant movement is a collective action by peasants, primarily agrarian laborers and small farmers, to address grievances related to land ownership, tenancy, taxation, and other socio-economic issues.  These movements often involve protests, strikes, and other forms of resistance against landlords, moneylenders, and the state.

Several significant peasant movements emerged in India.  The Deccan Riots of 1875, triggered by heavy debt burden and oppressive revenue demands, showcased the widespread agrarian distress.  The movements in the early 20th century were often linked to specific regions and issues.  For example, the Indigo Revolt in Bengal (late 19th and early 20th centuries) saw farmers resisting the exploitative indigo plantation system.  Similarly, the Kisan Sabhas, formed in the 1920s and 1930s, played a crucial role in organizing peasant struggles against high rents, forced labor, and unfair taxation.  These movements were often influenced by nationalist ideas and leaders like Mahatma Gandhi, who championed the cause of the peasantry.  The Tebhaga movement in Bengal (1946-47) demanded a two-thirds share of the harvest for the sharecroppers, highlighting the unequal land distribution and tenancy system.  These movements, though diverse in their specific demands and locations, collectively reflected the widespread agrarian discontent and contributed significantly to the shaping of India's post-independence land reforms.  The post-independence period also witnessed various peasant movements, often focused on land redistribution and access to resources.`,
                    marks: '6',
                    type: 'long'
                }
            ,
                {
                    id: 'q55',
                    
                    number: '4(h)',
                    text: `What is meant by Dalit Movement? Highlight the consequences of the Dalit Movement. (1+5=6)`,
                    answer: `The Dalit movement refers to the collective struggles of Dalits (formerly known as "untouchables") against caste-based discrimination and oppression in India.  It encompasses various social, political, and religious movements aiming for social justice, equality, and eradication of untouchability.

The consequences of the Dalit movement have been far-reaching.  Firstly, it led to increased awareness and condemnation of caste-based atrocities, pushing the issue into the national discourse.  Secondly, it resulted in the enactment of significant legislation, such as the Scheduled Castes and Scheduled Tribes (Prevention of Atrocities) Act, aimed at protecting Dalits from violence and discrimination.  Thirdly, the movement contributed to the rise of Dalit political consciousness and representation, with Dalit leaders and organizations playing a crucial role in Indian politics.  Fourthly, it fostered the growth of Dalit literature, art, and culture, giving voice to Dalit experiences and perspectives.  Finally, while significant progress has been made, the movement continues to strive for complete social and economic equality, highlighting the ongoing challenges in achieving a truly casteless society.  The movement's impact is evident in the increased access to education and employment opportunities for Dalits, though disparities persist.  The ongoing struggle for land rights and social justice remains a key aspect of the Dalit movement's legacy.`,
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
          <h1>sociology PYQ Solutions - 2023</h1>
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

export default ExamSolutions2312socio;
