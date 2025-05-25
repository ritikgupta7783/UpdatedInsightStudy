import React, { useState } from 'react';

const ExamSolutions2412bio = () => {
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
    const allQuestionIds = ['q1', 'q2', 'q3', 'q4', 'q5', 'q6', 'q7', 'q8', 'q9', 'q10', 'q11', 'q12', 'q13', 'q14', 'q15', 'q16', 'q17', 'q18', 'q19', 'q20', 'q21', 'q22', 'q23', 'q24', 'q25', 'q26', 'q27', 'q28'];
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
        question: `1. What do you mean by By ?`,
        answer: `Unfortunately, the question "What do you mean by By ?" appears to be a typographical error in the exam paper.  Without further context or clarification, it is impossible to provide a meaningful answer.`,
        marks: '1',
        options: []
      }
      ,
      {
        id: 'q2',
        question: `2. What is conidia?`,
        answer: `Conidia are non-motile, asexual spores formed by fungi. They are produced externally on specialized hyphae called conidiophores. Conidia are diverse in shape, size, and color and are important for fungal dispersal and reproduction.`,
        marks: '1',
        options: []
      }
      ,
      {
        id: 'q3',
        question: `3. Give an example of endomycorrhiza.`,
        answer: `An example of endomycorrhiza is *Glomus*.  *Glomus* species form arbuscular mycorrhizae, a type of endomycorrhiza where the fungus penetrates the cortical cells of the plant root.`,
        marks: '1',
        options: []
      }
      ,
      {
        id: 'q4',
        question: `4. What is gene pool?`,
        answer: `A gene pool is the total collection of all the genes and their different alleles present within a population of organisms at a given time.`,
        marks: '1',
        options: []
      }
      ,
      {
        id: 'q5',
        question: `5. Write two adaptation of xerophytes.`,
        answer: `Two adaptations of xerophytes are:
1. **Reduced leaf surface area:** This minimizes water loss through transpiration.  Examples include needle-like leaves or spines.
2. **Thick, fleshy leaves or stems:** These store water for use during dry periods (succulence).`,
        marks: '2',
        options: []
      }
      ,
      {
        id: 'q6',
        question: `6. How plant tissue culture has helped in improvement of crops?`,
        answer: `Plant tissue culture has helped in crop improvement by enabling:
1. **Disease-free plant production:**  Virus-free plants can be generated from infected plants through meristem culture.
2. **Rapid clonal propagation:**  Large numbers of genetically identical plants can be produced quickly from a single superior plant.`,
        marks: '2',
        options: []
      }
      ,
      {
        id: 'q7',
        question: `7. How is insulin produced through genetic engineering?`,
        answer: `Insulin is produced through genetic engineering by inserting the human insulin gene into a host organism, like *E. coli* or yeast. The host organism then transcribes and translates the gene, producing human insulin that can be purified and used for treatment.`,
        marks: '2',
        options: []
      }
      ,
      {
        id: 'q8',
        question: `8. What is palindrome? Give an example of palindromic sequence.`,
        answer: `A palindrome is a sequence of DNA that reads the same forwards and backwards on opposite strands. An example is 5'-GAATTC-3' on one strand and 3'-CTTAAG-5' on the complementary strand.`,
        marks: '2',
        options: []
      }
      ,
      {
        id: 'q9',
        question: `9. What is triple fusion? Write the significance of it.`,
        answer: `Triple fusion is the fusion of one sperm nucleus with two polar nuclei in the embryo sac of angiosperms, forming the triploid (3n) primary endosperm nucleus.  Its significance is the formation of the endosperm, which provides nourishment to the developing embryo.`,
        marks: '2',
        options: []
      }
      ,
      {
        id: 'q10',
        question: `10. Write briefly on artificial vegetative reproduction in plants.`,
        answer: `Artificial vegetative reproduction involves human intervention to propagate plants asexually. Common methods include cutting, grafting, and layering. These methods allow for the rapid production of clones of desirable plants.`,
        marks: '2',
        options: []
      }
      ,
      {
        id: 'q11',
        question: `11. What is Cellular totipotency? What is the importance of it in plant science?`,
        answer: `Cellular totipotency is the ability of a single plant cell to divide and differentiate into a whole plant. It's important in plant science for micropropagation, genetic engineering, and creating disease-free plants.`,
        marks: '2',
        options: []
      }
      ,
      {
        id: 'q12',
        question: `12. Explain briefly: (any two)
(i) Genetic therapy
(ii) SCP
(iii) Endonuclease`,
        answer: `(i) **Genetic therapy** involves introducing genetic material into a patient's cells to treat a disease. This can be done by replacing a faulty gene, inactivating a malfunctioning gene, or introducing a new gene to help fight disease.
(ii) **Single Cell Protein (SCP)** refers to protein derived from microbial cells (like algae, bacteria, or fungi) grown in large-scale cultures. It can be used as a protein supplement for humans or animals.
(iii) **Endonucleases** are enzymes that cleave the phosphodiester bond within a polynucleotide chain.  Restriction endonucleases are a specific type that cut DNA at specific sequences, crucial for genetic engineering.`,
        marks: '2+2',
        options: []
      }
      ,
      {
        id: 'q13',
        question: `13. Write the scientific names with their utilities of the following plants: (any three)
(i) Cinchona
(ii) Tea
(iii) What is single cell protein (SCP)? Name two algae that are used to produce SCP.`,
        answer: `(i) **Cinchona (*Cinchona officinalis*):** Source of quinine, an antimalarial drug.
(ii) **Tea (*Camellia sinensis*):**  Used to make tea, a popular beverage.
(iii) **Single Cell Protein (SCP):**  Protein derived from microbial cells. Two algae used for SCP production are *Spirulina* and *Chlorella*.`,
        marks: '(2+½)x3=7½',
        options: []
      }
      ,
      {
        id: 'q14',
        question: `14. What are the advantages of cross-pollination?`,
        answer: `Advantages of cross-pollination include:
1. **Increased genetic diversity:** Leads to offspring with new combinations of traits, potentially increasing adaptability.
2. **Hybrid vigor (heterosis):** Cross-pollinated offspring often show increased vigor and yield compared to self-pollinated offspring.
3. **Elimination of harmful recessive alleles:**  Masking of deleterious recessive alleles by dominant alleles from another plant.`,
        marks: '3',
        options: []
      }
      ,
      {
        id: 'q15',
        question: `15. What is parthenocarpic fruit? How can the formation of such fruits be induced?`,
        answer: `A parthenocarpic fruit is a fruit that develops without fertilization.  This results in seedless fruits. Formation can be induced by applying plant hormones like auxins and gibberellins.`,
        marks: '2',
        options: []
      }
      ,
      {
        id: 'q16',
        question: `16. Describe the facts on which Darwin’s theory is based.`,
        answer: `Darwin's theory of evolution by natural selection is based on:
1. **Variation:** Individuals within a population show variation in traits.
2. **Inheritance:**  Offspring inherit traits from their parents.
3. **Overproduction:**  Organisms produce more offspring than can survive.
4. **Differential survival and reproduction:** Individuals with advantageous traits are more likely to survive and reproduce, passing those traits to their offspring.`,
        marks: '4',
        options: []
      }
      ,
      {
        id: 'q17',
        question: `17. What is Organic evolution? Write briefly about any one evidence of Organic evolution.`,
        answer: `Organic evolution is the process of change in the inherited characteristics of biological populations over successive generations. One evidence is **fossil records**, which show the progression of life forms over millions of years, documenting extinct species and transitional forms.`,
        marks: '1+3=4',
        options: []
      }
      ,
      {
        id: 'q18',
        question: `18. Define biotechnology. Write the applications of biotechnology in medical science.`,
        answer: `Biotechnology is the application of biological organisms, systems, or processes to manufacturing and service industries. Applications in medical science include:
1. **Drug development:**  Production of pharmaceuticals like insulin and vaccines.
2. **Gene therapy:**  Treating genetic disorders by modifying a patient's genes.
3. **Diagnostics:**  Developing diagnostic tools for diseases.
4. **Tissue engineering:**  Growing tissues and organs for transplantation.`,
        marks: '1+4=5',
        options: []
      }
      ,
      {
        id: 'q19',
        question: `19. What is plasmid? Write briefly on the main aims of biotechnology.`,
        answer: `A plasmid is a small, circular, double-stranded DNA molecule that can replicate independently of the chromosomal DNA. Main aims of biotechnology include:
1. **Improving human health:** Developing new treatments and diagnostic tools.
2. **Enhancing food production:** Creating crops with improved yields and resistance to pests and diseases.
3. **Developing sustainable solutions:**  Producing biofuels and bioremediation strategies.`,
        marks: '1+3=4',
        options: []
      }

    ]
    ,
    'part-ii-(zoology)': [

      {
        id: 'q20',
        question: `1. Fill in the blanks: (any two)
(a) The germinal epithelium of gonads is called ———.
(b) The animals that are created with genes introduced from other organisms are called ———.
(c) Gross Primary Productivity — Respiratory losses = ———.
(d) ——— is a starting codon.`,
        answer: `(a) The germinal epithelium of gonads is called **germinal epithelium** (or germinal layer).
(b) The animals that are created with genes introduced from other organisms are called **transgenic animals** (or genetically modified animals).
(c) Gross Primary Productivity — Respiratory losses = **Net Primary Productivity**.
(d) **AUG** is a starting codon (coding for methionine).`,
        marks: '1x2=2',
        options: []
      }
      ,
      {
        id: 'q21',
        question: `2. Answer any two:
(a) What is genetic code?
(b) What is the function of mitochondria in sperm?
(c) What are the coacervates?
(d) In which year the Government of India Promulgated the Environment (Protection) Act?`,
        answer: `(a) The genetic code is the set of rules by which information encoded within genetic material (DNA or RNA sequences) is translated into proteins by living cells.
(b) The mitochondria in sperm provide energy (ATP) for sperm motility, enabling them to swim towards the egg.
(c) Coacervates are spherical aggregates of lipid molecules held together by electrostatic forces. They are considered to be a possible precursor to the first cells.
(d) The Government of India promulgated the Environment (Protection) Act in **1986**.`,
        marks: '1x2=2',
        options: []
      }
      ,
      {
        id: 'q22',
        question: `3. Answer any four:
(a) What is sex-linked inheritance? Give one example.
(b) Write briefly about ‘Central Dogma’ of Molecular biology.
(c) What is genetic drift? Give one example.
(d) What is ecological niche? Give one example.
(e) Write four primary signs of Cancer.
(f) What are the characteristics of Acquired Immunity?`,
        answer: `(a) Sex-linked inheritance is the inheritance of traits linked to genes located on the sex chromosomes (X or Y).  An example is color blindness, which is linked to the X chromosome.
(b) The Central Dogma of Molecular Biology describes the flow of genetic information: DNA replicates itself, DNA is transcribed into RNA, and RNA is translated into protein.
(c) Genetic drift is the random fluctuation of allele frequencies within a population, particularly pronounced in small populations. An example is the bottleneck effect, where a population is drastically reduced in size, leading to a loss of genetic diversity.
(d) An ecological niche is the role and position a species has in its environment; how it meets its needs for food and shelter, how it survives, and how it reproduces. An example is a woodpecker's niche, which includes its diet of insects found in tree bark and its role in controlling insect populations.
(e) Four primary signs of cancer (CAUTION): Change in bowel or bladder habits, A sore that doesn't heal, Unusual bleeding or discharge, Thickening or lump in breast or elsewhere, Indigestion or difficulty swallowing, Obvious change in a wart or mole, Nagging cough or hoarseness.
(f) Characteristics of acquired immunity include specificity (targets specific pathogens), memory (faster and stronger response upon re-exposure), diversity (can recognize a vast array of pathogens), and self/non-self recognition (distinguishes between the body's own cells and foreign invaders).`,
        marks: '2x4=8',
        options: []
      }
      ,
      {
        id: 'q23',
        question: `4. Write the differences between: (any two)
(a) B- and T-lymphocytes
(b) Food chain and food web
(c) Linkage and crossing over
(d) Blastula and Morula`,
        answer: `(a) **B-lymphocytes** mature in the bone marrow and produce antibodies. **T-lymphocytes** mature in the thymus and are involved in cell-mediated immunity.
(b) A **food chain** is a linear sequence showing the transfer of energy from one organism to another. A **food web** is a complex network of interconnected food chains.
(c) **Linkage** refers to genes located close together on the same chromosome tending to be inherited together. **Crossing over** is the exchange of genetic material between homologous chromosomes during meiosis, which can break linkage.
(d) A **morula** is a solid ball of cells formed after fertilization. A **blastula** is a hollow ball of cells with a fluid-filled cavity called the blastocoel.`,
        marks: '2x2=4',
        options: []
      }
      ,
      {
        id: 'q24',
        question: `5. Draw a labelled diagram of T.S. of ovary.
Or
Draw a labelled diagram of replicating fork in DNA helix.`,
        answer: `Providing a diagram within a JSON format is not feasible.  For the T.S. of ovary, a diagram should show the outer germinal epithelium, cortex containing follicles at various stages of development, medulla, and blood vessels.  For the replicating fork, the diagram should show the leading and lagging strands, DNA polymerase, helicase, primase, and Okazaki fragments.`,
        marks: '3',
        options: []
      }
      ,
      {
        id: 'q25',
        question: `6. What is drug? Write about Psychotrophic and Psychedelic drugs.
Or
What is Pisciculture? Write the various types of ponds.`,
        answer: `A **drug** is any substance that, when consumed, causes a change in the physiology or psychology of an organism. **Psychotropic drugs** affect mental processes, mood, or behavior. **Psychedelic drugs** alter perception, thoughts, and feelings, often causing hallucinations. 

**Pisciculture** is the practice of fish farming or fish rearing. Types of ponds include nursery ponds (for rearing fry), rearing ponds (for growing fingerlings to marketable size), and stocking ponds (for holding fish until they are sold).`,
        marks: '1+2=3',
        options: []
      }
      ,
      {
        id: 'q26',
        question: `7. What is Human Genome Project? Write about the goals of Human Genome Project.
Or
Write the scientific name of Muga Silkworm. Mention two host plants of Muga Silkworm.`,
        answer: `The **Human Genome Project** was an international research effort to determine the base pairs that make up human DNA, and to identify and map all of the genes of the human genome. Goals included identifying all human genes, determining their sequences, storing this information in databases, improving tools for data analysis, transferring related technologies to the private sector, and addressing the ethical, legal, and social issues (ELSI) that may arise from the project.

The scientific name of the Muga Silkworm is *Antheraea assamensis*. Two host plants are *Som* (*Machilus bombycina*) and *Soalu* (*Litsaea polyantha*).`,
        marks: '1+2=3',
        options: []
      }
      ,
      {
        id: 'q27',
        question: `8. Describe the structure of Ecosystem.
Or
Describe the mechanism of transcription.`,
        answer: `An ecosystem consists of biotic (living) and abiotic (non-living) components interacting with each other. Biotic components include producers (plants), consumers (herbivores, carnivores, omnivores), and decomposers (bacteria, fungi). Abiotic components include sunlight, water, temperature, soil, and nutrients.

**Transcription** is the process of synthesizing RNA from a DNA template.  RNA polymerase binds to the promoter region of DNA, unwinds the DNA helix, and adds RNA nucleotides complementary to the DNA template strand, creating an RNA molecule.`,
        marks: '5',
        options: []
      }
      ,
      {
        id: 'q28',
        question: `9. Describe various Assisted Reproductive Technologies used to solve the Infertility problems.
Or
Describe the various chromosomal disorder genetic diseases.`,
        answer: `Assisted Reproductive Technologies (ART) include:
1. **In vitro fertilization (IVF):** Fertilization occurs outside the body, and the embryo is transferred to the uterus.
2. **Intrauterine insemination (IUI):** Sperm is directly inserted into the uterus.
3. **Gamete intrafallopian transfer (GIFT):** Eggs and sperm are placed in the fallopian tubes.
4. **Zygote intrafallopian transfer (ZIFT):** A fertilized egg (zygote) is placed in the fallopian tubes.

Chromosomal disorder genetic diseases result from abnormalities in chromosome number or structure. Examples include Down syndrome (trisomy 21), Klinefelter syndrome (XXY), Turner syndrome (XO), and Cri du chat syndrome (deletion on chromosome 5).`,
        marks: '5',
        options: []
      }

    ]

  };

  const filteredQuestions = (section) => {
    if (!searchTerm) return questions[section];

    return questions[section].filter(q =>
      q.question.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (q.answer && q.answer.toLowerCase().includes(searchTerm.toLowerCase())))
  };

  return (
    <div className="app">
      <div className="container">
        <header>
          <h1>Biology PYQ Solutions - 2020</h1>
          <p className="subtitle">Comprehensive solutions with detailed explanations</p>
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
            <h2>{activeSection === 'section-a' ? 'Short Answer Questions' :
              activeSection === 'section-b' ? 'Medium Answer Questions' : 'Long Answer Questions'}</h2>

            {filteredQuestions(activeSection).length > 0 ? (
              filteredQuestions(activeSection).map((q) => (
                <div key={q.id} className="question-card">
                  <div className="question-header">
                    <p dangerouslySetInnerHTML={{ __html: q.question.replace(/\n/g, '<br/>') }} />
                    <button
                      onClick={() => toggleQuestion(q.id)}
                      className={`toggle-btn ${expandedQuestions[q.id] ? 'expanded' : ''}`}
                    >
                      {expandedQuestions[q.id] ? "Hide Solution" : "Show Solution"}
                    </button>
                  </div>

                  {expandedQuestions[q.id] && (
                    <div className="answer-container">
                      {q.options && q.options.length > 0 && (
                        <div className="options">
                          {q.options.map((opt, i) => (
                            <p key={i}>{opt}</p>
                          ))}
                        </div>
                      )}
                      <div className="solution">
                        <h4>Detailed Solution:</h4>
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
          align-items: center;
          padding: 20px;
          cursor: pointer;
          background: #f8f9fa;
        }

        .question-header p {
          margin: 0;
          font-weight: 500;
          color: #2c3e50;
          flex-grow: 1;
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
          margin-left: 15px;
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

        .options {
          margin-bottom: 15px;
          padding-left: 20px;
        }

        .options p {
          margin: 5px 0;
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

export default ExamSolutions2412bio;

