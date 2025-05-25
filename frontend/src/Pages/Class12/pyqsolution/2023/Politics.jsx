import React, { useState } from 'react';

const ExamSolutions2312politics = () => {
  const [expandedQuestions, setExpandedQuestions] = useState({});
  const [activeSection, setActiveSection] = useState('part-a');
  const [searchTerm, setSearchTerm] = useState('');

  const toggleQuestion = (questionId) => {
    setExpandedQuestions(prev => ({
      ...prev,
      [questionId]: !prev[questionId]
    }));
  };

  const toggleAllQuestions = (expand) => {
    const allQuestionIds = ['q1','q2','q3','q4','q5','q6','q7','q8','q9','q10','q11','q12','q13','q14','q15','q16','q17','q18','q19','q20','q21','q22','q23','q24','q25','q26','q27','q28','q29','q30','q31','q32','q33','q34','q35','q36','q37','q38','q39','q40','q41','q42','q43','q44','q45','q46','q47','q48','q49','q50','q51','q52','q53','q54','q55','q56','q57','q58','q59','q60','q61','q62','q63','q64'];
    const newState = {};
    allQuestionIds.forEach(id => {
      newState[id] = expand;
    });
    setExpandedQuestions(newState);
  };

  const questions = {
    
            'part-a': [
                
                {
                    id: 'q1',
                    
                    number: '1(a)',
                    text: `In the Second World War, a member of the Axis Powers was the US / Soviet Union / Germany. (Choose the correct answer)`,
                    answer: `Germany`,
                    marks: '1',
                    type: 'mcq'
                }
            ,
                {
                    id: 'q2',
                    
                    number: '1(b)',
                    text: `How many independent states emerged from the disintegration of the Soviet Union ?`,
                    answer: `Fifteen.`,
                    marks: '1',
                    type: 'short'
                }
            ,
                {
                    id: 'q3',
                    
                    number: '1(c)',
                    text: `In which year 9/11 terrorist attack on the United States was carried out ?`,
                    answer: `2001`,
                    marks: '1',
                    type: 'short'
                }
            ,
                {
                    id: 'q4',
                    
                    number: '1(d)',
                    text: `Which year was Bangladesh born as an independent country ?`,
                    answer: `1971`,
                    marks: '1',
                    type: 'short'
                }
            ,
                {
                    id: 'q5',
                    
                    number: '1(e)',
                    text: `In which country was the Earth Summit held in 1992 ?`,
                    answer: `Brazil.`,
                    marks: '1',
                    type: 'short'
                }
            ,
                {
                    id: 'q6',
                    
                    number: '1(f)',
                    text: `Write the full form of UNEP.`,
                    answer: `United Nations Environment Programme`,
                    marks: '1',
                    type: 'short'
                }
            ,
                {
                    id: 'q7',
                    
                    number: '1(g)',
                    text: `Who is the present Secretary General of U.N.O ?`,
                    answer: `António Guterres`,
                    marks: '1',
                    type: 'short'
                }
            ,
                {
                    id: 'q8',
                    
                    number: '1(h)',
                    text: `When did Cuban Missile crisis occur ?`,
                    answer: `October 1962`,
                    marks: '1',
                    type: 'short'
                }
            ,
                {
                    id: 'q9',
                    
                    number: '1(i)',
                    text: `Berlin Wall was demolished in the year (Fill in the blank)`,
                    answer: `1989`,
                    marks: '1',
                    type: 'short'
                }
            ,
                {
                    id: 'q10',
                    
                    number: '1(j)',
                    text: `The year of which country is known as the collapse of the “Second World” ?`,
                    answer: `1991, the year the Soviet Union collapsed.`,
                    marks: '1',
                    type: 'short'
                }
            ,
                {
                    id: 'q11',
                    
                    number: '2(a)',
                    text: `Mention two consequences of the end of the Cold War.`,
                    answer: `The end of the Cold War led to the emergence of the Unipolar world order dominated by the USA, and it also resulted in the rise of several new regional conflicts as the bipolar structure that had previously contained them collapsed.`,
                    marks: '2',
                    type: 'short'
                }
            ,
                {
                    id: 'q12',
                    
                    number: '2(b)',
                    text: `Which were the member countries of ASEAN when it was formed in 1967 ?`,
                    answer: `When ASEAN was formed in 1967, its member countries were Indonesia, Malaysia, Philippines, Singapore, and Thailand.`,
                    marks: '2',
                    type: 'short'
                }
            ,
                {
                    id: 'q13',
                    
                    number: '2(c)',
                    text: `What is the difference between Deterrence and Defence ?`,
                    answer: `Deterrence aims to prevent war by making the potential costs of aggression unacceptable to a potential adversary, through the credible threat of retaliation.  Defence, on the other hand, focuses on protecting one's own territory and interests from attack, using military and other means, after an attack has commenced or is imminent.  Deterrence is proactive, while defence is reactive.`,
                    marks: '2',
                    type: 'short'
                }
            ,
                {
                    id: 'q14',
                    
                    number: '2(d)',
                    text: `Mention any two areas or regions of the world known as Global Commons.`,
                    answer: `The high seas and the atmosphere are two examples of global commons.  These are areas not under the sovereign jurisdiction of any state and are available for use by all.`,
                    marks: '2',
                    type: 'short'
                }
            ,
                {
                    id: 'q15',
                    
                    number: '2(e)',
                    text: `Mention two causes of Globalisation.`,
                    answer: `Technological advancements, particularly in communication and transportation, and the policies of governments promoting free trade and deregulation.`,
                    marks: '2',
                    type: 'short'
                }
            ,
                {
                    id: 'q16',
                    
                    number: '2(f)',
                    text: `Mention two economic consequences of Globalisation.`,
                    answer: `Increased competition and greater choice for consumers are two economic consequences of globalization.  Competition from foreign companies forces domestic firms to improve efficiency and lower prices, benefiting consumers.  Simultaneously, globalization expands the range of goods and services available to consumers.`,
                    marks: '2',
                    type: 'short'
                }
            ,
                {
                    id: 'q17',
                    
                    number: '2(g)',
                    text: `Mention two conceptions of Security.`,
                    answer: `Traditional conceptions of security focus primarily on military threats and state power, emphasizing national security through military strength and alliances.  A broader, more contemporary conception views security as encompassing not only military aspects but also economic, social, environmental, and human security, recognizing interconnected threats and vulnerabilities.`,
                    marks: '2',
                    type: 'short'
                }
            ,
                {
                    id: 'q18',
                    
                    number: '2(h)',
                    text: `Mention two areas of conflict between India and China.`,
                    answer: `Two areas of conflict between India and China are the boundary dispute in the Himalayas, particularly concerning Aksai Chin and Arunachal Pradesh, and disagreements over water resources originating in the Tibetan Plateau, impacting downstream river systems in India.`,
                    marks: '2',
                    type: 'short'
                }
            ,
                {
                    id: 'q19',
                    
                    number: '2(i)',
                    text: `Write down the names of the Permanent Member States of Security Council of U.N.O.`,
                    answer: `The five permanent members of the UN Security Council are: China, France, Russia, the United Kingdom, and the United States.`,
                    marks: '2',
                    type: 'short'
                }
            ,
                {
                    id: 'q20',
                    
                    number: '2(j)',
                    text: `Write two constraints on American hegemony.`,
                    answer: `The rise of multipolarity, with the emergence of other powerful players like China and the European Union, challenges American dominance.  Secondly, the existence of regional powers and their alliances, often resisting US influence, limits the extent of American hegemony.`,
                    marks: '2',
                    type: 'short'
                }
            ,
                {
                    id: 'q21',
                    
                    number: '3(a)',
                    text: `Discuss how the policy of non-alignment helped India during Cold War period.`,
                    answer: `India's non-aligned policy, adopted during the Cold War, proved crucial for its survival and development.  It allowed India to maintain its sovereignty and independence, avoiding entanglement in the ideological conflict between the US and USSR.  This neutrality enabled India to receive aid and assistance from both blocs, crucial for its post-independence economic development and strengthening its defence capabilities.  For example, India received substantial economic aid from the Soviet Union, which helped in building its public sector industries and infrastructure.  Simultaneously, India also received technological and economic assistance from the West, particularly in areas like agriculture and technology.  Furthermore, non-alignment provided India with a platform to champion the cause of newly independent nations and advocate for a multipolar world order, enhancing its international standing and influence.  This policy allowed India to pursue its own national interests without being dictated by either superpower, contributing significantly to its peaceful development and global stature.`,
                    marks: '4',
                    type: 'long'
                }
            ,
                {
                    id: 'q22',
                    
                    number: '3(b)',
                    text: `Briefly discuss the factors that forced Gorbachev to initiate reforms in the Soviet Union.`,
                    answer: `The deteriorating economic conditions in the Soviet Union were a major factor pushing Gorbachev towards reforms.  Stagnant agricultural production, inefficient industries, and a growing technological gap with the West created widespread shortages of consumer goods and a decline in living standards.  Furthermore, the Afghan war proved costly and unpopular, draining resources and highlighting the limitations of the Soviet system.  Finally, the rise of nationalist sentiments within the various Soviet republics, demanding greater autonomy, created internal instability and threatened the integrity of the USSR itself.  These combined pressures forced Gorbachev to consider radical changes, leading to Perestroika (economic restructuring) and Glasnost (openness).`,
                    marks: '4',
                    type: 'long'
                }
            ,
                {
                    id: 'q23',
                    
                    number: '3(c)',
                    text: `Mention two economic and two military influence of the European Union.`,
                    answer: `The European Union's economic influence is significant due to its large single market, facilitating free movement of goods, services, capital, and people, leading to increased trade and economic growth.  It also plays a major role in global economic governance through institutions like the European Central Bank and its influence on international trade agreements.  Militarily, the EU promotes collective security through collaborative defence initiatives and peacekeeping operations.  It also contributes significantly to NATO, impacting global security strategies.`,
                    marks: '4',
                    type: 'short'
                }
            ,
                {
                    id: 'q24',
                    
                    number: '3(d)',
                    text: `Mention two areas of co-operation and two areas of disagreement between India and Bangladesh.`,
                    answer: `Two areas of cooperation between India and Bangladesh include sharing of river waters, particularly through agreements like the Ganges Water Sharing Treaty, and collaboration on infrastructure projects like the construction of roads and railways connecting the two countries.  These initiatives foster economic growth and regional connectivity.  Two areas of disagreement involve the issue of illegal migration across the border, causing strain on resources and security concerns in India, and disputes over maritime boundaries and resource sharing in the Bay of Bengal.  These disagreements often require diplomatic efforts and negotiations for resolution.`,
                    marks: '4',
                    type: 'short'
                }
            ,
                {
                    id: 'q25',
                    
                    number: '3(e)',
                    text: `Write a note on the idea of global security.`,
                    answer: `Global security, as understood within the NCERT framework, encompasses the multifaceted threats to international peace and stability.  It goes beyond military security to include economic security, environmental security, and human security.  Economic inequalities between nations, resource scarcity leading to conflicts, and climate change impacting vulnerable populations are all key aspects.  The concept emphasizes the interconnectedness of these threats, highlighting that a problem in one area can easily destabilize others. For instance, climate change-induced migration can exacerbate existing tensions and lead to conflicts over resources, impacting both human and national security.  Effective global security requires international cooperation, through organizations like the UN, to address these interconnected challenges and promote sustainable development.`,
                    marks: '4',
                    type: 'long'
                }
            ,
                {
                    id: 'q26',
                    
                    number: '3(f)',
                    text: `Write a note on the anti-globalisation movement.`,
                    answer: `The anti-globalisation movement is a diverse and widespread protest against the negative impacts of globalisation.  It argues that globalisation, while promoting economic growth in some areas, exacerbates inequalities, exploits workers in developing countries, damages the environment, and undermines local cultures.  Key concerns include the dominance of multinational corporations, the imposition of unfair trade practices, and the loss of national sovereignty.  Protests often target institutions like the World Trade Organization (WTO) and the International Monetary Fund (IMF), seen as symbols of neoliberal policies that favour corporate interests over social and environmental well-being.  Examples include the Seattle protests of 1999 against the WTO ministerial conference, highlighting concerns about labour rights and environmental degradation.  The movement encompasses a wide range of actors, from NGOs and social movements to academics and trade unions, united by a critique of the unequal distribution of benefits and costs associated with globalisation.`,
                    marks: '4',
                    type: 'long'
                }
            ,
                {
                    id: 'q27',
                    
                    number: '3(g)',
                    text: `What are the grounds on which India supports the restructuring of U.N.O. ? Discuss.`,
                    answer: `India advocates for UN reform primarily on grounds of enhancing the organisation's legitimacy, effectiveness, and representativeness.  This includes expanding the Security Council to reflect contemporary geopolitical realities, particularly granting permanent membership to countries from Africa, Asia, and Latin America, thereby addressing the underrepresentation of developing nations.  India also emphasizes the need for reforms in the UN's working methods and decision-making processes to ensure greater transparency, accountability, and efficiency.  A more equitable and inclusive UN is crucial for addressing global challenges like peace and security, sustainable development, and climate change effectively.  The current structure, reflecting a post-World War II power dynamic, is seen as outdated and inadequate for tackling 21st-century issues.`,
                    marks: '4',
                    type: 'long'
                }
            ,
                {
                    id: 'q28',
                    
                    number: '3(h)',
                    text: `Discuss in brief the functions of the World Bank.`,
                    answer: `The World Bank, primarily through its International Bank for Reconstruction and Development (IBRD) and International Development Association (IDA), provides financial and technical assistance to developing countries.  Its functions include providing loans and grants for development projects focusing on poverty reduction, infrastructure development (like roads, power, and irrigation), and promoting sustainable economic growth.  It also offers technical expertise and policy advice to member countries, helping them improve governance and institutional capacity.  Essentially, it aims to reduce poverty and improve living standards globally.`,
                    marks: '4',
                    type: 'long'
                }
            ,
                {
                    id: 'q29',
                    
                    number: '4(a)',
                    text: `Discuss U.S. hegemony as the World Superpower.`,
                    answer: `US hegemony after the Cold War rests on its military power, economic strength, and cultural influence.  Its military capabilities, including a vast network of military bases globally and advanced weaponry, allow for unparalleled projection of power. Economically, the US boasts the world's largest economy, wielding significant influence through international financial institutions like the IMF and World Bank.  Its cultural dominance, spread through Hollywood films, music, and consumer brands, shapes global perceptions and lifestyles. However, this hegemony is challenged by the rise of other powers like China and the increasing multipolarity of the world order.  The US faces criticism for its unilateral actions, perceived as undermining international norms and institutions.  The global financial crisis of 2008 also exposed vulnerabilities in the US economic system, further questioning its unchallenged dominance.  The rise of non-state actors and transnational issues like terrorism and climate change also complicate the exercise of US hegemony, demonstrating that its power is not absolute and faces significant limitations in the 21st century.`,
                    marks: '6',
                    type: 'long'
                }
            ,
                {
                    id: 'q30',
                    
                    number: '4(b)',
                    text: `Discuss how health epidemics are a new threat to global security.`,
                    answer: `Health epidemics pose a significant threat to global security by disrupting societal stability and causing widespread economic damage.  NCERT highlights how pandemics, like the COVID-19 outbreak, can overwhelm healthcare systems, leading to shortages of medical personnel and essential supplies. This impacts not only the immediate health crisis but also broader societal functions, including education, trade, and governance.  The economic consequences are substantial, with disruptions to supply chains, reduced productivity, and increased national debt.  Furthermore, epidemics can exacerbate existing inequalities, disproportionately affecting vulnerable populations and potentially leading to social unrest and conflict.  The rapid spread of misinformation and the erosion of public trust in institutions during a health crisis further destabilize societies, creating fertile ground for political instability and even violent extremism.  The interconnected nature of the globalized world means that a health crisis in one region can quickly escalate into a global emergency, demanding international cooperation and resource mobilization, which can be challenging to achieve effectively.  Therefore, health epidemics are not merely public health concerns but also significant threats to global peace and security, requiring proactive and coordinated global responses.`,
                    marks: '6',
                    type: 'long'
                }
            ,
                {
                    id: 'q31',
                    
                    number: '4(c)',
                    text: `Do you think that India should be given permanent membership in the UN Security Council ? Justify your answer.`,
                    answer: `India's claim for permanent membership in the UN Security Council rests on several factors highlighted in NCERT texts.  Its large population, significant economic growth, and its commitment to multilateralism are strong arguments.  India's consistent contribution to UN peacekeeping operations, its active participation in various UN forums, and its adherence to the principles of the UN Charter further strengthen its case.  However, the existing structure of the Security Council, reflecting the post-World War II power dynamics, presents a significant hurdle.  Reform of the Security Council, including expansion of permanent and non-permanent members, is a complex process requiring consensus among existing members. While India's credentials are strong, the political realities and the need for broader representation within the council make the path to permanent membership challenging.  Therefore, while India deserves consideration based on its contributions and global standing, the final decision depends on complex geopolitical factors and negotiations within the UN.`,
                    marks: '6',
                    type: 'long'
                }
            ,
                {
                    id: 'q32',
                    
                    number: '4(d)',
                    text: `Write a note on the principal organs of the United Nations.`,
                    answer: `The principal organs of the United Nations are the General Assembly, the Security Council, the Economic and Social Council (ECOSOC), the Trusteeship Council, the International Court of Justice (ICJ), and the Secretariat.  The General Assembly is the main deliberative, policymaking and representative organ.  The Security Council is responsible for maintaining international peace and security. ECOSOC coordinates the economic and social work of the UN and its specialized agencies. The Trusteeship Council, originally established to supervise Trust Territories, is currently inactive. The ICJ is the principal judicial organ, settling legal disputes between states. The Secretariat carries out the day-to-day work of the UN under the direction of the Secretary-General.  Each organ plays a distinct role in achieving the UN's purposes and principles as outlined in the UN Charter.`,
                    marks: '6',
                    type: 'long'
                }
            
            ]
        ,
            'part-b': [
                
                {
                    id: 'q33',
                    
                    number: '5(a)',
                    text: `In which state of India, for the first time in the world, a Communist Party government came to power through democratic election ?`,
                    answer: `Kerala.`,
                    marks: '1',
                    type: 'short'
                }
            ,
                {
                    id: 'q34',
                    
                    number: '5(b)',
                    text: `______ was the chairman of the Drafting Committee of the Constituent Assembly. (Fill in the blank)`,
                    answer: `Dr. B.R. Ambedkar`,
                    marks: '1',
                    type: 'short'
                }
            ,
                {
                    id: 'q35',
                    
                    number: '5(c)',
                    text: `Where was the first Summit of NAM held ?`,
                    answer: `Belgrade.`,
                    marks: '1',
                    type: 'short'
                }
            ,
                {
                    id: 'q36',
                    
                    number: '5(d)',
                    text: `China invaded India in 1960/1962/1964. (Choose the correct answer)`,
                    answer: `1962`,
                    marks: '1',
                    type: 'mcq'
                }
            ,
                {
                    id: 'q37',
                    
                    number: '5(e)',
                    text: `Mention the name of a prominent leader of the Narmada Bachao Movement.`,
                    answer: `Medha Patkar.`,
                    marks: '1',
                    type: 'short'
                }
            ,
                {
                    id: 'q38',
                    
                    number: '5(f)',
                    text: `When was the State Reorganisation Act passed ?`,
                    answer: `The State Reorganisation Act was passed in 1956.`,
                    marks: '1',
                    type: 'short'
                }
            ,
                {
                    id: 'q39',
                    
                    number: '5(g)',
                    text: `The Right to Information Act came into force in 2005. (Write True or False)`,
                    answer: `True`,
                    marks: '1',
                    type: 'short'
                }
            ,
                {
                    id: 'q40',
                    
                    number: '5(h)',
                    text: `In which year the Shah Commission of Inquiry was appointed ?`,
                    answer: `1977`,
                    marks: '1',
                    type: 'short'
                }
            ,
                {
                    id: 'q41',
                    
                    number: '5(i)',
                    text: `Who started “Total Revolution” ?`,
                    answer: `Jayaprakash Narayan.`,
                    marks: '1',
                    type: 'short'
                }
            ,
                {
                    id: 'q42',
                    
                    number: '5(j)',
                    text: `Who was the founder President of Bharatiya Jana Sangha ?`,
                    answer: `Shyama Prasad Mukherjee.`,
                    marks: '1',
                    type: 'short'
                }
            ,
                {
                    id: 'q43',
                    
                    number: '6(a)',
                    text: `Mention two challenges India faced immediately after independence.`,
                    answer: `Partition and its aftermath, leading to widespread communal violence and displacement, posed a significant challenge.  The integration of princely states into the Indian Union presented another major hurdle, requiring delicate negotiations and political maneuvering.`,
                    marks: '2',
                    type: 'short'
                }
            ,
                {
                    id: 'q44',
                    
                    number: '6(b)',
                    text: `Mention two consequences of the Partition of India.`,
                    answer: `The Partition resulted in widespread communal violence and the displacement of millions of people, leading to immense human suffering.  Secondly, it created the refugee problem, with large-scale migration across newly formed borders, causing significant social and economic disruption.`,
                    marks: '2',
                    type: 'short'
                }
            ,
                {
                    id: 'q45',
                    
                    number: '6(c)',
                    text: `Who was the official Congress candidate for the Presidential election in 1969 ? Who won the election ?`,
                    answer: `The official Congress candidate for the Presidential election in 1969 was Neelam Sanjiva Reddy.  V. V. Giri won the election.`,
                    marks: '2',
                    type: 'short'
                }
            ,
                {
                    id: 'q46',
                    
                    number: '6(d)',
                    text: `What do you mean by Defection ?`,
                    answer: `Defection refers to the act of a member of a political party leaving the party to join another party or to become an independent.  It often involves changing allegiance during the tenure of an elected office, undermining the mandate given by the voters.`,
                    marks: '2',
                    type: 'short'
                }
            ,
                {
                    id: 'q47',
                    
                    number: '6(e)',
                    text: `Mention two consequences of the Mizoram Accord signed in 1986.`,
                    answer: `The Mizoram Accord of 1986 led to the formation of the state of Mizoram and the integration of the Mizo National Front (MNF) into the Indian political mainstream.`,
                    marks: '2',
                    type: 'short'
                }
            ,
                {
                    id: 'q48',
                    
                    number: '6(f)',
                    text: `Mention two features of popular movements in India.`,
                    answer: `Two features of popular movements in India are their diverse participation, encompassing various social groups and classes, and their use of varied methods of protest, including petitions, strikes, and public demonstrations.`,
                    marks: '2',
                    type: 'short'
                }
            ,
                {
                    id: 'q49',
                    
                    number: '6(g)',
                    text: `Write two causes of origin of regionalism in India.`,
                    answer: `Linguistic diversity and the unequal distribution of resources are two major causes of regionalism in India.  Linguistic differences have led to the formation of distinct regional identities and aspirations, sometimes resulting in demands for separate states or greater autonomy. Unequal distribution of resources, such as water, jobs, and infrastructure, can create resentment among different regions, leading to inter-regional conflicts and the rise of regional political parties advocating for their specific interests.`,
                    marks: '2',
                    type: 'short'
                }
            ,
                {
                    id: 'q50',
                    
                    number: '6(h)',
                    text: `Write any two features of coalition government in India.`,
                    answer: `Two features of coalition governments in India are:  (i)  They are formed by an alliance of two or more political parties, none of which has a clear majority in the Lok Sabha. This necessitates power-sharing among diverse ideologies and interests. (ii)  Such governments are often unstable due to inherent tensions and disagreements among coalition partners, leading to frequent shifts in power dynamics and policy changes.`,
                    marks: '2',
                    type: 'short'
                }
            ,
                {
                    id: 'q51',
                    
                    number: '6(i)',
                    text: `Write two consequences of 1977 Lok Sabha election.`,
                    answer: `The 1977 Lok Sabha election resulted in the defeat of Indira Gandhi's Congress party and the landslide victory of the Janata Party, marking a significant shift in Indian politics.  Secondly, it demonstrated the power of public opinion and the potential for a non-Congress government to be formed at the national level.`,
                    marks: '2',
                    type: 'short'
                }
            ,
                {
                    id: 'q52',
                    
                    number: '6(j)',
                    text: `Mention two consequences of National Emergency declared in 1975.`,
                    answer: `The declaration of the National Emergency in 1975 led to the suspension of fundamental rights, particularly Articles 14, 19, 21, and 22, impacting civil liberties.  Secondly, it resulted in widespread arrests of political opponents and suppression of dissent, undermining democratic processes.`,
                    marks: '2',
                    type: 'short'
                }
            ,
                {
                    id: 'q53',
                    
                    number: '7(a)',
                    text: `Discuss briefly the causes of the dominance of Congress Party in the politics of India after independence.`,
                    answer: `The Congress party's dominance in post-independence India stemmed from several factors.  Firstly, its role in the national movement provided it with widespread popularity and a strong organizational structure reaching across the country.  Secondly, the party effectively mobilized diverse social groups, including peasants, workers, and the middle class, through its inclusive ideology and promises of social and economic justice.  Thirdly, the initial years saw a lack of strong opposition parties capable of challenging the Congress's hegemony.  Finally, the Congress benefited from the legacy of Mahatma Gandhi and Jawaharlal Nehru, whose leadership and charisma cemented the party's image as the natural leader of the nation.  This combination of factors ensured Congress's electoral success for several decades.`,
                    marks: '4',
                    type: 'long'
                }
            ,
                {
                    id: 'q54',
                    
                    number: '7(b)',
                    text: `What were the major objectives of Jawaharlal Nehru’s foreign policy ? Discuss briefly.`,
                    answer: `Jawaharlal Nehru's foreign policy aimed at achieving peace and security through non-alignment, promoting international cooperation, and upholding the principles of sovereign equality and non-interference in the internal affairs of other nations.  He sought to build strong relationships with newly independent nations, fostering solidarity among them against colonialism and imperialism.  His policy also emphasized peaceful coexistence and disarmament, advocating for a world free from the threat of nuclear war.  This was reflected in India's active participation in the Non-Aligned Movement and its efforts to resolve international conflicts through diplomacy.`,
                    marks: '4',
                    type: 'long'
                }
            ,
                {
                    id: 'q55',
                    
                    number: '7(c)',
                    text: `Write a short note on the demands for autonomy in North-East India.`,
                    answer: `The demand for autonomy in North-East India stems from a complex interplay of factors rooted in historical grievances and socio-political realities.  Historically, the region's diverse ethnic groups experienced limited integration with the rest of India, leading to feelings of marginalization and cultural alienation.  This was further exacerbated by the imposition of a uniform administrative system and policies perceived as insensitive to local needs and aspirations.  Consequently, various groups demanded greater control over their resources and affairs, expressing this through movements advocating for greater autonomy, ranging from regional autonomy within the Indian Union to complete independence.  These demands often manifested in armed insurgencies, political agitations, and cultural assertion movements, highlighting the deep-seated desire for self-governance and protection of unique identities in the face of perceived external dominance.  The specific demands varied across different groups, reflecting the region's remarkable diversity, but a common thread was the desire for a greater say in shaping their own destinies.`,
                    marks: '4',
                    type: 'long'
                }
            ,
                {
                    id: 'q56',
                    
                    number: '7(d)',
                    text: `Discuss the factors that helped BJP to emerge as a dominant political party.`,
                    answer: `The BJP's rise to dominance can be attributed to several factors.  Firstly, the party effectively tapped into the growing Hindutva ideology, resonating with a significant section of the Hindu population. This was coupled with a strong organizational structure, enabling effective mobilization and campaigning.  Secondly, the BJP successfully projected a strong and decisive leadership, particularly under Narendra Modi, appealing to voters seeking stability and development.  Thirdly,  the party adopted a flexible and pragmatic approach, adapting its strategies to suit different regional contexts and electoral needs.  Finally,  economic liberalization and the subsequent growth, while not solely attributable to the BJP, contributed to a positive perception of the party amongst certain segments of the population.  These factors, combined with effective use of media and technology, facilitated the BJP's emergence as a dominant political force in India.`,
                    marks: '4',
                    type: 'long'
                }
            ,
                {
                    id: 'q57',
                    
                    number: '7(e)',
                    text: `Give suggestions to curb communalism in India.`,
                    answer: `Promoting constitutional values of secularism and democracy through education and public awareness campaigns is crucial.  Encouraging inter-community dialogue and interaction, fostering a sense of shared national identity, and celebrating India's diversity can help break down barriers.  Strict implementation of laws against communal violence and hate speech, coupled with impartial and timely justice, is essential.  Finally, empowering marginalized communities and addressing their grievances can prevent exploitation and the spread of communal tensions.`,
                    marks: '4',
                    type: 'long'
                }
            ,
                {
                    id: 'q58',
                    
                    number: '7(f)',
                    text: `Write a note on India’s nuclear policy.`,
                    answer: `India's nuclear policy is guided by the principles of No First Use (NFU) and minimum deterrence.  It emphasizes a credible minimum deterrent capability, sufficient to deter any aggression against the nation.  This policy is rooted in the country's commitment to peaceful uses of nuclear energy, while maintaining a robust nuclear arsenal for national security.  India's nuclear doctrine prioritizes the safety and security of its nuclear weapons and emphasizes restraint in their use.  The policy also underscores India's commitment to international non-proliferation efforts, while reserving the right to develop its nuclear capabilities for self-defense.`,
                    marks: '4',
                    type: 'long'
                }
            ,
                {
                    id: 'q59',
                    
                    number: '7(g)',
                    text: `Mention two positive and two negative consequences of the Green Revolution.`,
                    answer: `Increased food grain production, leading to food security and reduced dependence on imports, are two positive consequences of the Green Revolution.  However, it also led to environmental degradation through increased use of chemical fertilizers and pesticides, and it caused regional disparities in agricultural development, benefiting larger farmers more than small and marginal farmers.`,
                    marks: '4',
                    type: 'short'
                }
            ,
                {
                    id: 'q60',
                    
                    number: '7(h)',
                    text: `Write any four features of Indian party system.`,
                    answer: `The Indian party system is characterized by its multi-party nature, with numerous national and regional parties competing for power.  Secondly, it exhibits a dominance of national parties, particularly the Congress and BJP, although regional parties hold significant influence in their respective states.  Thirdly, the system is marked by coalition governments, frequently necessitating alliances and compromises between different parties to form a ruling majority. Finally,  ideological differences between parties are often blurred, with pragmatic considerations and electoral calculations playing a significant role in party alliances and policy positions.`,
                    marks: '4',
                    type: 'short'
                }
            ,
                {
                    id: 'q61',
                    
                    number: '8(a)',
                    text: `Discuss the changing relations of India with Pakistan.`,
                    answer: `India and Pakistan's relationship has been characterized by periods of cooperation and intense conflict since partition in 1947.  Initial hostility stemmed from the unresolved Kashmir issue, leading to three major wars (1947-48, 1965, and 1971) and numerous smaller skirmishes.  The 1971 war resulted in the creation of Bangladesh, significantly altering the regional power dynamic.  Despite the Simla Agreement (1972) aiming for peaceful resolution and normalization, mistrust persisted.  Subsequent years witnessed fluctuating relations, marked by periods of dialogue (like the Lahore Declaration in 1999) interspersed with heightened tensions, often triggered by cross-border terrorism and military escalations.  The 2008 Mumbai attacks severely damaged the peace process.  While attempts at dialogue have continued intermittently, including back-channel communications,  the core issue of Kashmir and cross-border terrorism remain major obstacles to lasting peace and normalization of relations.  The recent increase in ceasefire violations and heightened rhetoric further highlight the fragility of the relationship.  The overall trajectory reflects a complex interplay of historical baggage, security concerns, and domestic political considerations in both countries.`,
                    marks: '6',
                    type: 'long'
                }
            ,
                {
                    id: 'q62',
                    
                    number: '8(b)',
                    text: `Briefly discuss about the controversies regarding emergency. Was the emergency necessary ? 4+2=6`,
                    answer: `The Emergency (1975-77) imposed by Indira Gandhi's government remains highly controversial.  Criticisms centered on the suspension of fundamental rights, particularly Articles 14, 19, and 21, leading to widespread arrests of political opponents, journalists, and activists without due process.  The press was censored, and dissent was brutally suppressed.  The misuse of the Maintenance of Internal Security Act (MISA) resulted in arbitrary detentions and torture.  Forced sterilizations under the family planning program further fueled public outrage.  The government's actions were seen as a blatant violation of democratic norms and principles of justice.

Whether the Emergency was necessary is debatable.  The government argued it was essential to maintain order and stability amidst growing internal conflicts and threats to national unity.  However, critics argue that the government overreacted, using the emergency to consolidate its power and suppress opposition rather than addressing the underlying issues.  The excesses committed during the Emergency far outweighed any perceived threat to national security, ultimately undermining the very democratic values it claimed to protect.  The experience highlighted the fragility of Indian democracy and the importance of safeguarding fundamental rights.`,
                    marks: '6',
                    type: 'long'
                }
            ,
                {
                    id: 'q63',
                    
                    number: '8(c)',
                    text: `Explain the reasons for the emergence of the Coalition Politics in the Indian Democratic System.`,
                    answer: `The emergence of coalition politics in India is a consequence of the country's diverse social and political landscape.  Firstly, the dominance of any single party declined after the Congress's decline in the late 1960s and 1970s.  Secondly, the rise of regional parties, reflecting the assertion of regional identities and aspirations, became a significant factor.  These parties, often rooted in specific linguistic, caste, or ethnic groups, gained considerable influence, making it difficult for any single national party to secure a majority on its own.  Thirdly, the adoption of the first-past-the-post electoral system, while simple, often leads to disproportionate representation and prevents smaller parties from winning seats even if they secure a significant vote share. This necessitates post-election alliances to form governments.  Finally, the increasing awareness and assertion of social and economic interests, often articulated through new political parties, further fragmented the political landscape, making coalition governments a necessity to achieve political stability.  The rise of Mandal politics and the assertion of various social movements further contributed to this trend.`,
                    marks: '6',
                    type: 'long'
                }
            ,
                {
                    id: 'q64',
                    
                    number: '8(d)',
                    text: `What do you mean by planned development ? Discuss the role of Planning Commission in the development of India. 2+4=6`,
                    answer: `Planned development refers to a deliberate and organized effort by the government to achieve predetermined economic and social goals.  It involves setting targets, allocating resources, and implementing policies to guide the nation's growth in a structured manner, unlike unplanned or market-driven development.

The Planning Commission, established in 1950, played a crucial role in India's development.  Its primary function was to formulate five-year plans outlining the country's developmental priorities. These plans aimed to address issues like poverty, unemployment, and inequality through investments in infrastructure (like dams and irrigation projects), industry (promoting both public and private sector growth), and agriculture (through land reforms and technological advancements).  For example, the focus on heavy industries in the early Five Year Plans aimed at building a strong industrial base.  The Commission also monitored the implementation of plans and allocated resources to various sectors.  While the Planning Commission has been replaced by NITI Aayog, its legacy in shaping India's developmental trajectory remains significant.  The emphasis on inclusive growth and poverty reduction, evident in many plan objectives, reflects the Commission's influence.  The Commission's approach, however, faced criticism regarding its centralized nature and bureaucratic hurdles in implementation.`,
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
          <h1>Political Science PYQ Solutions - 2023</h1>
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
            key='PART-A'
            className={activeSection === 'part-a' ? 'active' : ''}
            onClick={() => setActiveSection('part-a')}
          >
            PART-A
          </button>
          
          <button
            key='PART-B'
            className={activeSection === 'part-b' ? 'active' : ''}
            onClick={() => setActiveSection('part-b')}
          >
            PART-B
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

export default ExamSolutions2312politics;
