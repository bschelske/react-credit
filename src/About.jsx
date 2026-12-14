// Reference content shown below the generator. Role definitions are from
// CRediT (https://credit.niso.org/), © NISO, CC BY 4.0.

const roles = [
  ['Conceptualization', 'Ideas; formulation or evolution of overarching research goals and aims.'],
  ['Data curation', 'Management activities to annotate (produce metadata), scrub data and maintain research data (including software code, where it is necessary for interpreting the data itself) for initial use and later re-use.'],
  ['Formal analysis', 'Application of statistical, mathematical, computational, or other formal techniques to analyze or synthesize study data.'],
  ['Funding acquisition', 'Acquisition of the financial support for the project leading to this publication.'],
  ['Investigation', 'Conducting a research and investigation process, specifically performing the experiments, or data/evidence collection.'],
  ['Methodology', 'Development or design of methodology; creation of models.'],
  ['Project administration', 'Management and coordination responsibility for the research activity planning and execution.'],
  ['Resources', 'Provision of study materials, reagents, materials, patients, laboratory samples, animals, instrumentation, computing resources, or other analysis tools.'],
  ['Software', 'Programming, software development; designing computer programs; implementation of the computer code and supporting algorithms; testing of existing code components.'],
  ['Supervision', 'Oversight and leadership responsibility for the research activity planning and execution, including mentorship external to the core team.'],
  ['Validation', 'Verification, whether as a part of the activity or separate, of the overall replication/reproducibility of results/experiments and other research outputs.'],
  ['Visualization', 'Preparation, creation and/or presentation of the published work, specifically visualization/data presentation.'],
  ['Writing – original draft', 'Preparation, creation and/or presentation of the published work, specifically writing the initial draft (including substantive translation).'],
  ['Writing – review & editing', 'Preparation, creation and/or presentation of the published work by those from the original research group, specifically critical review, commentary or revision – including pre- or post-publication stages.'],
];

const faq = [
  ['What is a CRediT author statement?',
    'A CRediT author statement (also called a CRediT authorship contribution statement) lists what each author did on a paper, using the 14 roles of the Contributor Role Taxonomy. Each author is named, followed by their roles.'],
  ['Which journals ask for one?',
    'Many publishers, including Elsevier, Cell Press and PLOS, ask for a CRediT statement at submission. Check your journal’s author guidelines for the exact heading and format.'],
  ['Where does the statement go in my manuscript?',
    'Usually in its own short section, often titled “CRediT authorship contribution statement” or “Author contributions”, near the acknowledgements. Some submission systems ask you to enter roles in a form instead.'],
  ['Can an author have more than one role?',
    'Yes. An author can hold any number of roles, and several authors can share the same role. Some journals also ask you to mark the degree of contribution (lead, equal or supporting); add that by hand after copying.'],
  ['Does having a CRediT role make someone an author?',
    'No. CRediT describes contributions; it does not decide authorship. Who qualifies as an author is set by your journal’s policy. Contributors who are not authors are usually thanked in the acknowledgements.'],
];

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faq.map(([q, a]) => ({
    '@type': 'Question',
    name: q,
    acceptedAnswer: { '@type': 'Answer', text: a },
  })),
};

function About() {
  return (
    <section className="about">
      <h2>How to write a CRediT author statement</h2>
      <ol className="steps">
        <li>Add every contributor in the order they appear on the paper.</li>
        <li>Select each person and click the roles they performed.</li>
        <li>Copy the output and paste it into your manuscript or submission form.</li>
      </ol>

      <h2>Example CRediT author statement</h2>
      <p className="example">
        <b>Jane Smith</b>: Conceptualization, Methodology, Writing – original draft.{' '}
        <b>Wei Chen</b>: Investigation, Formal analysis, Visualization.{' '}
        <b>Maria Garcia</b>: Supervision, Funding acquisition, Writing – review &amp; editing.
      </p>

      <h2>The 14 CRediT roles</h2>
      <dl>
        {roles.map(([name, definition]) => (
          <div key={name}>
            <dt>{name}</dt>
            <dd>{definition}</dd>
          </div>
        ))}
      </dl>

      <h2>Frequently asked questions</h2>
      {faq.map(([q, a]) => (
        <div key={q}>
          <h3>{q}</h3>
          <p>{a}</p>
        </div>
      ))}

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
    </section>
  );
}

export default About;
