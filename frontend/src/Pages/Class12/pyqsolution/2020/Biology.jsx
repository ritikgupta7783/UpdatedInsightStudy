import React, { useState } from 'react';

const ExamSolutions2012Bio = () => {
  const [expandedQuestions, setExpandedQuestions] = useState({});
  const [activeSection, setActiveSection] = useState('part-i-(botany)');
  const [searchTerm, setSearchTerm] = useState('');

  const toggleQuestion = (questionId) => {
    setExpandedQuestions(prev => ({
      ...prev,
      [questionId]: !prev[questionId]
    }));
  };

  const toggleAllQuestions = (expand) => {
    const allQuestionIds = ['q1','q2','q3','q4','q5','q6','q7','q8','q9','q10','q11','q12','q13','q14','q15','q16','q17','q18','q19','q20','q21','q22'];
    const newState = {};
    allQuestionIds.forEach(id => {
      newState[id] = expand;
    });
    setExpandedQuestions(newState);
  };

  const questions = {
    
            'part-i-(botany)': [
                
                {
                    id: 'q1',
                    
                    number: '1',
                    text: `What do you mean by Mycorrhizae? Give an example of endomycorrhiza.`,
                    answer: `Mycorrhizae are symbiotic associations between fungi and the roots of higher plants.  An example of endomycorrhiza is vesicular-arbuscular mycorrhiza (VAM), where the fungal hyphae penetrate the cortical cells of the roots.`,
                    marks: '2',
                    type: 'short'
                }
            ,
                {
                    id: 'q2',
                    
                    number: '2',
                    text: `What is conidia?`,
                    answer: `Conidia are non-motile, asexual spores produced by fungi.  They are formed at the tip or side of specialized hyphae called conidiophores.`,
                    marks: '1',
                    type: 'short'
                }
            ,
                {
                    id: 'q3',
                    
                    number: '3',
                    text: `What is gene pool?`,
                    answer: `The gene pool is the sum total of all the genes and their different alleles present in a population at a given time.`,
                    marks: '1',
                    type: 'short'
                }
            ,
                {
                    id: 'q4',
                    
                    number: '4',
                    text: `Give two examples of adaptation of xerophytes.`,
                    answer: `Reduced leaves to minimize water loss through transpiration, and  succulent stems for water storage.`,
                    marks: '2',
                    type: 'short'
                }
            ,
                {
                    id: 'q5',
                    
                    number: '5',
                    text: `How plant tissue culture has helped in improvement of crops?`,
                    answer: `Plant tissue culture has helped in crop improvement by enabling rapid multiplication of superior genotypes, producing disease-free plants (through meristem culture), and developing somaclonal variants with desirable traits.  It also facilitates the production of haploids and the preservation of germplasm.`,
                    marks: '2',
                    type: 'short'
                }
            ,
                {
                    id: 'q6',
                    
                    number: '6',
                    text: `How is insulin produced through genetic engineering?`,
                    answer: `Human insulin is produced through genetic engineering by inserting the human insulin gene into a bacterial plasmid.  The modified plasmid is then introduced into *E. coli* bacteria, which then produce human insulin. This insulin is then purified and used for therapeutic purposes.`,
                    marks: '2',
                    type: 'short'
                }
            ,
                {
                    id: 'q7',
                    
                    number: '7',
                    text: `What is palindrome? Give an example of palindromic sequence.`,
                    answer: `A palindrome is a sequence that reads the same backward as forward.  For example, the DNA sequence "GAATTC" is a palindromic sequence because its reverse complement is also "GAATTC".`,
                    marks: '2',
                    type: 'short'
                }
            ,
                {
                    id: 'q8',
                    
                    number: '8',
                    text: `What is triple fusion? Write the significance of it.`,
                    answer: `Triple fusion is a process in which one male gamete fuses with two polar nuclei in the embryo sac of a flowering plant.  This fusion results in the formation of a triploid primary endosperm nucleus (PEN), which develops into the endosperm, the nutritive tissue for the developing embryo.  Its significance lies in providing nourishment to the developing embryo.`,
                    marks: '2',
                    type: 'short'
                }
            ,
                {
                    id: 'q9',
                    
                    number: '9',
                    text: `Write briefly on artificial vegetative reproduction in plants.`,
                    answer: `Artificial vegetative propagation involves human intervention to reproduce plants from vegetative parts like stem, root, or leaf cuttings.  This is done by methods such as grafting, layering, and tissue culture, enabling faster propagation and desirable trait preservation in plants.`,
                    marks: '2',
                    type: 'short'
                }
            ,
                {
                    id: 'q10',
                    
                    number: '10',
                    text: `What is Cellular totipotency? What is the importance of it in plantscience?`,
                    answer: `Cellular totipotency is the ability of a single cell to divide and differentiate into all the different cell types of an organism and regenerate the whole organism.  In plant science, it is important because it allows for the propagation of plants from a single cell through techniques like tissue culture, enabling the production of clones and the conservation of endangered species.`,
                    marks: '2',
                    type: 'short'
                }
            ,
                {
                    id: 'q11',
                    
                    number: '11',
                    text: `Explain briefly: (any two)
(i) Genetic therapy
(ii) Cloning
(iii) Endonuclease.`,
                    answer: `(i) Genetic therapy involves replacing a faulty gene with a healthy gene to cure a genetic disorder.  It aims to correct the defective gene responsible for the disease.  This can be done using viral vectors to deliver the functional gene into the patient's cells.

(ii) Cloning is the process of creating genetically identical copies of a biological entity.  This can involve creating copies of genes, cells, or even entire organisms.  Somatic cell nuclear transfer is a common cloning technique where the nucleus of a somatic cell is transferred into an enucleated egg cell, resulting in a genetically identical copy of the donor organism.

(iii) Endonucleases are enzymes that cleave the phosphodiester bond within a polynucleotide chain.  Restriction endonucleases are a specific type of endonuclease that recognizes and cuts DNA at specific nucleotide sequences, creating fragments used in genetic engineering.  They are crucial tools in recombinant DNA technology.`,
                    marks: '4',
                    type: 'short'
                }
            ,
                {
                    id: 'q12',
                    
                    number: '12',
                    text: `Write the scientific names with their utilities of the following plants: (any three)
(i) Cinchona
(ii) Tea
(iii) Papaya`,
                    answer: `(i) *Cinchona officinalis*:  The bark of *Cinchona* yields quinine, an alkaloid used to treat malaria.

(ii) *Camellia sinensis*:  The leaves of *Camellia sinensis* are used to make tea, a beverage consumed worldwide.  It contains caffeine, a stimulant.

(iii) *Carica papaya*:  Papaya (*Carica papaya*) fruit is a rich source of vitamin C and papain, a proteolytic enzyme used as a meat tenderizer and in some medicines.`,
                    marks: '6',
                    type: 'short'
                }
            ,
                {
                    id: 'q13',
                    
                    number: '13',
                    text: `What is single cell protein (SCP)? Name two algae that are used to produce SCP.`,
                    answer: `Single cell protein (SCP) is a protein source obtained from microorganisms like bacteria, fungi, algae, and yeasts.  Two algae used for SCP production are *Chlorella* and *Spirulina*.`,
                    marks: '2',
                    type: 'short'
                }
            
            ]
        ,
            'part-ii-(zoology)': [
                
                {
                    id: 'q14',
                    
                    number: '1',
                    text: `Fill in the blanks: (any two)
(a) The germinal epithelium of gonads is called _____.
(b) The animals that are created with genes introduced from other organisms are called _____.
(c) Gross Primary Productivity — Respiratory losses = _____
(d) _____ is a starting codon.`,
                    answer: `(a) germinal epithelium

(c) Net Primary Productivity

(d) AUG`,
                    marks: '2',
                    type: 'short'
                }
            ,
                {
                    id: 'q15',
                    
                    number: '2',
                    text: `Answer any two:
(a) What is genetic code?
(b) What is the function of mitochondria in sperm?
(c) What are the coacervates?
(d) In which year the Government of India Promulgated the Environment (Protection) Act?`,
                    answer: `(a) Genetic code is the set of rules by which information encoded within genetic material (DNA or RNA sequences) is translated into proteins by living cells.  It specifies the correspondence between the sequence of nucleotides in a polynucleotide and the sequence of amino acids in a polypeptide chain.

(b) Mitochondria in sperm provide the energy (ATP) required for motility and the acrosome reaction, which is essential for fertilization.

(d) The Environment (Protection) Act was promulgated by the Government of India in 1986.`,
                    marks: '2',
                    type: 'short'
                }
            ,
                {
                    id: 'q16',
                    
                    number: '3',
                    text: `Answer any four:
(a) What is sex-linked inheritance? Give one example.
(b) Write briefly about ‘Central Dogma’ of Molecular biology.
(c) What is genetic drift? Give one example.
(d) What is ecological niche? Give one example.
(e) Write four primary signs of Cancer.
(f) What are the characteristics of Acquired Immunity?`,
                    answer: `(a) Sex-linked inheritance refers to the inheritance of genes located on the sex chromosomes (X and Y in humans).  An example is color blindness, a recessive gene on the X chromosome.  Females need two copies of the recessive allele to be color blind, while males need only one.

(b) The Central Dogma of Molecular Biology describes the flow of genetic information within a biological system. It states that DNA replicates to produce more DNA, DNA is transcribed into RNA, and RNA is translated into proteins. This unidirectional flow governs gene expression and protein synthesis.

(c) Genetic drift is the change in the frequency of an allele within a population due to random chance, rather than natural selection.  A classic example is the bottleneck effect, where a population's size is drastically reduced, leading to a loss of genetic variation and a change in allele frequencies in the surviving population.

(d) An ecological niche is the role and position a species has in its environment; how it meets its needs for food and shelter, how it survives, and how it reproduces.  A niche includes all of its interactions with the biotic and abiotic factors of its environment. For example, the niche of a woodpecker includes its habitat (trees), its food (insects found in tree bark), and its role in controlling insect populations.

(e) Four primary signs of cancer include:  (i) abnormal, persistent growth or lump (tumor), (ii) changes in bowel or bladder habits, (iii) unexplained weight loss or fatigue, and (iv) persistent cough or hoarseness.

(f) Acquired immunity, also known as adaptive immunity, is characterized by its specificity (targeting particular pathogens), memory (allowing faster and stronger responses upon re-exposure), and diversity (ability to recognize a vast array of antigens).  It involves both humoral immunity (mediated by antibodies produced by B cells) and cell-mediated immunity (mediated by T cells).`,
                    marks: '8',
                    type: 'short'
                }
            ,
                {
                    id: 'q17',
                    
                    number: '4',
                    text: `Write the differences between: (any two)
(a) B and T-lymphocytes
(b) Food chain and food web
(c) Linkage and crossing over
(d) Blastula and Morula.`,
                    answer: `(a) B-lymphocytes mature in the bone marrow and produce antibodies, mediating humoral immunity.  T-lymphocytes mature in the thymus and directly attack infected cells or regulate immune responses, mediating cell-mediated immunity.

(b) A food chain is a linear sequence showing the flow of energy from one organism to another. A food web is a complex network of interconnected food chains, showing multiple feeding relationships within an ecosystem.  A food chain is simpler and less realistic than a food web which represents the more complex reality of trophic interactions.

(c) Linkage refers to the tendency of genes located close together on the same chromosome to be inherited together during meiosis. Crossing over is the exchange of genetic material between homologous chromosomes during meiosis, resulting in recombination of linked genes.  Linkage reduces the frequency of recombination while crossing over increases genetic variation.

(d) A morula is a solid ball of cells formed after repeated cleavage of a zygote. A blastula is a hollow sphere of cells formed from the morula, characterized by a fluid-filled cavity called the blastocoel.  The blastula represents a more advanced stage of embryonic development than the morula.`,
                    marks: '4',
                    type: 'short'
                }
            ,
                {
                    id: 'q18',
                    
                    number: '5',
                    text: `Draw a labelled diagram of T.S. of ovary.
Or
Draw a labelled diagram of replicating fork in DNA helix.`,
                    answer: `A labelled diagram of T.S. of ovary showing the germinal epithelium, tunica albuginea, cortex (with developing follicles in different stages – primordial, primary, secondary, Graafian follicle), medulla (with blood vessels and connective tissue), and hilum.  The Graafian follicle should be shown with its antrum, cumulus oophorus, secondary oocyte, zona pellucida, and corona radiata.  The different stages of follicle development should be clearly distinguishable.`,
                    marks: '5',
                    type: 'diagram'
                }
            ,
                {
                    id: 'q19',
                    
                    number: '6',
                    text: `What is drug? Write about Psychotrophic and Psychedelic drugs.
Or
What is Pisciculture? Write the various types of ponds.`,
                    answer: `A drug is any substance that alters the body's physiological or psychological state.  Psychotropic drugs affect the brain, altering mood, perception, and behaviour. Examples include stimulants like cocaine and amphetamines, which increase alertness and energy, and depressants like barbiturates and opioids, which cause relaxation and reduced anxiety. Psychedelic drugs, also known as hallucinogens, distort perceptions and evoke sensory experiences that seem real but are not.  Examples include LSD and cannabis.  These drugs can have serious adverse effects on physical and mental health.


Or


Pisciculture is the farming of fish.  It involves raising fish commercially in controlled environments like ponds, tanks, or cages.  Various types of ponds used in pisciculture include nursery ponds (for raising fry), rearing ponds (for growing fingerlings), and stocking ponds (for mature fish).  Other types include brood ponds (for breeding) and transportation ponds.  The choice of pond type depends on the species of fish being cultured and the stage of their life cycle.`,
                    marks: '3',
                    type: 'short'
                }
            ,
                {
                    id: 'q20',
                    
                    number: '7',
                    text: `What is Human Genome Project? Write about the goals of Human Genome Project.
Or
Write the scientific name of Muga Silkworm. Mention two host plants of Muga Silkworm.`,
                    answer: `The Human Genome Project (HGP) was an international research project aimed at determining the complete sequence of the human genome and identifying all the genes within it.  Its goals included:  mapping the entire human genome, identifying all human genes, determining the sequences of the 3 billion base pairs that make up human DNA, storing this information in databases, developing tools for data analysis, addressing the ethical, legal, and social issues (ELSI) that may arise from the project.
Or
The scientific name of the Muga silkworm is *Antheraea assamensis*. Two host plants of the Muga silkworm are *Som* (Machilus bombycina) and *Soalu* (Litsaea polyantha).`,
                    marks: '3',
                    type: 'short'
                }
            ,
                {
                    id: 'q21',
                    
                    number: '8',
                    text: `Describe the structure of Ecosystem.
Or
Describe the mechanism of transcription.`,
                    answer: `An ecosystem comprises two major components: biotic and abiotic.  Biotic components include all living organisms – producers (plants), consumers (herbivores, carnivores, omnivores, decomposers), and decomposers (bacteria and fungi). Abiotic components are non-living factors like temperature, water, sunlight, soil, and nutrients. These components interact through various processes like energy flow (through food chains and food webs), nutrient cycling (decomposition and nutrient uptake), and symbiotic relationships (mutualism, commensalism, parasitism).  The structure is hierarchical, ranging from individual organisms to populations, communities, and finally the ecosystem itself.  For example, a pond ecosystem includes aquatic plants (producers), fish (consumers), and bacteria (decomposers), all interacting within the abiotic environment of water, sunlight, and minerals.`,
                    marks: '5',
                    type: 'long'
                }
            ,
                {
                    id: 'q22',
                    
                    number: '9',
                    text: `Describe various Assisted Reproductive Technologies used to solve the Infertility problems.
Or
Describe the various chromosomal disorder genetic diseases.`,
                    answer: `Assisted Reproductive Technologies (ART) are techniques employed to overcome infertility.  In-vitro fertilisation (IVF) involves fertilisation of the ovum outside the body, in a culture medium, followed by embryo transfer into the uterus.  Zygote Intra-Fallopian Transfer (ZIFT) is similar to IVF, but the zygote is transferred into the fallopian tube.  Gamete Intra-Fallopian Transfer (GIFT) involves transferring both sperm and ovum into the fallopian tube, allowing fertilisation to occur inside the body.  Intrauterine insemination (IUI) involves introducing semen into the uterus.  Intracytoplasmic sperm injection (ICSI) is a specialised IVF technique where a single sperm is directly injected into the ovum.  These techniques address various causes of infertility, including problems with sperm production, ovulation, or fallopian tubes.`,
                    marks: '5',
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
          <h1>Biology PYQ Solutions - 2020</h1>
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
            key='Part-I (Botany)'
            className={activeSection === 'part-i-(botany)' ? 'active' : ''}
            onClick={() => setActiveSection('part-i-(botany)')}
          >
            Part-I (Botany)
          </button>
          
          <button
            key='Part-II (Zoology)'
            className={activeSection === 'part-ii-(zoology)' ? 'active' : ''}
            onClick={() => setActiveSection('part-ii-(zoology)')}
          >
            Part-II (Zoology)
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

export default ExamSolutions2012Bio;
