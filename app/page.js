"use client";

import { motion, useReducedMotion } from "framer-motion";

function useReveal() {
  const reduce = useReducedMotion();
  if (reduce) return { initial: false };
  // Y-only motion so content stays readable if IntersectionObserver never fires
  // (hash jumps, overflow ancestors, or reduced browser environments).
  return {
    initial: { y: 20 },
    whileInView: { y: 0 },
    viewport: { once: true, amount: 0.01, margin: "0px 0px 80px 0px" },
    transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] }
  };
}

const topics = [
  "Temporal and evolving information retrieval",
  "Retrieval and ranking over changing collections",
  "Evolving queries, information needs, and relevance",
  "Continual, incremental, and lifelong retrieval",
  "Online and continual learning to rank",
  "Temporal and continual recommender systems",
  "Evolving user models, preferences, and personalization",
  "Session-based and sequential information access",
  "User-system feedback loops and behavioral dynamics",
  "Adaptation under distribution, preference, and concept drift",
  "Dynamic knowledge graphs and knowledge-enhanced retrieval",
  "RAG over evolving corpora and knowledge sources",
  "Updating, memory, and forgetting in generative information-access systems",
  "Longitudinal and temporal evaluation protocols",
  "Datasets, benchmarks, and simulation environments for evolving information access",
  "Robustness, stability, and catastrophic forgetting in retrieval and recommendation",
  "Fairness, exposure, popularity, diversity, and multi-stakeholder outcomes over time",
  "Transparency, accountability, and user agency in adaptive information-access systems"
];

const submissions = [
  ["Full papers", "6 pages", "Original research with a clear contribution, detailed methodology, repeatable experiments, and comparison with the state of the art."],
  ["Reproducibility papers", "6 pages", "Replications or reproductions of prior work, including studies that test established methods in new domains, datasets, or evaluation settings."],
  ["Short papers", "4 pages", "Novel and thought-provoking ideas, early results, and innovative applications relevant to evolving information access."],
  ["Position papers", "3 pages", "New perspectives, research visions, open challenges, or experience reports connected to the workshop themes."]
];

const programmeCommittee = [
  { name: "Alessandro Francesco Maria Martina", affiliation: "University of Bari Aldo Moro / University of Pisa, Italy" },
  { name: "Alessandro Petruzzelli", affiliation: "University of Bari Aldo Moro, Italy" },
  { name: "Allegra De Filippo", affiliation: "University of Bologna, Italy" },
  { name: "Angelo Geninatti Cossatin", affiliation: "University of Turin, Italy" },
  { name: "Bianca Maria Deconcini", affiliation: "University of Turin, Italy" },
  { name: "Fabio Ferrero", affiliation: "University of Turin, Italy" },
  { name: "Laurentiu Jr Marius Zaharia", affiliation: "University of Turin, Italy" },
  { name: "Ludovico Boratto", affiliation: "University of Cagliari, Italy" },
  { name: "Marco de Gemmis", affiliation: "University of Bari Aldo Moro, Italy" },
  { name: "Marco Polignano", affiliation: "University of Bari Aldo Moro, Italy" },
  { name: "Noemi Mauro", affiliation: "University of Turin, Italy" }
];

const organisers = [
  { name: "Het Darshan Mehta", affiliation: "Otto von Guericke University Magdeburg, Germany", image: "het.jpeg", url: "https://hetmehta.eu", bio: "PhD researcher working on fair and responsible AI, recommender systems, graph-based and knowledge-aware recommendation, and algorithmic fairness. He coordinates submissions, reviewer communication, the workshop website, and overall organisation." },
  { name: "Giulia Coucourde", affiliation: "University of Turin, Italy", image: "giulia-coucourde.jpeg", url: "https://dott-informatica.campusnet.unito.it/do/studenti.pl/Show?_id=802321", bio: "PhD researcher in Computer Science whose work focuses on user modelling, personalisation, lifelong learning, knowledge graphs, and large language models. Her doctoral research investigates dynamic and interpretable user knowledge representations that evolve through continuing interaction. She contributes expertise in continual user modelling, knowledge-aware adaptation, LLM-KG integration, and longitudinal evaluation." },
  { name: "Erasmo Purificato", affiliation: "European Commission, Joint Research Centre, Ispra, Italy", image: "erasmo.webp", url: "https://erasmopurif.com", bio: "Scientific Project Officer at the European Centre for Algorithmic Transparency. His research covers trustworthy algorithmic systems, algorithmic fairness, responsible AI, and user modelling. He supports the scientific programme, reviewer recruitment, and discussion sessions." },
  { name: "Federica Cena", affiliation: "University of Turin, Italy", image: "federica-cena.jpeg", url: "https://www.didattica-cps.unito.it/do/docenti.pl/Alias?federica.cena#tab-profilo", bio: "Associate Professor working at the intersection of artificial intelligence, user modelling, personalisation, and human-computer interaction, with particular attention to adaptive systems, diverse user needs, inclusive information access, and longitudinal user-centred evaluation." },
  { name: "Ernesto William De Luca", affiliation: "Otto von Guericke University Magdeburg, Germany", image: "ernesto.webp", url: "https://ernestodeluca.eu", bio: "Professor whose research spans information retrieval, recommender systems, machine learning, user modelling, natural language processing, semantic technologies, and human-centred AI. He contributes extensive experience in workshop organisation and community building." }
];

function Label({ n, children }) {
  return <div className="label"><span>{n}</span>{children}</div>;
}

export default function Home() {
  const base = process.env.NEXT_PUBLIC_BASE_PATH || "";
  const reveal = useReveal();

  return <main>
    <nav>
      <a className="wordmark" href="#top">EvolveIR <span>2027</span></a>
      <div className="navlinks"><a href="#about">About</a><a href="#topics">Topics</a><a href="#submit">Call for papers</a><a href="#keynote">Keynote speaker</a><a href="#organisers">Organisers</a><a href="#committee">Committee</a></div>
      <a className="navdate" href="#submit">Submit</a>
    </nav>

    <header className="hero" id="top">
      <div className="heroimage" style={{ backgroundImage: `url(${base}/southampton-photo.webp)` }} aria-hidden="true" />
      <div className="meta"><span>25 March 2027</span><span>Southampton, United Kingdom</span></div>
      <motion.div className="title" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1 }}>
        <div className="heroheading"><img src={`${base}/evolveir-mark-white.png`} alt="EvolveIR logo" /><h1>EvolveIR <em>2027</em></h1></div>
        <div className="line"><i /><i /><i /></div>
      </motion.div>
      <div className="herofoot">
        <motion.div className="heroidentity" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2, duration: 0.7 }}><span className="workshopdate">25 March 2027</span><strong>1st International Workshop on Evolving Information Retrieval and Recommendation Systems</strong><a href="https://www.ecir2027.co.uk/" target="_blank" rel="noreferrer">At the 49th European Conference on Information Retrieval <b>ECIR 2027 ↗</b></a></motion.div>
        <motion.a initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4 }} href="#submit">Call for papers <b>↓</b></motion.a>
      </div>
    </header>

    <section className="about" id="about">
      <div className="sectionmark" aria-hidden="true">EvolveIR <em>2027</em></div>
      <Label n="01">About</Label>
      <motion.h2 {...reveal}>Information access<br />does not stand still.</motion.h2>
      <div className="twocol">
        <motion.p {...reveal}>Collections evolve, users and information needs shift, interactions accumulate, and models are updated. Yet these systems are often evaluated at isolated snapshots.</motion.p>
        <motion.p {...reveal}>EvolveIR brings together research on retrieval and recommendation under continuous change—and asks how effectiveness, robustness, diversity, exposure, and fairness evolve over time.</motion.p>
      </div>
      <motion.blockquote {...reveal}>How should information retrieval and recommendation systems adapt and be evaluated when users, information, interactions, knowledge, and models evolve?</motion.blockquote>
    </section>

    <section className="topics dark" id="topics">
      <Label n="02">Topics</Label>
      <motion.div className="sectionhead" {...reveal}><h2>Research across<br /><em>the whole timeline.</em></h2><p>We welcome methodological, empirical, resource, and position contributions.</p></motion.div>
      <motion.ul className="topicpoints" {...reveal}>{topics.map(topic => <li key={topic}>{topic}</li>)}</motion.ul>
    </section>

    <section className="submit" id="submit">
      <Label n="03">Call for papers</Label>
      <motion.div className="sectionhead" {...reveal}><h2>Submit your work.</h2><p>Choose the paper format that best fits your contribution to evolving information retrieval and recommendation.</p></motion.div>
      <div className="submissiongrid">{submissions.map(([name, length, description], i) => <motion.article key={name} {...reveal}><span>0{i + 1}</span><div><h3>{name}</h3><strong>{length} + references</strong><p>{description}</p></div></motion.article>)}</div>
      <motion.div className="submissionrules" {...reveal}>
        <div><span>Language</span><strong>English</strong></div><div><span>Format</span><strong>PDF · CEUR-ART</strong></div><div><span>Review</span><strong>Double-blind · 2 reviewers</strong></div><div><span>Presentation</span><strong>At least one author must attend</strong></div>
      </motion.div>
      <div className="submitactions"><a className="primarybutton" href="https://easychair.org/conferences/?conf=evolveir2027" target="_blank" rel="noreferrer">Submit your paper</a><span>Submissions are open via EasyChair.</span></div>
      <div className="submissiondetails">
        <img className="submissionlogo" src={`${base}/evolveir-logo-dark.png`} alt="EvolveIR 2027 logo" />
        <h3>Submission details</h3>
        <p>Submissions must be original and must not have been previously published or accepted for publication in substantially similar form in a peer-reviewed journal, conference, or workshop. Preprints deposited on arXiv or similar repositories are eligible.</p>
        <p>Authors should prepare their papers using the CEUR-ART one-column template (LaTeX or Word). Use the <a href="https://www.overleaf.com/latex/templates/template-for-submissions-to-ceur-workshop-proceedings-ceur-ws-dot-org/wqyfdgftmcfw" target="_blank" rel="noreferrer">Overleaf CEUR-ART template</a> or download the <a href="http://ceur-ws.org/Vol-XXX/CEURART.zip" target="_blank" rel="noreferrer">offline CEUR-ART package</a>. Further CEUR submission guidance is available at <a href="https://ceur-ws.org/HOWTOSUBMIT.html" target="_blank" rel="noreferrer">ceur-ws.org/HOWTOSUBMIT.html</a>.</p>
        <p>All submissions must be written in English and submitted as anonymised PDF files through <a href="https://easychair.org/conferences/?conf=evolveir2027" target="_blank" rel="noreferrer">EasyChair</a>.</p>
        <p>Submissions that are not properly anonymised, do not comply with the CEUR-ART template, or do not follow these guidelines may be rejected without review.</p>
        <p>Accepted papers are planned for publication in CEUR Workshop Proceedings, subject to the number of eligible contributions and CEUR publication requirements. Camera-ready formatting, licenses, and author agreements will be communicated after acceptance. Authors of selected papers may be invited to submit an extended version to a journal special issue.</p>
        <p>Accepted papers will have to be presented at the workshop by one of the authors in person, and at least one author for each accepted contribution will be required to register and attend.</p>
        <p>Authors, programme committee members, and organisers are expected to follow the <a href="https://www.acm.org/publications/policies/new-acm-policy-on-authorship" target="_blank" rel="noreferrer">ACM Policy on Authorship</a>, the <a href="https://www.acm.org/special-interest-groups/volunteer-resources/acm-conflict-of-interest-policy" target="_blank" rel="noreferrer">ACM Conflict of Interest Policy</a>, and the <a href="https://www.acm.org/code-of-ethics" target="_blank" rel="noreferrer">ACM Code of Ethics and Professional Conduct</a>.</p>
      </div>
      <motion.aside className="participate" {...reveal}><span>Participation</span><div><h3>Join the discussion.</h3><p>An accepted paper is not required to attend. ECIR participants interested in evolving retrieval, recommendation, user modelling, continual learning, RAG, and responsible information access are welcome.</p><div className="participatelinks"><a href="#submit">Read the call for papers ↑</a><a className="registerbutton" href="https://www.ecir2027.co.uk/registration" target="_blank" rel="noreferrer">Register here ↗</a></div></div></motion.aside>
    </section>

    <section className="dates" id="dates">
      <div className="sectionmark" aria-hidden="true">EvolveIR <em>2027</em></div>
      <Label n="04">Important dates</Label>
      <motion.h2 {...reveal}>Save the date.</motion.h2>
      <div className="datelist">
        <motion.div key="submission" {...reveal}><span>Paper submission</span><strong>17 January 2027</strong></motion.div>
        <motion.div key="notification" {...reveal}><span>Acceptance notification</span><strong>3 February 2027</strong></motion.div>
        <motion.div key="camera" {...reveal}><span>Camera-ready deadline</span><strong>To be announced</strong></motion.div>
        <motion.div {...reveal} className="confirmed"><span>Workshop</span><strong>25 March 2027</strong></motion.div>
      </div>
      <p>All paper deadlines are 23:59 Anywhere on Earth (AoE).</p>
    </section>

    <section className="keynote dark" id="keynote">
      <Label n="05">Keynote speakers</Label>
      <div className="keygrid">
        <motion.div className="speakerphoto" {...reveal}><img src={`${base}/people/ludovico.webp`} alt="Ludovico Boratto" /></motion.div>
        <motion.div {...reveal}><p className="overline">Confirmed invited keynote</p><h2>Ludovico<br /><em>Boratto</em></h2><p className="role">Associate Professor of Computer Science<br /><a href="https://www.unica.it/" target="_blank" rel="noreferrer">University of Cagliari, Italy ↗</a></p><p className="bio">Ludovico Boratto studies recommender systems and their impact on different stakeholders, considering both accuracy and beyond-accuracy evaluation. His work spans algorithmic fairness, responsible and multi-stakeholder recommendation, explainability, group recommendation, and the societal effects of personalised systems.</p><p className="bio">He has authored more than 100 papers, delivered talks and tutorials at international conferences and research centres, and co-authored the Springer book <em>Group Recommender Systems: An Introduction</em>. He serves on editorial boards across information processing, knowledge systems, and intelligent information systems, and is a member of ACM and IEEE.</p><div className="speakerfacts"><span><small>Research</small>Recommender systems · Fairness · Responsible AI</span><span><small>Experience</small>100+ research papers · International invited talks</span></div><div className="talktitle"><span>Keynote title</span><strong>To be announced</strong></div><div className="speakerlinks"><a href="https://www.ludovicoboratto.com/" target="_blank" rel="noreferrer">Website ↗</a><a href="https://www.ludovicoboratto.com/short-bio/" target="_blank" rel="noreferrer">Full biography ↗</a><a href="https://www.ludovicoboratto.com/publications/" target="_blank" rel="noreferrer">Publications ↗</a></div></motion.div>
      </div>
    </section>

    <section className="organisers" id="organisers">
      <Label n="06">Organisers</Label>
      <motion.h2 {...reveal}>The organising committee.</motion.h2>
      <div className="peoplecards">{organisers.map(({ name, affiliation, image, url, bio }) => <motion.article key={name} {...reveal}>{image ? <img src={`${base}/people/${image}`} alt={name} /> : <div className="photoplaceholder" role="img" aria-label={`Photograph of ${name} to be added`}><span>Photo</span><small>To be added</small></div>}<div><h3>{name}</h3><p className="affiliation">{affiliation}</p><p className="organiserbio">{bio}</p><a href={url} target="_blank" rel="noreferrer">View profile ↗</a></div></motion.article>)}</div>
    </section>

    <section className="committee" id="committee">
      <Label n="07">Programme committee</Label>
      <motion.h2 {...reveal}>Reviewers for EvolveIR 2027.</motion.h2>
      <motion.ul className="pclist" {...reveal}>{programmeCommittee.map(({ name, affiliation }) => (
        <li key={name}>
          <b className="pcname">{name}</b>
          <span className="pcaff"> — {affiliation}</span>
        </li>
      ))}</motion.ul>
    </section>

    <footer><div className="meta"><span>25 March 2027</span><span>Southampton, United Kingdom</span></div><h2>EvolveIR <em>2027</em></h2><div className="footerlinks"><a href="https://www.ecir2027.co.uk/" target="_blank" rel="noreferrer">ECIR 2027 ↗</a><a href="mailto:het.mehta@ovgu.de">Contact ↗</a><a href="https://commons.wikimedia.org/wiki/File:Town_quay_southampton_march_2025.JPG" target="_blank" rel="noreferrer">Photo: Geni · CC BY-SA 4.0 ↗</a></div></footer>
  </main>;
}
