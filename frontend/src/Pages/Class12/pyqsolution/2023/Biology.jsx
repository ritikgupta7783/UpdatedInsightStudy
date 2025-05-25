import React, { useState } from 'react';

const ExamSolutions2312bio = () => {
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
    const allQuestionIds = ['q1','q2','q3','q4','q5','q6','q7','q8','q9','q10','q11','q12','q13','q14','q15','q16','q17','q18','q19','q20','q21','q22','q23','q24','q25','q26','q27','q28','q29','q30','q31','q32'];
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
                    text: `Name the enzyme which helps in unwinding of the DNA helix.`,
                    answer: `Helicase`,
                    marks: '1',
                    type: 'short'
                }
            ,
                {
                    id: 'q2',
                    
                    number: '2',
                    text: `Where is coleoptile located?`,
                    answer: `Coleoptile is located at the tip of the embryo in monocot seeds.`,
                    marks: '1',
                    type: 'short'
                }
            ,
                {
                    id: 'q3',
                    
                    number: '3',
                    text: `What is cellular totipotency?`,
                    answer: `The ability of a single cell to divide and differentiate into all the cell types of an organism, including extraembryonic tissues, is called cellular totipotency.`,
                    marks: '1',
                    type: 'short'
                }
            ,
                {
                    id: 'q4',
                    
                    number: '4',
                    text: `What is meant by speciation?`,
                    answer: `Speciation is the process of formation of new and distinct species in the course of evolution.  It involves the splitting of a lineage into two or more genetically independent populations that can no longer interbreed.`,
                    marks: '1',
                    type: 'short'
                }
            ,
                {
                    id: 'q5',
                    
                    number: '5',
                    text: `What do you mean by Biofertilizer?`,
                    answer: `Biofertilizers are organisms that enrich the nutrient quality of the soil.  They are living microorganisms, such as bacteria, fungi, and cyanobacteria, that enhance nutrient availability to plants.`,
                    marks: '1',
                    type: 'short'
                }
            ,
                {
                    id: 'q6',
                    
                    number: '6',
                    text: `Name the microbes used for production of curd and vinegar.`,
                    answer: `Curd is produced by lactic acid bacteria, specifically *Lactobacillus*. Vinegar is produced by the bacterium *Acetobacter*.`,
                    marks: '2',
                    type: 'short'
                }
            ,
                {
                    id: 'q7',
                    
                    number: '7',
                    text: `How is DNA isolated and purified from a bacterial cell?`,
                    answer: `Bacterial cells are treated with lysozyme to break down the cell wall.  Then, detergents are used to lyse the cell membrane, releasing the DNA into solution.  The DNA is then separated from other cellular components through centrifugation and precipitation with ethanol.`,
                    marks: '2',
                    type: 'long'
                }
            ,
                {
                    id: 'q8',
                    
                    number: '7',
                    text: `What is recombinant DNA? List the tools of genetic engineering.`,
                    answer: `Recombinant DNA is a DNA molecule artificially created by combining DNA sequences from different sources.  The tools of genetic engineering include restriction enzymes (molecular scissors) that cut DNA at specific sites, DNA ligase (molecular glue) that joins DNA fragments, vectors (like plasmids or viruses) to carry the recombinant DNA into a host cell, and host organisms to replicate the recombinant DNA.`,
                    marks: '2',
                    type: 'long'
                }
            ,
                {
                    id: 'q9',
                    
                    number: '8',
                    text: `Write briefly about the application of electrophoresis.`,
                    answer: `Electrophoresis is used to separate macromolecules like DNA, RNA, and proteins based on their size and charge.  It finds application in DNA fingerprinting, where DNA fragments are separated to identify individuals, and in protein analysis to study protein composition and purity.`,
                    marks: '2',
                    type: 'long'
                }
            ,
                {
                    id: 'q10',
                    
                    number: '8',
                    text: `Write a brief account on the ethical implications of biotechnology.`,
                    answer: `Biotechnology raises several ethical concerns.  The creation of genetically modified organisms (GMOs)  raises questions about potential risks to human health and the environment,  and the patenting of life forms is a major ethical debate.  Concerns also exist regarding equitable access to biotechnology's benefits and the potential for misuse, such as in biological warfare.`,
                    marks: '2',
                    type: 'long'
                }
            ,
                {
                    id: 'q11',
                    
                    number: '9',
                    text: `Write the applications of mycorrhiza.`,
                    answer: `Mycorrhizae enhance plant nutrient uptake, particularly phosphorus and other minerals.  They also improve water absorption and provide resistance against soil-borne pathogens.`,
                    marks: '2',
                    type: 'long'
                }
            ,
                {
                    id: 'q12',
                    
                    number: '10',
                    text: `Explain briefly: (any two)
(i) Cry protein
(ii) Transgenesis
(iii) Bioreactor`,
                    answer: `(i) Cry proteins are insecticidal proteins produced by the bacterium *Bacillus thuringiensis*.  These proteins are toxic to certain insect pests, making them useful in developing biopesticides. Different Cry proteins show specificity against different insect groups.

(ii) Transgenesis is the process of introducing a gene (transgene) from one organism into the genome of another organism. This creates a genetically modified organism (GMO) with a new trait determined by the introduced gene.  Examples include Bt cotton, where a gene from *Bacillus thuringiensis* is introduced to confer insect resistance.

(iii) A bioreactor is a large vessel used to carry out a biological process involving microorganisms, cells, or enzymes.  It provides a controlled environment for the growth of microorganisms or the production of a desired biological product, like enzymes or pharmaceuticals.  The conditions within the bioreactor, such as temperature, pH, and oxygen levels, are carefully monitored and maintained.`,
                    marks: '4',
                    type: 'long'
                }
            ,
                {
                    id: 'q13',
                    
                    number: '11',
                    text: `Write the scientific name with their utility of the following plants: (any three) (i) Sarpagandha (ii) Belladonna (iii) Arjun (iv) Teak`,
                    answer: `(i) *Rauwolfia serpentina* (Sarpagandha):  Used to treat hypertension; its roots contain alkaloids like reserpine which lower blood pressure.

(ii) *Atropa belladonna* (Belladonna):  Used in ophthalmic examinations to dilate pupils; contains tropane alkaloids with medicinal properties.

(iii) *Terminalia arjuna* (Arjun): Used in the treatment of cardiovascular diseases; its bark is a rich source of compounds that improve heart health.`,
                    marks: '3',
                    type: 'short'
                }
            
            ]
        ,
            'part-ii-(zoology)': [
                
                {
                    id: 'q14',
                    
                    number: '1',
                    text: `Fill in the blanks: (any two)
(a) Ovulation is induced by _______.
(b) DNA fingerprinting was first discovered by _______.
(c) The Nobel Prize in Physiology or Medicine in 2022 was awarded for _______.
(d) AIDS is caused by _______.`,
                    answer: `(a) Ovulation is induced by a surge in luteinizing hormone (LH).

(d) AIDS is caused by the Human Immunodeficiency Virus (HIV).`,
                    marks: '2',
                    type: 'short'
                }
            ,
                {
                    id: 'q15',
                    
                    number: '2',
                    text: `Answer any two:
(a) What is a transgenic animal?
(b) What is menopause?
(c) What is DNA fingerprinting?
(d) Name one cause of sound pollution.`,
                    answer: `(a) A transgenic animal is one whose genome has been altered by the introduction of an exogenous gene.  This gene, from another species or artificially synthesized, is integrated into the animal's DNA, resulting in the expression of a new trait.

(b) Menopause is the permanent cessation of menstruation in females, typically occurring between the ages of 45 and 55. It marks the end of a woman's reproductive life and is characterized by declining levels of estrogen and progesterone.

(d) One cause of sound pollution is vehicular traffic.  The noise generated by vehicles, including cars, buses, and trucks, contributes significantly to the overall sound levels in urban and even rural areas, exceeding safe limits.`,
                    marks: '2',
                    type: 'short'
                }
            ,
                {
                    id: 'q16',
                    
                    number: '3',
                    text: `Answer any four:
(a) What is sex-linked inheritance? Give one example.
(b) Write the scientific name of Muga silk worm. Mention one host plant of Muga silk worm.
(c) What is CuT? Write its use.
(d) What is a World Heritage site? Mention one World Heritage site of Assam.
(e) What is a psychotropic drug? Write one example of a psychotropic drug.`,
                    answer: `(a) Sex-linked inheritance refers to the inheritance of genes located on the sex chromosomes (X and Y chromosomes).  An example is color blindness, a trait more common in males because the gene responsible is located on the X chromosome, and males have only one X chromosome.

(b) The scientific name of the Muga silk worm is *Antheraea assamensis*.  One host plant is *Som* ( *Machilus bombycina*).

(c) CuT stands for Copper T, a type of intrauterine device (IUD).  Its use is as a contraceptive device to prevent pregnancy.

(d) A World Heritage site is a place of importance to cultural or natural heritage as designated by the UNESCO World Heritage Convention. One World Heritage site of Assam is the Manas Wildlife Sanctuary.

(e) A psychotropic drug is a chemical substance that affects the brain and alters mood, perception, or consciousness. An example is cannabis.`,
                    marks: '8',
                    type: 'long'
                }
            ,
                {
                    id: 'q17',
                    
                    number: '4',
                    text: `Write the differences between: (any two)
(a) Morula and blastula
(b) Parturition and lactation
(c) Complete dominance and co-dominance
(d) Active Immunity and Passive Immunity
(e) Transcription and translation`,
                    answer: `(a) Morula is a solid mass of 16-32 blastomeres formed during cleavage, while blastula is a hollow ball of cells formed after the morula stage.  Blastula has a fluid-filled cavity called blastocoel.

(c) In complete dominance, one allele completely masks the expression of the other allele, resulting in only two phenotypes. For example, in Mendel's pea plants, the tall allele (T) completely masks the dwarf allele (t), resulting in only tall and dwarf phenotypes. In co-dominance, both alleles are expressed equally in the heterozygote, resulting in a third phenotype different from either homozygote.  For example, ABO blood group system shows co-dominance where both IA and IB alleles are expressed in the heterozygote (IAIB), resulting in AB blood group.

(d) Active immunity is acquired when an individual's immune system actively produces antibodies in response to an antigen (e.g., through infection or vaccination). It provides long-lasting immunity. Passive immunity is acquired when ready-made antibodies are transferred from one individual to another (e.g., from mother to fetus through placenta or through serum therapy). It provides temporary immunity.`,
                    marks: '4',
                    type: 'long'
                }
            ,
                {
                    id: 'q18',
                    
                    number: '5',
                    text: `Draw a labelled diagram of the matured human sperm.`,
                    answer: `A mature human sperm is a tadpole-shaped structure.  It consists of a head containing the condensed haploid nucleus and an acrosome (a cap-like structure containing enzymes that help in fertilization).  The midpiece contains numerous mitochondria, providing energy for movement.  A long flagellum or tail facilitates motility, enabling the sperm to reach the egg.`,
                    marks: '3',
                    type: 'diagram'
                }
            ,
                {
                    id: 'q19',
                    
                    number: '5',
                    text: `Draw a labelled diagram of the Watson and Crick model of semiconservative replication of DNA.`,
                    answer: `A parental DNA molecule unwinds and separates into two template strands.  Each strand acts as a template for the synthesis of a new complementary strand.  Free nucleotides pair with their complementary bases on the template strands (A with T, and G with C).  DNA polymerase enzyme catalyses the formation of phosphodiester bonds between the nucleotides, forming two new DNA molecules. Each new DNA molecule consists of one parental strand and one newly synthesized strand, demonstrating semiconservative replication.  [A simple diagram showing the unwinding of a double helix, the formation of two replication forks, and the synthesis of new strands with labelled parental and newly synthesized strands would be beneficial here].`,
                    marks: '3',
                    type: 'diagram'
                }
            ,
                {
                    id: 'q20',
                    
                    number: '6',
                    text: `What do you mean by biodiversity hotspot? Write the name of a biodiversity hotspot of India.`,
                    answer: `Biodiversity hotspots are regions with high levels of species richness and endemism, which are under significant threat from habitat loss.  They are characterized by a large number of endemic species, meaning species found nowhere else on Earth.  India's Western Ghats is a biodiversity hotspot.`,
                    marks: '3',
                    type: 'long'
                }
            ,
                {
                    id: 'q21',
                    
                    number: '6',
                    text: `What is a transcription unit? Write about the types of RNA.`,
                    answer: `A transcription unit is a segment of DNA that is transcribed into a single RNA molecule.  It includes a promoter, the structural gene, and a terminator.  There are three major types of RNA:  messenger RNA (mRNA), which carries the genetic information from DNA to the ribosomes for protein synthesis; transfer RNA (tRNA), which carries specific amino acids to the ribosomes during translation; and ribosomal RNA (rRNA), which is a structural component of ribosomes and plays a catalytic role in protein synthesis.`,
                    marks: '3',
                    type: 'long'
                }
            ,
                {
                    id: 'q22',
                    
                    number: '7',
                    text: `What is gene migration? Write about genetic drift.`,
                    answer: `Gene migration, also known as gene flow, is the transfer of genetic material from one population to another.  Genetic drift, on the other hand, is the random fluctuation of allele frequencies within a population, particularly pronounced in small populations.  It occurs due to chance events like natural disasters or founder effects, leading to the loss of some alleles and fixation of others, altering the genetic makeup of the population irrespective of their selective advantage.`,
                    marks: '3',
                    type: 'long'
                }
            ,
                {
                    id: 'q23',
                    
                    number: '7',
                    text: `Explain Miller’s experiment to provide an idea about the origin of life.`,
                    answer: `Miller and Urey conducted an experiment to simulate the conditions of early Earth.  They created a closed system containing water, methane, ammonia, and hydrogen – gases believed to be present in the early atmosphere.  This mixture was subjected to electrical discharges to mimic lightning. After a week, they found the formation of amino acids, the building blocks of proteins, in the mixture. This experiment demonstrated that organic molecules, essential for life, could have formed spontaneously under the conditions prevailing on early Earth, supporting the hypothesis of chemical evolution as a precursor to the origin of life.`,
                    marks: '5',
                    type: 'long'
                }
            ,
                {
                    id: 'q24',
                    
                    number: '8',
                    text: `Describe the process of energy flow in different trophic levels in the ecosystem.`,
                    answer: `Energy flow in an ecosystem follows a unidirectional path, starting from the producers.  Producers, like green plants, capture solar energy through photosynthesis and convert it into chemical energy stored in organic molecules.  This energy is then transferred to the next trophic level, the primary consumers (herbivores), when they consume the producers.  Similarly, secondary consumers (carnivores) obtain energy by feeding on primary consumers, and tertiary consumers feed on secondary consumers.  At each trophic level, a significant portion of energy is lost as heat through respiration and other metabolic processes. This energy loss is why food chains are typically short, with only 10% of the energy at one level being transferred to the next.  For example, if a plant stores 1000 J of energy, a herbivore consuming it might only gain 100 J, and a carnivore eating that herbivore might only gain 10 J. This explains the pyramid of energy, where the energy available at each trophic level decreases progressively.`,
                    marks: '5',
                    type: 'long'
                }
            ,
                {
                    id: 'q25',
                    
                    number: '8',
                    text: `Describe the chromosomal theory of inheritance.`,
                    answer: `The chromosomal theory of inheritance states that genes are located on chromosomes and that the behaviour of chromosomes during meiosis can explain Mendel’s laws of inheritance.  It integrates Mendel's laws with the understanding of chromosome structure and behaviour.  Specifically, it explains that homologous chromosomes segregate during meiosis I, leading to the segregation of alleles (Mendel's first law).  Furthermore, independent assortment of chromosomes during meiosis I explains the independent assortment of genes located on different chromosomes (Mendel's second law).  The chromosomal theory was developed by Walter Sutton and Theodor Boveri, who observed the parallel behaviour of genes and chromosomes during cell division.  For example, the segregation of a pair of contrasting traits, like tall and dwarf plants in Mendel's pea plants, mirrors the segregation of homologous chromosomes carrying the alleles for these traits during meiosis.  Similarly, the independent assortment of traits, such as seed colour and seed shape, reflects the independent assortment of chromosomes during meiosis.`,
                    marks: '5',
                    type: 'long'
                }
            ,
                {
                    id: 'q26',
                    
                    number: '9',
                    text: `Write the characteristics of population.`,
                    answer: `Population characteristics include size, density, and distribution.  Size refers to the total number of individuals, density to the number per unit area, and distribution describes their spatial arrangement (e.g., clumped, uniform, random).`,
                    marks: '2',
                    type: 'long'
                }
            ,
                {
                    id: 'q27',
                    
                    number: '10',
                    text: `What are the major steps of gene cloning? Write briefly on each step of gene cloning.`,
                    answer: `Gene cloning involves several key steps:  1) **Isolation of the desired gene:** This involves using restriction enzymes to cut out the specific gene from the source DNA. 2) **Selection of a suitable vector:**  A vector, like a plasmid, is chosen which can carry the gene into the host cell.  Plasmids are small, circular DNA molecules that can replicate independently. 3) **Insertion of the gene into the vector:** The isolated gene and the vector are cut with the same restriction enzyme, creating complementary sticky ends.  DNA ligase then joins the gene and vector, forming recombinant DNA. 4) **Introduction of the recombinant DNA into the host cell:** This is done through transformation, where the host cells take up the recombinant DNA. 5) **Selection of transformed cells:**  Cells containing the recombinant DNA are identified using selectable markers, often antibiotic resistance genes, present on the vector.  6) **Expression of the cloned gene:** The host cell then expresses the cloned gene, producing the desired protein.`,
                    marks: '3',
                    type: 'long'
                }
            ,
                {
                    id: 'q28',
                    
                    number: '10',
                    text: `Write an account of biotechnological applications in agriculture.`,
                    answer: `Biotechnology offers several applications in agriculture, significantly enhancing crop production and quality.  Genetically Modified (GM) crops, created through genetic engineering, are a prime example.  These crops are engineered for pest resistance (e.g., Bt cotton resistant to bollworm), herbicide tolerance (allowing for weed control without harming the crop), and improved nutritional value (e.g., Golden Rice enriched with Vitamin A).  Another application involves the use of tissue culture for micropropagation, enabling rapid multiplication of superior plant varieties, preserving germplasm, and producing disease-free plants.  Biofertilizers, such as nitrogen-fixing bacteria (e.g., Rhizobium) and blue-green algae (e.g., Anabaena), are also utilized to enhance soil fertility and reduce reliance on chemical fertilizers, promoting sustainable agriculture.  Biopesticides, derived from natural sources like bacteria or fungi, offer an eco-friendly alternative to chemical pesticides, minimizing environmental damage.`,
                    marks: '3',
                    type: 'long'
                }
            ,
                {
                    id: 'q29',
                    
                    number: '11',
                    text: `Write a brief account on organic evolution.`,
                    answer: `Organic evolution refers to the gradual development of life forms on Earth from simpler to more complex organisms over millions of years.  This process is driven by natural selection, where organisms with advantageous traits are more likely to survive and reproduce, passing those traits to their offspring.  Key mechanisms include variations within populations, inheritance of these variations, and the struggle for existence leading to differential survival and reproduction.  Evidence for evolution comes from various sources like fossil records, comparative anatomy (homologous and analogous organs), embryology, and molecular biology (DNA and protein sequence similarities).  The gradual accumulation of these changes over vast periods leads to the formation of new species and the diversification of life.`,
                    marks: '4',
                    type: 'long'
                }
            ,
                {
                    id: 'q30',
                    
                    number: '11',
                    text: `What is a coacervate? How do fossils evidence organic evolution?`,
                    answer: `Coacervates are aggregates of colloidal protein molecules surrounded by a layer of water molecules.  They are considered to be precursors to the first living cells, demonstrating the possibility of self-assembly of organic molecules into complex structures.  Fossils provide direct evidence of past life forms and their evolution.  The fossil record shows a gradual change in organisms over time, documenting the appearance of new species and the extinction of others.  For example, the evolution of horses is well documented through a series of fossils showing gradual changes in size, teeth structure, and limb morphology.  The presence of transitional fossils, like *Archaeopteryx*, which exhibits characteristics of both reptiles and birds, further supports the theory of organic evolution by demonstrating intermediate forms between major groups.  The study of fossil distribution across different geological strata also reveals the chronological sequence of evolutionary events.`,
                    marks: '4',
                    type: 'long'
                }
            ,
                {
                    id: 'q31',
                    
                    number: '12',
                    text: `Write an account on the development of a dicotyledonous embryo with a labelled diagram.`,
                    answer: `The development of a dicotyledonous embryo begins with the zygote, formed by the fusion of the egg cell and a sperm nucleus.  The zygote undergoes a series of mitotic divisions to form a proembryo.  The proembryo differentiates into a suspensor, which connects the embryo to the endosperm, and a globular embryo. The globular embryo develops two cotyledons, a plumule (shoot apex), and a radicle (root apex). The cotyledons are the embryonic leaves that store food reserves. The plumule develops into the shoot system, and the radicle develops into the root system.  The embryo eventually matures into a heart-shaped structure with clearly defined cotyledons, plumule, and radicle.  A labelled diagram showing the mature embryo with its cotyledons, plumule (with epicotyl and shoot apex), radicle (with hypocotyl and root apex), and suspensor would complete the answer.`,
                    marks: '5',
                    type: 'long'
                }
            ,
                {
                    id: 'q32',
                    
                    number: '12',
                    text: `Write an account on the structure of a typical ovule with a labelled diagram.`,
                    answer: `A typical ovule is anatropous, meaning it is inverted during development.  It is attached to the placenta by a stalk called the funicle.  The point of attachment of the funicle to the ovule is the hilum.  A protective covering called the integuments encloses the ovule, leaving a small opening called the micropyle at the tip.  Inside the integuments lies the nucellus, a mass of nutritive tissue.  Embedded within the nucellus is the embryo sac (female gametophyte), which develops from the megaspore mother cell through meiosis and mitosis. The embryo sac typically contains eight nuclei: three antipodals at the chalazal end, two synergids and an egg cell at the micropylar end, and two polar nuclei in the central cell.  A diagram showing the funicle, hilum, micropyle, integuments, nucellus, and embryo sac with its various cells is essential for a complete answer.`,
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
      <div className="container">
        <header>
          <h1>Biology PYQ Solutions - 2023</h1>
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

export default ExamSolutions2312bio;
