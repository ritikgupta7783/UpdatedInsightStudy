import React, { useState } from 'react';

const ExamSolutions2012pol = () => {
  const [expandedQuestions, setExpandedQuestions] = useState({});
  const [activeSection, setActiveSection] = useState('part-a-(contemporary-world-politics)');
  const [searchTerm, setSearchTerm] = useState('');

  const toggleQuestion = (questionId) => {
    setExpandedQuestions(prev => ({
      ...prev,
      [questionId]: !prev[questionId]
    }));
  };

  const toggleAllQuestions = (expand) => {
    const allQuestionIds = ['q1','q2','q3','q4','q5','q6','q7','q8','q9','q10','q11','q12','q13','q14','q15','q16','q17','q18','q19','q20','q21','q22','q23','q24','q25','q26','q27','q28','q29','q30','q31','q32','q33','q34','q35','q36','q37','q38'];
    const newState = {};
    allQuestionIds.forEach(id => {
      newState[id] = expand;
    });
    setExpandedQuestions(newState);
  };

  const questions = {
    
            'part-a-(contemporary-world-politics)': [
                
                {
                    id: 'q1',
                    
                    number: '1(a)',
                    text: `Write the full form of NATO.`,
                    answer: `North Atlantic Treaty Organisation.`,
                    marks: '1',
                    type: 'short'
                }
            ,
                {
                    id: 'q2',
                    
                    number: '1(b)',
                    text: `_______ initiated the reforms in Soviet Union in 1985. (Fill in the blank)`,
                    answer: `Mikhail Gorbachev`,
                    marks: '1',
                    type: 'short'
                }
            ,
                {
                    id: 'q3',
                    
                    number: '1(c)',
                    text: `In which year did Iraq invade Kuwait?`,
                    answer: `1990`,
                    marks: '1',
                    type: 'short'
                }
            ,
                {
                    id: 'q4',
                    
                    number: '1(d)',
                    text: `Which event does ‘9/11’ refer to in the context of Contemporary World Politics?`,
                    answer: `'9/11' refers to the terrorist attacks on the World Trade Center in New York and the Pentagon in Washington D.C. on September 11, 2001.`,
                    marks: '1',
                    type: 'short'
                }
            ,
                {
                    id: 'q5',
                    
                    number: '1(e)',
                    text: `What do you mean by ‘Operation Desert Storm’?`,
                    answer: `Operation Desert Storm was the codename for the Persian Gulf War, a military operation launched by a coalition force led by the United States against Iraq in 1991.  It aimed to liberate Kuwait, which had been invaded by Iraq.`,
                    marks: '1',
                    type: 'short'
                }
            ,
                {
                    id: 'q6',
                    
                    number: '1(f)',
                    text: `Where was the First SAARC Summit held?`,
                    answer: `Dhaka, Bangladesh.`,
                    marks: '1',
                    type: 'short'
                }
            ,
                {
                    id: 'q7',
                    
                    number: '2',
                    text: `Write two principles of New International Economic Order.`,
                    answer: `Two principles of the New International Economic Order (NIEO) were: (i)  a fairer and more equitable distribution of global resources and wealth, challenging the existing unequal power dynamics between developed and developing nations; and (ii)  greater control by developing countries over their own natural resources and economies, reducing dependence on developed nations and promoting self-reliance.`,
                    marks: '2',
                    type: 'short'
                }
            ,
                {
                    id: 'q8',
                    
                    number: '3',
                    text: `Why did big powers need to have alliances with smaller countries? Write two reasons.`,
                    answer: `Big powers sought alliances with smaller countries to expand their sphere of influence and gain strategic advantages.  Firstly, alliances provided access to vital resources and geographical locations, strengthening their military and economic power. Secondly, they offered a larger pool of manpower and military resources, enhancing their capacity for war and projecting power globally.`,
                    marks: '2',
                    type: 'short'
                }
            ,
                {
                    id: 'q9',
                    
                    number: '4',
                    text: `Write two causes of disintegration of the Soviet Union.`,
                    answer: `The economic stagnation caused by the inefficient centrally planned economy and the rise of nationalist sentiments among various ethnic groups within the Soviet Union were two major causes of its disintegration.`,
                    marks: '2',
                    type: 'short'
                }
            ,
                {
                    id: 'q10',
                    
                    number: '5',
                    text: `Write two constraints on American hegemony.`,
                    answer: `The rise of multipolarity, with the emergence of other powerful players like China and the European Union, challenges American dominance.  Secondly, the increasing assertion of regional powers and their resistance to American interventions also constrains its hegemony.`,
                    marks: '2',
                    type: 'short'
                }
            ,
                {
                    id: 'q11',
                    
                    number: '6',
                    text: `In which year was the World Bank created? Mention any one activity of the World Bank.`,
                    answer: `The World Bank was created in 1944.  One of its activities is providing financial and technical assistance to developing countries for various development projects, such as infrastructure development, poverty reduction, and education.`,
                    marks: '2',
                    type: 'short'
                }
            ,
                {
                    id: 'q12',
                    
                    number: '7',
                    text: `What is the difference between traditional and non-traditional security?`,
                    answer: `Traditional security focuses on military threats and state-centric issues like interstate wars,  armament races, and territorial disputes.  Non-traditional security, on the other hand, encompasses a wider range of threats that transcend national borders and involve non-state actors. These include issues like terrorism, climate change, pandemics, economic crises, and cyber warfare.  The key difference lies in the nature of the threats and the actors involved.`,
                    marks: '2',
                    type: 'short'
                }
            ,
                {
                    id: 'q13',
                    
                    number: '8',
                    text: `Discuss briefly the causes of conflict between India and Pakistan.`,
                    answer: `The conflict between India and Pakistan stems primarily from the partition of India in 1947.  The unresolved issues of  Kashmir,  demarcation of boundaries, and the refugee crisis following partition created deep-seated mistrust and hostility.  Religious differences, exacerbated by the partition's communal violence, further fueled the conflict.  The competing claims over Kashmir, particularly its accession to either India or Pakistan, remain a central point of contention, leading to multiple wars and ongoing tensions.  Furthermore, cross-border terrorism emanating from Pakistan and the nuclear arms race between the two nations have significantly escalated the conflict.`,
                    marks: '4',
                    type: 'long'
                }
            ,
                {
                    id: 'q14',
                    
                    number: '9',
                    text: `Discuss briefly the need for reforms in the United Nations.`,
                    answer: `The UN, established after World War II, faces the need for reforms due to its evolving global context.  Its structure, particularly the Security Council's veto power, reflects the post-war power dynamics and is now considered undemocratic and ineffective in addressing contemporary challenges.  The increasing number of member states necessitates reforms in its working procedures to ensure greater inclusivity and representation, especially of developing nations.  Further, the UN's effectiveness in peacekeeping operations and humanitarian interventions needs improvement, requiring structural and operational changes to enhance its responsiveness and accountability.  Finally, the UN's role in addressing global issues like climate change, terrorism, and economic inequality requires strengthening its capacity and coordination mechanisms.  These reforms are crucial to enhance the UN's relevance and effectiveness in the 21st century.`,
                    marks: '4',
                    type: 'long'
                }
            ,
                {
                    id: 'q15',
                    
                    number: '10',
                    text: `What is the relationship between human security and health? Discuss briefly.`,
                    answer: `Human security and health are intrinsically linked.  Health is a fundamental component of human security, as poor health undermines an individual's ability to participate fully in society and achieve their potential.  Illness, disability, and premature death directly threaten human security by impacting livelihoods, education, and overall well-being.  Conversely, ensuring access to quality healthcare and promoting healthy lifestyles are crucial for enhancing human security, enabling individuals to lead productive and fulfilling lives, free from preventable diseases and suffering.  A healthy population contributes to a more secure and stable society.`,
                    marks: '4',
                    type: 'long'
                }
            ,
                {
                    id: 'q16',
                    
                    number: '11',
                    text: `What is the relationship between the rights of indigenous people and the environment? Discuss briefly.`,
                    answer: `Indigenous people's lives are deeply intertwined with their environment.  Their traditional knowledge and practices are often intricately linked to the sustainable management of natural resources.  Their rights, therefore, are intrinsically connected to the protection and conservation of the environment.  For example, their traditional farming methods often promote biodiversity and soil health, while their spiritual beliefs often emphasize the sanctity of nature.  Violation of their rights, such as displacement from their ancestral lands, often leads to environmental degradation as sustainable practices are replaced by unsustainable ones.  Protecting indigenous rights is thus crucial for environmental conservation, as it safeguards traditional ecological knowledge and ensures the continued well-being of both people and the planet.`,
                    marks: '4',
                    type: 'long'
                }
            ,
                {
                    id: 'q17',
                    
                    number: '12',
                    text: `Write two arguments in favour of and two arguments against globalization.`,
                    answer: `Globalization has led to increased trade and investment flows, boosting economic growth in many countries.  This is evident in the rise of multinational corporations and the expansion of global value chains, as described in the NCERT textbook.  Furthermore, globalization fosters cultural exchange and diffusion, leading to greater understanding and tolerance between different societies.  However, globalization can exacerbate income inequality, as seen in the widening gap between rich and poor nations, a point highlighted in the NCERT's discussion of its impacts.  Also, it can lead to exploitation of labor in developing countries due to the pressure to compete in the global market, a concern frequently discussed in the context of globalization's downsides within the NCERT.`,
                    marks: '4',
                    type: 'long'
                }
            ,
                {
                    id: 'q18',
                    
                    number: '13',
                    text: `Discuss the consequences of the disintegration of the Soviet Union.
Or/
Discuss the latest trend in Indo-US relations.`,
                    answer: `The disintegration of the Soviet Union in 1991 had far-reaching consequences.  Firstly, it led to the emergence of fifteen independent states, redrawing the political map of Eastern Europe and Central Asia. This created new geopolitical realities and power vacuums, leading to regional conflicts and instability, as seen in the rise of ethnic tensions and wars in places like Chechnya. Secondly, the end of the bipolar world order, characterized by the Cold War rivalry between the US and USSR, resulted in a unipolar moment dominated by the United States. This shift impacted global power dynamics and international relations significantly.  Thirdly, the collapse of the centrally planned economy of the Soviet Union led to economic hardship and transition challenges in the newly independent states.  Many faced hyperinflation, unemployment, and a decline in living standards as they struggled to adapt to market economies.  Fourthly, the disintegration impacted the global ideological landscape, with the decline of communism and the rise of various forms of nationalism and democracy.  Finally, the release of previously classified information revealed the extent of the Soviet Union's internal problems and its impact on global affairs, prompting reassessments of historical events.  The consequences continue to shape the global political and economic landscape today.`,
                    marks: '6',
                    type: 'long'
                }
            ,
                {
                    id: 'q19',
                    
                    number: '14',
                    text: `Examine the political and diplomatic influence of the European Union.
Or/
Describe the aims and achievements of the Association of South-East Asian Nations (ASEAN).`,
                    answer: `The European Union (EU) wields significant political and diplomatic influence globally.  Politically, it promotes democracy, human rights, and the rule of law within its member states and through its external actions.  Its Common Foreign and Security Policy (CFSP) coordinates member states' foreign policies, allowing for a unified voice on international issues. Diplomatically, the EU is a major actor in international organizations like the United Nations and the World Trade Organization, shaping global agendas on issues like climate change, trade, and development.  Its economic strength gives it considerable leverage in international negotiations, enabling it to influence policy decisions in other countries. For example, the EU's trade agreements often include clauses promoting human rights and environmental protection, reflecting its political influence.  Furthermore, the EU's development aid and humanitarian assistance programs extend its diplomatic reach, fostering relationships with countries across the globe.  Its enlargement policy, expanding membership to include formerly communist states, demonstrates its political influence in shaping the geopolitical landscape of Europe.


Alternatively:

The Association of Southeast Asian Nations (ASEAN) aims to accelerate economic growth, social progress, and cultural development among its member states.  Its achievements include promoting regional peace and stability through the ASEAN Regional Forum (ARF), a mechanism for dialogue and cooperation on security issues.  Economically, ASEAN has fostered regional economic integration through the ASEAN Free Trade Area (AFTA), reducing tariffs and promoting free flow of goods and services.  This has led to increased trade and investment within the region.  ASEAN also works on social and cultural cooperation, promoting educational exchanges and cultural understanding among its diverse member states.  However, challenges remain, including uneven economic development among member states and disagreements on regional security issues.  Despite these challenges, ASEAN has been successful in creating a platform for regional cooperation and integration, contributing significantly to the economic and political stability of Southeast Asia.  Examples include the successful resolution of several territorial disputes through diplomatic channels and the establishment of various regional cooperation mechanisms in areas like transportation, tourism, and disaster management.`,
                    marks: '6',
                    type: 'long'
                }
            
            ]
        ,
            'part-b-(politics-in-india-since-independence)': [
                
                {
                    id: 'q20',
                    
                    number: '15(a)',
                    text: `India has a multi-party system. (Write true or false)`,
                    answer: `True`,
                    marks: '1',
                    type: 'short'
                }
            ,
                {
                    id: 'q21',
                    
                    number: '15(b)',
                    text: `Who was the Chairman of the drafting committee of the Constituent Assembly?`,
                    answer: `Dr. B.R. Ambedkar.`,
                    marks: '1',
                    type: 'short'
                }
            ,
                {
                    id: 'q22',
                    
                    number: '15(c)',
                    text: `Simla Agreement was signed between India and _______. (Fill in the blank)`,
                    answer: `Pakistan.`,
                    marks: '1',
                    type: 'short'
                }
            ,
                {
                    id: 'q23',
                    
                    number: '15(d)',
                    text: `Where was the first Non-Aligned Summit held?`,
                    answer: `Belgrade.`,
                    marks: '1',
                    type: 'short'
                }
            ,
                {
                    id: 'q24',
                    
                    number: '15(e)',
                    text: `Article _______ of the Indian Constitution gave special status to Jammu and Kashmir. (Fill in the blank)`,
                    answer: `Article 370`,
                    marks: '1',
                    type: 'short'
                }
            ,
                {
                    id: 'q25',
                    
                    number: '15(f)',
                    text: `Write the full form of “NEDA”.`,
                    answer: `North Eastern Development Agency`,
                    marks: '1',
                    type: 'short'
                }
            ,
                {
                    id: 'q26',
                    
                    number: '16',
                    text: `Mention any two ideologies of Bharatiya Jana Sangh.`,
                    answer: `Two ideologies of the Bharatiya Jana Sangh were:  1) Integral Humanism, emphasizing a holistic view of human development encompassing spiritual and material aspects, and 2)  a strong belief in Akhand Bharat (undivided India), advocating for the integration of all territories historically considered part of India.`,
                    marks: '2',
                    type: 'short'
                }
            ,
                {
                    id: 'q27',
                    
                    number: '17',
                    text: `When was the Election Commission in India formed? Who was the first Election Commissioner of India?`,
                    answer: `The Election Commission of India was formed on 25th January 1950.  Sukumar Sen was the first Election Commissioner of India.`,
                    marks: '2',
                    type: 'short'
                }
            ,
                {
                    id: 'q28',
                    
                    number: '18',
                    text: `Write two consequences of the Emergency of 1975.`,
                    answer: `The Emergency of 1975 led to the suspension of fundamental rights, particularly the right to freedom and the right to constitutional remedies.  Secondly, it resulted in widespread misuse of power and authoritarian rule, undermining democratic institutions and processes.`,
                    marks: '2',
                    type: 'short'
                }
            ,
                {
                    id: 'q29',
                    
                    number: '19',
                    text: `Write any two factors responsible for the emergence of regional political parties in India.`,
                    answer: `The emergence of regional political parties in India is primarily due to linguistic diversity and the existence of distinct regional aspirations.  Linguistic states created after independence led to the rise of parties catering to specific linguistic groups and their unique concerns.  Furthermore, regional disparities in development and socio-economic conditions fuelled the growth of parties focused on addressing regional issues and demands.`,
                    marks: '2',
                    type: 'short'
                }
            ,
                {
                    id: 'q30',
                    
                    number: '20',
                    text: `Write two recommendations of the Mandal Commission.`,
                    answer: `The Mandal Commission recommended 27% reservation for Other Backward Classes (OBCs) in government jobs and educational institutions.  It also advocated for the identification and categorization of OBCs to ensure equitable representation.`,
                    marks: '2',
                    type: 'short'
                }
            ,
                {
                    id: 'q31',
                    
                    number: '21',
                    text: `Mention two main features of the New Economic Policy in India.`,
                    answer: `Liberalization and privatization were two main features.  Liberalization involved reducing government control over the economy, while privatization involved increasing the role of the private sector.`,
                    marks: '2',
                    type: 'short'
                }
            ,
                {
                    id: 'q32',
                    
                    number: '22',
                    text: `Explain briefly the consequences of the Partition of India.`,
                    answer: `The Partition of India in 1947 resulted in widespread communal violence between Hindus and Muslims, leading to immense human suffering and displacement. Millions were forced to migrate across newly drawn borders, facing immense hardship and loss of life.  The newly formed nations of India and Pakistan inherited deeply divided societies and economies, leading to initial instability and conflict over resources, particularly Kashmir.  The partition also created refugee crises on both sides of the border, straining resources and infrastructure.  Furthermore, the division of assets and administrative structures created significant economic challenges for both countries.  The legacy of Partition continues to impact the relationship between India and Pakistan to this day.`,
                    marks: '4',
                    type: 'long'
                }
            ,
                {
                    id: 'q33',
                    
                    number: '23',
                    text: `Discuss briefly India’s Nuclear Policy.`,
                    answer: `India's nuclear policy is guided by the principles of No First Use (NFU), minimum deterrence, and peaceful purposes.  It emphasizes that India's nuclear arsenal is solely for deterrence and will not be used first in any conflict.  The policy advocates for a credible minimum deterrent, meaning maintaining a sufficient nuclear capability to dissuade any potential aggressor.  India's nuclear doctrine also stresses the importance of peaceful uses of nuclear technology, particularly in the fields of medicine, agriculture, and power generation.  This commitment to peaceful applications is demonstrated through India's active participation in international collaborations on nuclear energy.  The policy aims to ensure national security while promoting global nuclear disarmament and non-proliferation.`,
                    marks: '4',
                    type: 'long'
                }
            ,
                {
                    id: 'q34',
                    
                    number: '24',
                    text: `Discuss briefly the controversy relating to the Presidential Election of 1969.`,
                    answer: `The 1969 Presidential election witnessed a major controversy stemming from the nomination of Neelam Sanjiva Reddy by the Congress party.  Prime Minister Indira Gandhi, facing growing opposition within the Congress,  backed V.V. Giri, an independent candidate, against the official party nominee. This split within the ruling party highlighted the deepening ideological rift between Indira Gandhi and the Syndicate, a powerful group of old guard Congress leaders.  The election became a proxy battle for control of the Congress and the government, ultimately resulting in Indira Gandhi's victory and the consolidation of her power, leading to a significant realignment of Indian politics.  The event showcased the weakening of the Congress's internal unity and the rise of Indira Gandhi's faction.`,
                    marks: '4',
                    type: 'long'
                }
            ,
                {
                    id: 'q35',
                    
                    number: '25',
                    text: `Discuss briefly the Chipko Movement.`,
                    answer: `The Chipko movement, meaning 'to hug' in Hindi, was a non-violent environmental movement originating in the 1970s in the Himalayan region of Uttarakhand, India.  It was primarily a protest against the government's policy of allowing commercial logging in the forests.  Local villagers, mostly women, embraced the trees to prevent them from being felled, highlighting the crucial role of forests in their livelihoods and the environment.  The movement successfully raised awareness about deforestation and its consequences, promoting people's participation in environmental conservation and demonstrating the power of non-violent resistance.  It emphasized the interconnectedness of forests, local communities, and ecological sustainability, influencing subsequent environmental movements in India and globally.`,
                    marks: '4',
                    type: 'long'
                }
            ,
                {
                    id: 'q36',
                    
                    number: '26',
                    text: `Discuss briefly the main features of Coalition Governments in India.`,
                    answer: `Coalition governments in India are formed when no single party secures a majority in the Lok Sabha.  They involve multiple parties, often with diverse ideologies, coming together to form a government.  A key feature is the dependence on compromises and power-sharing arrangements among coalition partners.  This often leads to policy paralysis due to conflicting interests and the need for consensus-building.  The allocation of ministerial portfolios and the distribution of resources become crucial aspects of coalition politics, sometimes leading to instability if agreements are not maintained.  Examples include the National Front government (1989-90) and the United Front government (1996-98), which highlight the challenges of managing diverse political agendas within a coalition framework.  The success of a coalition government depends heavily on the leadership's ability to manage internal differences and maintain the coalition's unity.`,
                    marks: '4',
                    type: 'long'
                }
            ,
                {
                    id: 'q37',
                    
                    number: '27',
                    text: `Discuss the economic and political results of the Green Revolution.
Or/
State the main arguments in the debate that ensued between Industrialisation and Agricultural Development at the time of the Second Five Year Plan.`,
                    answer: `The Green Revolution, while increasing food grain production significantly, had mixed economic and political consequences.  Economically, it led to regional disparities, benefiting mainly the richer farmers who could afford HYV seeds, fertilizers, and irrigation. This increased agricultural output but also led to increased dependence on chemical inputs, impacting soil health and farmer indebtedness. Politically, it strengthened the position of the Green Revolution's beneficiaries, often leading to marginalization of small and marginal farmers.  The focus on wheat and rice also led to a neglect of other crops, impacting nutritional diversity.  The increased surplus also impacted global markets, leading to fluctuations in prices.

Alternatively:

The Second Five Year Plan witnessed a significant debate between prioritizing industrialization or agricultural development.  Advocates for industrialization, following the Mahalanobis model, argued that rapid industrial growth was crucial for overall economic development, creating a multiplier effect and generating employment. They believed that agricultural surplus would be generated through technological improvements and that industrial growth would eventually benefit agriculture.  Conversely, those advocating for agricultural development emphasized the need to address the widespread poverty and food insecurity in rural areas. They argued that agricultural development would increase rural incomes, boost demand for industrial goods, and provide a stable base for industrial growth. This debate highlighted the fundamental question of which sector should be the engine of economic growth in India.  The eventual plan incorporated elements of both, though industrialization received greater emphasis.`,
                    marks: '6',
                    type: 'long'
                }
            ,
                {
                    id: 'q38',
                    
                    number: '28',
                    text: `Analyse the lessons India got from the Emergency.
Or/
Describe the Politics of the North-East and the demands for autonomy in the region.`,
                    answer: `The Emergency (1975-77) served as a stark reminder of the fragility of democratic institutions.  It exposed the dangers of concentrating power in the hands of the executive, leading to the erosion of fundamental rights and the suppression of dissent. The suspension of habeas corpus allowed for arbitrary arrests and detentions, highlighting the importance of judicial independence.  The misuse of state machinery for political purposes, including censorship and intimidation, underscored the need for a free press and an independent judiciary.  The Emergency also exposed the vulnerability of weaker sections of society to state oppression.  The experience led to a greater awareness of the importance of civil liberties and the need for robust mechanisms to protect them.  Post-Emergency, there was a renewed commitment to democratic values and a strengthening of institutions to prevent a recurrence of such authoritarian measures.  The 44th Amendment to the Constitution, limiting the power of the executive during emergencies, is a direct outcome of the lessons learned.


OR


The North-East region is characterized by diverse ethnicities, languages, and cultures, leading to complex political dynamics.  The region's history of interactions with the Indian state has been marked by demands for autonomy and greater self-governance.  These demands stem from perceived marginalization, economic disparities, and concerns about the erosion of indigenous cultures and identities.  Different groups have pursued various strategies, including armed struggle, political mobilization, and negotiations with the central government.  The demand for autonomy often reflects a desire for greater control over local resources and governance structures.  The Naga movement, for instance, has long sought a separate state or greater autonomy within the Indian Union.  Similarly, the Mizo National Front's struggle for independence eventually led to the formation of Mizoram as a state.  The granting of statehood to several regions, along with the implementation of the Sixth Schedule in some areas, reflects attempts to address these demands for autonomy, though the issue remains complex and multifaceted, with ongoing negotiations and challenges to maintaining peace and stability in the region.`,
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
      <div className="cont">
        <header>
          <h1>Political Science PYQ Solutions - 2020</h1>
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
            key='PART-A (Contemporary World Politics)'
            className={activeSection === 'part-a-(contemporary-world-politics)' ? 'active' : ''}
            onClick={() => setActiveSection('part-a-(contemporary-world-politics)')}
          >
            PART-A (Contemporary World Politics)
          </button>
          
          <button
            key='PART-B (Politics in India since Independence)'
            className={activeSection === 'part-b-(politics-in-india-since-independence)' ? 'active' : ''}
            onClick={() => setActiveSection('part-b-(politics-in-india-since-independence)')}
          >
            PART-B (Politics in India since Independence)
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

export default ExamSolutions2012pol;
