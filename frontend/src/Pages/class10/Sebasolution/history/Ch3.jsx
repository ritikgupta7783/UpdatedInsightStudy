import React from 'react';

const AntiBritishRevoltsInAssam = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-blue-50 py-8 px-4 sm:px-6">
      {/* Header */}
      <div className="max-w-4xl mx-auto text-center mb-10">
        <h1 className="text-4xl font-bold mb-3 bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
          Anti-British Revolts in Assam
        </h1>
        <p className="text-lg text-purple-700 font-medium">Chapter 3 - Complete Questions & Answers</p>
        <div className="w-24 h-1 bg-gradient-to-r from-purple-400 to-blue-400 mx-auto mt-4 rounded-full"></div>
      </div>

      {/* Main Content */}
      <div className="max-w-4xl mx-auto space-y-12">
        {/* Very Short Answer Questions */}
        <section>
          <SectionHeader title="Very Short Answer Questions" count={21} />
          <div className="grid md:grid-cols-2 gap-5">
            <ModernCard 
              index={1}
              question="After the establishment of the British rule in Assam how did the system of revenue collection change?"
              answer="Changed from payment in kind to cash payments, with significantly increased rates and strict enforcement."
            />
            <ModernCard 
              index={2}
              question="In which year did Moffat Mills come to Assam?"
              answer="1853"
            />
            <ModernCard 
              index={3}
              question="Who were the Keyas?"
              answer="Marwari moneylenders who exploited peasants through high-interest loans."
            />
            <ModernCard 
              index={4}
              question="Who led the revolt of 1857 in Assam?"
              answer="Maniram Dewan (Maniram Barbhandar Barua)"
            />
            <ModernCard 
              index={5}
              question="Which Ahom Prince did the rebels of Assam want to re-install on the throne in the revolt of 1857?"
              answer="Kandarpeswar Singha, grandson of former Ahom King Purandar Singha"
            />
            <ModernCard 
              index={6}
              question="Who was the Bengali Muktiyar who helped Maniram Dewan?"
              answer="Madhu Mallik"
            />
            <ModernCard 
              index={7}
              question="Who was hanged along with Maniram Dewan?"
              answer="Piyoli Barua"
            />
            <ModernCard 
              index={8}
              question="Who tried the case of Maniram Dewan?"
              answer="Captain Holroyd"
            />
            <ModernCard 
              index={9}
              question="Mention two causes of the failure of the revolt of 1857 in Assam."
              answer={[
                "Limited geographical spread (mostly Jorhat/Sibsagar)",
                "Poor timing and coordination"
              ]}
            />
            <ModernCard 
              index={10}
              question="In which years were the Stamp tax and Income tax implemented?"
              answer="Stamp tax: 1858, Income tax: 1860"
            />
            <ModernCard 
              index={11}
              question="Write two causes of the pitiable condition of the peasants of Assam during the British rule."
              answer={[
                "Excessive land revenue demands",
                "No relief during famines/natural disasters"
              ]}
            />
            <ModernCard 
              index={12}
              question="Who was Lieutenant Singer?"
              answer="British officer killed by peasants during the Phulaguri Dhawa in 1861"
            />
            <ModernCard 
              index={13}
              question="When did the Phulaguri Dhawa take place?"
              answer="October 1861 (main incident on 18th October 1861)"
            />
            <ModernCard 
              index={14}
              question="When did the peasant revolt of Rangia take place?"
              answer="December 1893 - January 1894"
            />
            <ModernCard 
              index={15}
              question="Where is Lachima located?"
              answer="North Kamrup (now in Bajali district)"
            />
            <ModernCard 
              index={16}
              question="When did the peasant revolt of Lachima take place?"
              answer="January 1894"
            />
            <ModernCard 
              index={17}
              question="When did the peasant revolt of Patharughat take place?"
              answer="January 1894 (main incident on 27th January)"
            />
            <ModernCard 
              index={18}
              question="Who led the Jaintia revolt in 1861?"
              answer="Ukiang Nongbah"
            />
            <ModernCard 
              index={19}
              question="Who led the revolt of the ethnic tribes of North Cachar in 1881?"
              answer="Sambhudhan Kachari"
            />
            <ModernCard 
              index={20}
              question="Who punished Tikendrajit with the death sentence?"
              answer="British authorities after the Manipur revolt of 1891"
            />
            <ModernCard 
              index={21}
              question="In which year was J.W Quinton murdered?"
              answer="1891 (during the Manipur revolt)"
            />
          </div>
        </section>

        {/* Long Answer Questions */}
        <section>
          <SectionHeader title="Long Answer Questions" count={9} />
          <div className="space-y-6">
            <AccordionCard 
              number={1}
              question="Discuss in brief the causes of the revolt of 1857-58."
              points={[
                "Economic exploitation through new revenue systems and taxes",
                "Displacement of Ahom aristocracy from administrative positions",
                "Resentment against British interference in local customs",
                "Inspiration from the pan-Indian revolt of 1857",
                "Attempt to restore Ahom monarchy under Kandarpeswar Singha"
              ]}
            />
            <AccordionCard 
              number={2}
              question="Discuss the role of Maniram Dewan in the revolt of 1857-58 in Assam."
              points={[
                "Former Ahom official turned British employee then tea planter",
                "Main organizer of the conspiracy against British rule",
                "Collaborated with Bengali Muktiyar Madhu Mallik",
                "Planned to use Assam Light Infantry sepoys for revolt",
                "Wanted to restore Ahom prince Kandarpeswar Singha",
                "Arrested and hanged on 26 February 1858"
              ]}
            />
            <AccordionCard 
              number={3}
              question="Discuss the reasons why the revolt of 1857-58 failed in Assam."
              points={[
                "Limited geographical spread (mostly Jorhat/Sibsagar)",
                "Poor timing and coordination among rebels",
                "Maniram Dewan was in Calcutta during crucial period",
                "Lack of arms and ammunition",
                "No support from Assamese middle class",
                "Conspiracy discovered early through intercepted letters",
                "Limited sepoy participation compared to North India"
              ]}
            />
            <AccordionCard 
              number={4}
              question="Discuss the importance of the revolt of 1857 in Assam."
              points={[
                "First time Assam participated in pan-Indian resistance",
                "Inspired later peasant revolts in 1860s-1890s",
                "United Hindu and Muslim communities against British",
                "Maniram Dewan became martyr for freedom struggle",
                "Exposed British exploitative policies in Assam",
                "Showed possibility of organized resistance"
              ]}
            />
            <AccordionCard 
              number={5}
              question="Write a note on the Phulaguri Dhawa."
              points={[
                "October 1861 - first major peasant uprising in Assam",
                "Against ban on poppy cultivation and new taxes",
                "Led by Tiwa (Lalung) community in Nowgaon",
                "Lieutenant Singer killed by peasants",
                "3 peasants executed, many sent to Andamans",
                "Significance: First mass protest, inspired later revolts"
              ]}
            />
            <AccordionCard 
              number={6}
              question="Discuss the peasant revolt of North Kamrup in 1894."
              points={[
                "Against 100% revenue increase by William Ward",
                "Main centers: Rangia, Lachima, Sarthebari",
                "Raij Mel assemblies organized resistance",
                "Targeted Marwari moneylenders and revenue collectors",
                "Violent clashes with police, several killed",
                "Leaders like Gosain Doley punished severely"
              ]}
            />
            <AccordionCard 
              number={7}
              question="Give an account of the peasant revolt of Patharughat in 1894."
              points={[
                "January 1894 in Darrang district",
                "2000 armed peasants protested revenue collection",
                "Deputy Commissioner J.D Anderson ordered firing",
                "140 peasants killed (unofficial), 15 (official)",
                "37 arrested, Aklu Sheikh and others punished",
                "Brutal suppression but inspired future resistance"
              ]}
            />
            <AccordionCard 
              number={8}
              question="Write a note on the Jaintia revolt against the British in 1850."
              points={[
                "Against British annexation of Jaintia Hills (1835)",
                "Main leader: Ukiang Nongbah",
                "Protest against house taxes and interference",
                "Attacked British camp in Jowai (1862)",
                "Ukiang Nongbah captured and hanged publicly",
                "Revolt continued till 1863 before suppression"
              ]}
            />
          </div>
        </section>

        {/* Short Notes */}
        <section>
          <SectionHeader title="Short Notes" count={7} />
          <div className="grid md:grid-cols-2 gap-5">
            <NoteCard 
              title="1. Maniram Dewan"
              points={[
                "Original name: Maniram Barbhandar Barua",
                "Former Ahom official turned British employee",
                "First Assamese tea planter (1844)",
                "Leader of 1857 revolt in Assam",
                "Wanted to restore Ahom monarchy",
                "Hanged on 26 February 1858"
              ]}
              colorIndex={0}
            />
            <NoteCard 
              title="2. Phulaguri Dhawa"
              points={[
                "October 1861 peasant uprising",
                "Against poppy cultivation ban",
                "Tiwa community's resistance",
                "Lieutenant Singer killed",
                "First mass protest against British",
                "Precursor to later revolts"
              ]}
              colorIndex={1}
            />
            <NoteCard 
              title="3. Tikendrajit's Revolt (Manipur 1891)"
              points={[
                "Manipuri commander (Senapati)",
                "Against British interference in royal succession",
                "Killed Chief Commissioner Quinton",
                "Captured and hanged by British",
                "Manipur fined Rs. 2.5 lakh",
                "Became folk hero in Northeast"
              ]}
              colorIndex={2}
            />
            <NoteCard 
              title="4. British Revenue System"
              points={[
                "Shifted from kind to cash payments",
                "Introduced new taxes: Stamp, Income, License",
                "Revenue increased 100% (1854-70)",
                "Favored moneylenders (Keyas)",
                "No relief during famines",
                "Major cause of peasant unrest"
              ]}
              colorIndex={0}
            />
            <NoteCard 
              title="5. Lachima Revolt"
              points={[
                "January 1894 in North Kamrup",
                "Part of Assam Riots against revenue hike",
                "6000 peasants in Raij Mel",
                "Moujadar Dasuram Choudhury killed",
                "Leaders like Pushparam Kalita imprisoned",
                "Showed organized peasant resistance"
              ]}
              colorIndex={1}
            />
            <NoteCard 
              title="6. Patharughat Massacre"
              points={[
                "27 January 1894",
                "2000 peasants with sticks/stones",
                "British opened fire - 140+ killed",
                "Peasants refused to pay revenue",
                "One of bloodiest peasant repressions",
                "Now observed as Krishak Swahid Diwas"
              ]}
              colorIndex={2}
            />
            <NoteCard 
              title="7. Importance of Peasant Revolts"
              points={[
                "First organized resistance to British rule",
                "United different communities",
                "Inspired later freedom movement",
                "Established tradition of Raij Mel protests",
                "Exposed British economic exploitation",
                "Created local heroes and martyrs"
              ]}
              colorIndex={0}
            />
          </div>
        </section>
      </div>
    </div>
  );
};

// Reusable Components
const SectionHeader = ({ title, count }) => (
  <div className="flex items-center mb-6">
    <h2 className="text-2xl font-bold text-purple-800 mr-4">{title}</h2>
    <span className="bg-blue-100 text-blue-800 text-sm font-medium px-3 py-1 rounded-full">
      {count} Questions
    </span>
    <div className="flex-1 border-t border-blue-200 ml-4"></div>
  </div>
);

const ModernCard = ({ index, question, answer }) => (
  <div className="bg-white rounded-xl shadow-md overflow-hidden transition-all hover:shadow-lg">
    <div className="p-5">
      <div className="flex items-start">
        <div className="flex-shrink-0 h-8 w-8 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center mr-3">
          <span className="font-medium text-sm">{index}</span>
        </div>
        <h3 className="font-medium text-gray-800">{question}</h3>
      </div>
      <div className="mt-3 pl-11">
        <div className="prose prose-sm text-gray-600">
          {typeof answer === 'string' ? (
            <p>{answer}</p>
          ) : (
            <ul className="list-disc pl-5 space-y-1">
              {answer.map((point, i) => (
                <li key={i}>{point}</li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  </div>
);

const AccordionCard = ({ number, question, points }) => {
  const [isOpen, setIsOpen] = React.useState(false);
  
  return (
    <div className="bg-white rounded-xl shadow-md overflow-hidden">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full p-5 text-left flex justify-between items-center hover:bg-gray-50 transition-colors"
      >
        <div className="flex items-start">
          <div className="flex-shrink-0 h-8 w-8 rounded-full bg-purple-100 text-purple-600 flex items-center justify-center mr-3">
            <span className="font-medium text-sm">{number}</span>
          </div>
          <h3 className="font-medium text-gray-800">{question}</h3>
        </div>
        <svg
          className={`h-5 w-5 text-purple-500 transform transition-transform ${isOpen ? 'rotate-180' : ''}`}
          viewBox="0 0 20 20"
          fill="currentColor"
        >
          <path
            fillRule="evenodd"
            d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z"
            clipRule="evenodd"
          />
        </svg>
      </button>
      {isOpen && (
        <div className="px-5 pb-5 pt-2">
          <div className="pl-11">
            <ul className="list-disc pl-5 space-y-2 text-gray-600">
              {points.map((point, i) => (
                <li key={i}>{point}</li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </div>
  );
};

const NoteCard = ({ title, points, colorIndex }) => {
  const colors = [
    'bg-purple-100 text-purple-800 border-purple-200',
    'bg-blue-100 text-blue-800 border-blue-200',
    'bg-indigo-100 text-indigo-800 border-indigo-200'
  ];
  
  return (
    <div className={`border rounded-xl overflow-hidden ${colors[colorIndex % 3]}`}>
      <div className="p-5">
        <h3 className="font-bold text-lg mb-3">{title}</h3>
        <ul className="list-disc pl-5 space-y-2">
          {points.map((point, i) => (
            <li key={i}>{point}</li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default AntiBritishRevoltsInAssam;