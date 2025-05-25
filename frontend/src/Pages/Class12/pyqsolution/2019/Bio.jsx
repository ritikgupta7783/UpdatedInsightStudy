import React, { useState } from 'react';

const ExamSolutions1912Bio = () => {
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
    const allQuestionIds = ['q1','q2','q3','q4','q5','q6','q7','q8','q9','q10','q11','q12','q13','q14','q15','q16','q17','q18','q19','q20','q21','q22','q23','q24','q25','q26','q27','q28','q29','q30','q31','q32','q33','q34','q35','q36','q37','q38'];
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
                    text: `Name the edible part of an apple.`,
                    answer: `Thalamus.`,
                    marks: '1',
                    type: 'short'
                }
            ,
                {
                    id: 'q2',
                    
                    number: '2',
                    text: `Why is grafting not possible in monocot plants?`,
                    answer: `Monocots lack vascular cambium, which is essential for the successful fusion of the scion and stock during grafting.  The absence of this meristematic tissue prevents the formation of a callus and subsequent union between the grafted parts.`,
                    marks: '1',
                    type: 'short'
                }
            ,
                {
                    id: 'q3',
                    
                    number: '3',
                    text: `Name the micro-organism that converts milk to curd.`,
                    answer: `Lactobacillus`,
                    marks: '1',
                    type: 'short'
                }
            ,
                {
                    id: 'q4',
                    
                    number: '4',
                    text: `What is the function of DNA ligase?`,
                    answer: `DNA ligase joins the fragments of DNA by forming phosphodiester bonds between them.`,
                    marks: '1',
                    type: 'short'
                }
            ,
                {
                    id: 'q5',
                    
                    number: '5',
                    text: `What is a missing link? Describe briefly with an example.`,
                    answer: `A missing link refers to an extinct organism hypothesized to connect two different groups of organisms in the evolutionary lineage.  It represents a transitional form exhibiting characteristics of both ancestral and descendant groups.  For example, *Archaeopteryx*, with its reptilian features like teeth and a long tail alongside avian features like feathers and wings, is considered a missing link between reptiles and birds.`,
                    marks: '2',
                    type: 'long'
                }
            ,
                {
                    id: 'q6',
                    
                    number: '5',
                    text: `Define Recapitulation theory with examples.`,
                    answer: `Recapitulation theory, also known as the biogenetic law, proposes that the development of an organism (ontogeny) recapitulates its evolutionary history (phylogeny).  In simpler terms, an organism's embryonic development replays its evolutionary past. For example, the presence of gill slits in human embryos, similar to those in fish, is considered evidence of our aquatic ancestry.  Another example is the development of a tail in human embryos, reflecting our evolutionary relationship with tailed ancestors.  However, this theory is now largely considered outdated and oversimplified, with modern evolutionary biology emphasizing the complexities of developmental processes.`,
                    marks: '2',
                    type: 'long'
                }
            ,
                {
                    id: 'q7',
                    
                    number: '6',
                    text: `What is a transgenic plant? Mention two advantages and one example of a transgenic plant.`,
                    answer: `A transgenic plant is a plant that contains a gene or genes from another organism, usually a different species.  This is achieved through genetic engineering techniques. Two advantages are increased crop yield and enhanced nutritional value.  An example is Bt cotton, which contains a gene from *Bacillus thuringiensis* that provides resistance to certain insect pests.`,
                    marks: '2',
                    type: 'long'
                }
            ,
                {
                    id: 'q8',
                    
                    number: '6',
                    text: `Write on the importance of biopiracy.`,
                    answer: `Biopiracy refers to the unauthorized appropriation of traditional biological resources, knowledge, and practices by individuals or corporations, often from developing countries, for commercial purposes without fair compensation or benefit sharing.  It undermines the rights of indigenous communities and nations who hold traditional knowledge about these resources.  This exploitation can lead to loss of biodiversity and cultural heritage.`,
                    marks: '2',
                    type: 'long'
                }
            ,
                {
                    id: 'q9',
                    
                    number: '7',
                    text: `Differentiate allelopathy and antibiosis.`,
                    answer: `Allelopathy is a biological phenomenon where one organism produces biochemicals that inhibit the growth, survival, or reproduction of another organism.  Antibiosis, on the other hand, is a type of antagonism where one organism produces substances that are directly toxic to another organism.  The key difference lies in the mechanism: allelopathy involves the release of allelochemicals that may have various effects, while antibiosis involves the production of specific antibiotics that directly kill or inhibit the growth of other organisms.`,
                    marks: '2',
                    type: 'long'
                }
            ,
                {
                    id: 'q10',
                    
                    number: '7',
                    text: `What is an age pyramid? Draw the expanding age pyramid and label its parts.`,
                    answer: `An age pyramid is a graphical representation of the age and sex composition of a population.  It shows the percentage or number of males and females in different age groups. An expanding age pyramid has a broad base, indicating a high proportion of young people, and a narrow top, showing a smaller proportion of older people.  It is characterized by a high birth rate and a high death rate.  The pyramid is divided into age groups (e.g., 0-4 years, 5-9 years, etc.) on the vertical axis and the number or percentage of males and females on the horizontal axis.  The male population is usually shown on the left and the female population on the right.`,
                    marks: '2',
                    type: 'long'
                }
            ,
                {
                    id: 'q11',
                    
                    number: '8',
                    text: `Write a short note on the following: (any one)
(i) Gene gun
(ii) Tools of genetic engineering
(iii) Gene cloning`,
                    answer: `Gene gun, also known as biolistic gun, is a method used for gene transfer in plants.  It uses high-velocity microprojectiles coated with DNA to deliver the desired gene into plant cells.  This method is particularly useful for transforming recalcitrant plant species that are difficult to transform using other methods.`,
                    marks: '2',
                    type: 'long'
                }
            ,
                {
                    id: 'q12',
                    
                    number: '9',
                    text: `What are the conditions of biopatent?`,
                    answer: `Biopatents require that the invention be novel, involve an inventive step, and be capable of industrial application.  This means the invention must be new, not obvious to a person skilled in the art, and have practical use.`,
                    marks: '2',
                    type: 'long'
                }
            ,
                {
                    id: 'q13',
                    
                    number: '9',
                    text: `Write about the function and principle of ELISA technique.`,
                    answer: `ELISA (Enzyme-Linked Immunosorbent Assay) is a plate-based assay technique designed for detecting and quantifying substances such as peptides, proteins, antibodies, and hormones.  It works on the principle of antigen-antibody interaction.  An enzyme linked to an antibody reacts with a substrate to produce a detectable signal, indicating the presence and concentration of the target substance.`,
                    marks: '2',
                    type: 'long'
                }
            ,
                {
                    id: 'q14',
                    
                    number: '10',
                    text: `Write the scientific name and utility of the following plants: (any two)
(a) Teak
(b) Indian ginseng
(c) Chinchona
(d) Sissoo`,
                    answer: `(a) Teak: *Tectona grandis*.  Its timber is strong, durable, and resistant to termites, making it valuable for furniture and construction.

(c) Chinchona: *Cinchona officinalis*.  Its bark is a source of quinine, an alkaloid used to treat malaria.`,
                    marks: '2',
                    type: 'long'
                }
            ,
                {
                    id: 'q15',
                    
                    number: '11',
                    text: `Write briefly on the chemical origin of life on Earth.`,
                    answer: `The chemical origin of life, as per NCERT, suggests life arose from simple inorganic molecules through a series of chemical reactions.  These reactions, possibly occurring in a reducing atmosphere or hydrothermal vents, led to the formation of organic monomers like amino acids and nucleotides.  These monomers then polymerized to form proteins and nucleic acids, crucial for life.  The aggregation of these molecules into protobionts, membrane-bound structures, eventually led to the evolution of the first living cells.  This process, though not fully understood, is supported by experiments like the Miller-Urey experiment, which demonstrated the abiotic synthesis of amino acids under simulated early Earth conditions.`,
                    marks: '3',
                    type: 'long'
                }
            ,
                {
                    id: 'q16',
                    
                    number: '11',
                    text: `“Survival of the fittest”, explain the statement with the help of Darwin’s theory.`,
                    answer: `"Survival of the fittest," a phrase coined by Herbert Spencer, is a key concept in Darwin's theory of natural selection.  It describes the process where organisms better adapted to their environment tend to survive and produce more offspring.  Darwin's theory explains this through variations within a population.  Individuals with advantageous variations (adaptations) are better equipped to survive environmental pressures like predation, competition for resources, or disease. These advantageous traits are heritable, meaning they are passed on to the next generation. Over time, the frequency of these advantageous traits increases within the population, leading to the evolution of the species.  The "fittest" are not necessarily the strongest or fastest, but those best suited to their specific environment.`,
                    marks: '3',
                    type: 'long'
                }
            ,
                {
                    id: 'q17',
                    
                    number: '12',
                    text: `What is tissue culture? Write the advantages of tissue culture.`,
                    answer: `Tissue culture is a technique of growing plant cells, tissues, or organs on a nutrient medium under sterile conditions.  Advantages include rapid multiplication of plants, production of disease-free plants, preservation of rare and endangered plant species, and the possibility of producing genetically modified plants.`,
                    marks: '3',
                    type: 'long'
                }
            ,
                {
                    id: 'q18',
                    
                    number: '12',
                    text: `What is meant by somatic hybridization? Give an account of the necessary steps of the method with an example.`,
                    answer: `Somatic hybridization is a process of fusing two different somatic cells to produce a hybrid cell containing the genetic material of both parent cells.  This is achieved through protoplast fusion.  The steps involve: (i) isolating protoplasts from the two desired plants by enzymatic digestion of their cell walls; (ii) fusing the protoplasts using a suitable fusogen like polyethylene glycol (PEG) or electrofusion; (iii) culturing the fused protoplasts in a suitable nutrient medium to regenerate cell walls and form a hybrid cell; (iv) selecting and culturing the hybrid cells to develop into a hybrid plant.  An example is the production of Pomato, a hybrid plant obtained by fusing the protoplasts of potato and tomato.`,
                    marks: '3',
                    type: 'long'
                }
            ,
                {
                    id: 'q19',
                    
                    number: '13',
                    text: `Define fermentation and describe briefly how alcohol is produced in this process.`,
                    answer: `Fermentation is an anaerobic process where microorganisms break down organic substances, such as carbohydrates, in the absence of oxygen.  In alcohol production, yeast acts on sugars like glucose or fructose.  Yeast enzymes convert sugars into ethanol (alcohol) and carbon dioxide as byproducts. This process is used in the production of alcoholic beverages like beer and wine.`,
                    marks: '3',
                    type: 'long'
                }
            ,
                {
                    id: 'q20',
                    
                    number: '13',
                    text: `What are biopesticides? Write briefly on biopesticides with examples.`,
                    answer: `Biopesticides are biological substances derived from natural sources such as bacteria, fungi, viruses, or other naturally occurring substances, used to control pests.  They offer a relatively safer alternative to synthetic chemical pesticides. Examples include Bacillus thuringiensis (Bt) which produces toxins lethal to certain insect pests, and Trichoderma, a fungus used for controlling several plant pathogens.  Biopesticides are generally less harmful to non-target organisms and the environment compared to chemical pesticides.`,
                    marks: '3',
                    type: 'long'
                }
            ,
                {
                    id: 'q21',
                    
                    number: '14',
                    text: `What is double fertilization? Describe the process with diagrams from the stage of megaspore formation to zygote formation.`,
                    answer: `Double fertilization is a unique process in angiosperms where one male gamete fuses with the egg cell to form a diploid zygote, and the other male gamete fuses with the two polar nuclei to form a triploid primary endosperm nucleus (PEN).

The process begins with megasporogenesis, where a single megaspore mother cell undergoes meiosis to produce four megaspores. Usually, only one megaspore survives. This functional megaspore undergoes three mitotic divisions to form the eight-nucleate embryo sac.  These nuclei rearrange to form a seven-celled embryo sac with three antipodal cells at the chalazal end, two synergids and an egg cell at the micropylar end, and two polar nuclei in the central cell.

[Diagram 1: Show a single megaspore mother cell undergoing meiosis to produce four megaspores, with three degenerating and one functional megaspore. Then show the functional megaspore undergoing three mitotic divisions to form the eight-nucleate embryo sac.  Clearly label all structures.]

Pollen grains germinate on the stigma, and the pollen tube grows down the style, carrying two male gametes. The pollen tube enters the embryo sac through a synergid.

[Diagram 2: Show a pollen grain germinating on the stigma, the pollen tube growing down the style, and entering the embryo sac. Show the two male gametes within the pollen tube.]

One male gamete fuses with the egg cell to form the diploid zygote (syngamy). The other male gamete fuses with the two polar nuclei to form the triploid primary endosperm nucleus (PEN) (triple fusion).

[Diagram 3: Show the fusion of one male gamete with the egg cell to form the zygote and the fusion of the other male gamete with the polar nuclei to form the PEN. Clearly label all structures.]

The zygote develops into the embryo, and the PEN develops into the endosperm, which nourishes the developing embryo.  This double fertilization event is characteristic of angiosperms and ensures that endosperm development is synchronized with embryo development.`,
                    marks: '5',
                    type: 'long'
                }
            ,
                {
                    id: 'q22',
                    
                    number: '14',
                    text: `Why is meiosis essential at the time of sporogenesis in angiosperms? Explain the process of development of the male gametophyte in angiosperms with suitable diagrams.`,
                    answer: `Meiosis is essential during sporogenesis in angiosperms to reduce the chromosome number from diploid (2n) to haploid (n) in the spores. This ensures that after fertilization, the zygote will have the correct diploid chromosome number, maintaining the species' chromosome count across generations.

The development of the male gametophyte (pollen grain) in angiosperms begins with a microspore mother cell (MMC) undergoing meiosis to produce four haploid microspores. Each microspore is uninucleate.  A microspore undergoes mitosis to form a two-celled pollen grain consisting of a generative cell and a vegetative cell.  The generative cell is smaller and is enclosed within the larger vegetative cell. [Diagram showing a microspore mother cell undergoing meiosis to produce four haploid microspores, followed by a microspore developing into a two-celled pollen grain with a generative and vegetative cell should be included here.  The diagram should clearly label the MMC, microspores, generative cell, and vegetative cell].  The pollen grain wall develops two layers: the exine (outer, hard layer) and the intine (inner, thin and delicate layer).  The exine has apertures called germ pores.  The pollen grain is now mature and represents the male gametophyte.  In some angiosperms, the generative cell divides mitotically to form two male gametes (sperm cells) before pollen release, while in others, this division occurs after pollen lands on the stigma. [Diagram showing a mature pollen grain with its two layers (exine and intine) and germ pores should be included here.  The generative cell and vegetative cell should be clearly labeled].`,
                    marks: '5',
                    type: 'long'
                }
            ,
                {
                    id: 'q23',
                    
                    number: '15',
                    text: `What is genetic engineering? Describe the major steps of gene cloning technology.`,
                    answer: `Genetic engineering is the process of artificially manipulating genes within an organism to alter its characteristics.  It involves the use of recombinant DNA technology to introduce, delete, or modify specific genes.  Gene cloning, a central technique in genetic engineering, involves several major steps:  Firstly, the desired gene is isolated from the source organism using restriction enzymes which cut DNA at specific sequences.  Secondly, this gene is inserted into a vector, usually a plasmid, which acts as a carrier.  This is facilitated by the same restriction enzymes and DNA ligase, which joins the gene and plasmid.  Thirdly, the recombinant vector is introduced into a host organism, often bacteria, through transformation.  Fourthly, the transformed host cells are selected and grown, allowing for the replication of the cloned gene and the production of the desired protein. Finally, the cloned gene and its product are purified and analyzed.  For example, the production of human insulin using *E. coli* bacteria involves cloning the human insulin gene into a plasmid, transforming *E. coli* with the recombinant plasmid, and then harvesting the insulin produced by the bacteria.`,
                    marks: '5',
                    type: 'long'
                }
            ,
                {
                    id: 'q24',
                    
                    number: '15',
                    text: `Write an account of biotechnological applications in medicine.`,
                    answer: `Biotechnology offers numerous applications in medicine.  One significant area is in the production of therapeutic proteins like insulin for diabetics, human growth hormone for growth disorders, and blood clotting factors for hemophiliacs. These proteins are produced using recombinant DNA technology, where the gene for the desired protein is inserted into a suitable host organism (like bacteria or yeast) for large-scale production.  Furthermore, biotechnology plays a crucial role in developing diagnostic tools.  Examples include ELISA (Enzyme-Linked Immunosorbent Assay) for detecting antibodies or antigens in blood samples, and PCR (Polymerase Chain Reaction) for amplifying specific DNA sequences to diagnose infectious diseases like HIV or tuberculosis. Gene therapy, another application, aims to correct genetic defects by introducing functional genes into cells.  Finally, the development of new drugs and vaccines is significantly aided by biotechnological techniques, allowing for faster and more efficient drug discovery and development processes.  For example, monoclonal antibodies, produced using hybridoma technology, are used in targeted cancer therapies.`,
                    marks: '5',
                    type: 'long'
                }
            
            ]
        ,
            'part-ii-(zoology)': [
                
                {
                    id: 'q25',
                    
                    number: '1',
                    text: `Fill in the blanks: (any two)
(a) The anterior part of a sperm is called _______.
(b) Archaeopteryx is a connecting link between reptiles and _______.
(c) The genetic constitution of an organism is called _______.
(d) Cancer-causing viruses are known as _______.`,
                    answer: `(a) acrosome
(b) birds
(c) genotype
(d) oncogenic viruses`,
                    marks: '2',
                    type: 'short'
                }
            ,
                {
                    id: 'q26',
                    
                    number: '2',
                    text: `Answer any two:
(a) What is interspecific hybridization?
(b) What are restriction enzymes?
(c) What is the first infective stage of the malarial parasite in man?
(d) What is ex-situ conservation?`,
                    answer: `(a) Interspecific hybridization is the crossing of two different species to produce a hybrid offspring.  This process is often used in plant breeding to combine desirable traits from different species.

(b) Restriction enzymes are molecular scissors that cut DNA at specific recognition sequences. They are crucial tools in genetic engineering and biotechnology, used for creating recombinant DNA molecules.

(c) The first infective stage of the malarial parasite in humans is the sporozoite.  These are injected into the human bloodstream by the bite of an infected female Anopheles mosquito.`,
                    marks: '2',
                    type: 'short'
                }
            ,
                {
                    id: 'q27',
                    
                    number: '3',
                    text: `Answer any four:
(a) What is the significance of crossing over?
(b) Write briefly on haemophilia.
(c) What do you mean by adaptive radiation?
(d) Write the various components of the immune system.
(e) Write the various causes of water pollution.
(f) What are the factors of population growth?`,
                    answer: `(a) Crossing over is the exchange of genetic material between homologous chromosomes during meiosis.  It leads to genetic recombination, creating new combinations of alleles and increasing genetic variation within a population. This variation is crucial for evolution and adaptation.

(b) Haemophilia is a sex-linked recessive genetic disorder characterized by the inability of blood to clot properly.  It is caused by a mutation in genes coding for clotting factors, primarily factor VIII or IX. This leads to prolonged bleeding even from minor injuries.  It is more common in males as the gene is located on the X chromosome.

(c) Adaptive radiation is the process of evolution where a single ancestral species diversifies into multiple species, each adapted to a different ecological niche. This often occurs when a species colonizes a new environment with diverse habitats or following a mass extinction event.  Darwin's finches in the Galapagos Islands are a classic example, with different beak shapes adapted to various food sources.

(d) The immune system comprises various components working together to defend the body against pathogens. These include: (i) Physical barriers like skin and mucous membranes; (ii) Innate immune system components such as phagocytes (macrophages and neutrophils) and natural killer cells; (iii) Adaptive immune system components including lymphocytes (B cells and T cells) that produce antibodies and cell-mediated immunity respectively.

(e) Water pollution arises from various sources.  These include: (i) Sewage and domestic waste, introducing pathogens and organic matter; (ii) Industrial effluents containing heavy metals, chemicals, and toxins; (iii) Agricultural runoff carrying fertilizers and pesticides; (iv) Oil spills from tankers and offshore drilling; (v) Plastic waste and other non-biodegradable materials.

(f) Population growth is influenced by several factors.  These include: (i) Birth rate (natality): the number of births per unit population per unit time; (ii) Death rate (mortality): the number of deaths per unit population per unit time; (iii) Immigration: the movement of individuals into a population; (iv) Emigration: the movement of individuals out of a population.  The overall growth rate is determined by the balance between these factors.`,
                    marks: '8',
                    type: 'long'
                }
            ,
                {
                    id: 'q28',
                    
                    number: '4',
                    text: `Write the differences between: (any two)
(a) Parturition and lactation
(b) Down's syndrome and Klinefelter's syndrome.
(c) Vaccination and immunization
(d) Convergent evolution and divergent evolution`,
                    answer: `(b) Down's syndrome is a genetic disorder caused by trisomy of chromosome 21, resulting in characteristic physical features and intellectual disability.  Klinefelter's syndrome is a genetic disorder affecting males, caused by the presence of an extra X chromosome (XXY). This leads to underdeveloped testes, sterility, and other physical characteristics.  Down's syndrome is caused by nondisjunction during meiosis, while Klinefelter's syndrome arises from errors in sex chromosome segregation during gamete formation.

(d) Convergent evolution involves the independent evolution of similar traits in different species due to similar environmental pressures, while divergent evolution describes the process where closely related species evolve different traits due to adaptation to different environments.  For example, the wings of birds and bats are analogous structures resulting from convergent evolution, as they evolved independently for flight.  Darwin's finches illustrate divergent evolution, where a common ancestor gave rise to different species with varying beak shapes adapted to different food sources.`,
                    marks: '4',
                    type: 'long'
                }
            ,
                {
                    id: 'q29',
                    
                    number: '5',
                    text: `Draw a neat labelled diagram of a human sperm.`,
                    answer: `A human sperm is a tadpole-shaped cell consisting of a head, a neck, a middle piece, and a tail.  The head contains the acrosome, a cap-like structure covering the anterior part of the nucleus, which contains the paternal haploid genome. The neck connects the head to the middle piece, which houses numerous mitochondria providing energy for movement. The tail, or flagellum, facilitates sperm motility.`,
                    marks: '3',
                    type: 'diagram'
                }
            ,
                {
                    id: 'q30',
                    
                    number: '5',
                    text: `Diagrammatically express the Watson-Crick semiconservative model of DNA replication.`,
                    answer: `The Watson-Crick model proposes semiconservative replication where each parental DNA strand acts as a template for the synthesis of a new complementary strand.  This results in two DNA molecules, each with one parental and one newly synthesized strand.  A diagram showing a parental DNA molecule (with strands labelled as parental 1 and parental 2) unwinding, followed by the synthesis of new complementary strands (labelled as new 1 and new 2) on each parental strand, forming two identical DNA molecules, each with one parental and one new strand, would accurately represent this.`,
                    marks: '3',
                    type: 'diagram'
                }
            ,
                {
                    id: 'q31',
                    
                    number: '6',
                    text: `What are sexually transmitted diseases? Write about various types of preventive measures.`,
                    answer: `Sexually transmitted diseases (STDs), also known as sexually transmitted infections (STIs), are infections that are primarily spread through sexual contact.  These include bacterial infections like gonorrhoea and syphilis, viral infections like HIV and genital herpes, and other infections like trichomoniasis.  Preventive measures include abstinence, mutual monogamy with a partner who has been tested and is free from STDs, consistent and correct use of condoms during sexual activity, and regular screening and testing for STDs.  Avoiding multiple partners and getting vaccinated against preventable STDs like Hepatitis B are also crucial.`,
                    marks: '3',
                    type: 'long'
                }
            ,
                {
                    id: 'q32',
                    
                    number: '6',
                    text: `Write about the various methods of cancer detection and diagnosis.`,
                    answer: `Cancer detection and diagnosis involve several methods.  Biopsy, where a tissue sample is examined under a microscope for cancerous cells, is a crucial technique.  Imaging techniques like X-rays, CT scans, MRI, and ultrasound help visualize tumors and assess their size and location.  Blood tests, such as checking for tumor markers (specific substances produced by cancer cells), can also aid in diagnosis.  Further investigations may include endoscopy (visual examination of internal organs) and other specialized tests depending on the suspected cancer type and location.`,
                    marks: '3',
                    type: 'long'
                }
            ,
                {
                    id: 'q33',
                    
                    number: '7',
                    text: `Describe pedigree analysis.`,
                    answer: `Pedigree analysis is a system used to study inheritance patterns of traits in human families.  It involves constructing a family tree showing the inheritance of a particular trait or disease across generations.  Symbols are used to represent individuals (squares for males, circles for females) and their relationships, with shaded symbols indicating individuals expressing the trait.  Analysis of the pedigree helps determine whether the trait is dominant or recessive, autosomal or sex-linked, and its mode of inheritance.  For example, a recessive trait will skip generations, while a dominant trait will appear in every generation.`,
                    marks: '3',
                    type: 'long'
                }
            ,
                {
                    id: 'q34',
                    
                    number: '7',
                    text: `Describe the greenhouse effect.`,
                    answer: `The greenhouse effect is a natural process that warms the Earth's surface.  When the Sun's energy reaches the Earth's atmosphere, some of it is reflected back to space and the rest is absorbed and re-radiated by greenhouse gases like carbon dioxide, methane, nitrous oxide, and water vapor.  These gases trap the heat, preventing it from escaping back into space, thus keeping the Earth warm enough to support life.  However, human activities have increased the concentration of these gases, leading to enhanced greenhouse effect and global warming.`,
                    marks: '3',
                    type: 'long'
                }
            ,
                {
                    id: 'q35',
                    
                    number: '8',
                    text: `Describe Mendel's laws of inheritance.`,
                    answer: `Mendel's laws of inheritance explain the patterns of inheritance observed in pea plants.  The Law of Dominance states that when parents with contrasting traits are crossed, the offspring (F1 generation) will exhibit only the dominant trait.  The recessive trait is masked. For example, crossing a tall (TT) and dwarf (tt) pea plant results in all tall (Tt) offspring. The Law of Segregation states that during gamete formation, the alleles for each trait separate, so each gamete carries only one allele for each trait.  This is evident in the F2 generation (Tt x Tt), where both tall and dwarf plants reappear in a 3:1 ratio. The Law of Independent Assortment states that during gamete formation, the alleles for different traits segregate independently of each other. This means that the inheritance of one trait doesn't affect the inheritance of another. For example, the inheritance of seed colour is independent of the inheritance of plant height.`,
                    marks: '5',
                    type: 'long'
                }
            ,
                {
                    id: 'q36',
                    
                    number: '8',
                    text: `“DNA is a genetic material”, explain the statement with the help of the Alfred Hershey and Martha Chase experiment.`,
                    answer: `DNA is the genetic material, meaning it carries the hereditary information passed from one generation to the next.  The Hershey-Chase experiment provided strong evidence for this.  They used bacteriophages (viruses that infect bacteria), specifically T2 bacteriophages, which are composed of DNA and protein.  They labelled the protein coat of some phages with radioactive sulfur (³⁵S) and the DNA of others with radioactive phosphorus (³²P).  These labelled phages were then allowed to infect *E. coli* bacteria. After infection, the bacterial cells were blended to separate the phage ghosts (empty protein coats) from the infected bacteria.  They found that ³²P (DNA) was present inside the bacteria, while ³⁵S (protein) remained outside. This demonstrated that DNA, not protein, entered the bacterial cells and directed the production of new phages. This conclusively proved that DNA is the genetic material.`,
                    marks: '5',
                    type: 'long'
                }
            ,
                {
                    id: 'q37',
                    
                    number: '9',
                    text: `Describe the process of the flow of energy in different trophic levels of an ecosystem.`,
                    answer: `The flow of energy in an ecosystem is unidirectional, following the path of a food chain.  It starts with the producers (plants) which capture solar energy through photosynthesis and convert it into chemical energy stored in organic molecules.  Herbivores (primary consumers) obtain energy by consuming plants, and a portion of this energy is assimilated into their biomass.  Carnivores (secondary and tertiary consumers) then feed on herbivores and other carnivores, respectively, transferring energy up the trophic levels.  At each trophic level, a significant amount of energy is lost as heat through respiration and other metabolic processes.  Only about 10% of the energy available at one trophic level is transferred to the next, a concept known as the 10% law of energy transfer.  This explains why food chains are usually short, with only a few trophic levels.  For example, in a grassland ecosystem, energy flows from grass (producer) to grasshoppers (primary consumer) to frogs (secondary consumer) to snakes (tertiary consumer).  The energy ultimately dissipates as heat into the environment.`,
                    marks: '5',
                    type: 'long'
                }
            ,
                {
                    id: 'q38',
                    
                    number: '9',
                    text: `What is an ecological pyramid? Explain different types of ecological pyramids with diagrams.`,
                    answer: `An ecological pyramid is a graphical representation of the number, biomass, or energy of organisms at each trophic level in a food chain.  There are three main types: Pyramid of numbers, Pyramid of biomass, and Pyramid of energy.  A pyramid of numbers shows the number of organisms at each trophic level.  It can be upright (e.g., grassland ecosystem) or inverted (e.g., a tree ecosystem where one large tree supports many insects). A pyramid of biomass represents the total dry weight of organisms at each trophic level.  It is usually upright, but can be inverted in some aquatic ecosystems due to rapid reproduction of phytoplankton.  A pyramid of energy depicts the flow of energy through different trophic levels.  It is always upright because energy transfer is never 100% efficient, with only about 10% of energy being transferred to the next trophic level (10% law).  This loss is due to respiration, excretion, and other metabolic processes.  Diagrams showing upright and inverted pyramids of numbers and biomass would be included here (Note:  Diagrams cannot be created in this text-based format.  The student should draw these diagrams, showing a clear representation of each pyramid type with appropriate labels for trophic levels).`,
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
          <h1>Biology PYQ Solutions - 2019</h1>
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

export default ExamSolutions1912Bio;
