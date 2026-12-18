import { Link, useParams } from "react-router";
import { projectPaths } from "../project-paths";

const town = "https://town-readiness-dashboard.vercel.app/";
const nutrition = "https://west-africa-nutrition-ranking-dashb.vercel.app/";
const tableau = "https://public.tableau.com/views/Nutrition-Library/Overview";
const nutritionRepo = "https://github.com/Hreneee/west-africa-nutrition-ranking";
const readLink = "underline underline-offset-4 transition-colors hover:text-primary";
const figures = "/project-figures/west-africa-nutrition/";

const projects = [
  {
    slug: projectPaths[0],
    title: "Renewable Energy Town Readiness Dashboard",
    affiliation: "Renewable Energy Long Island",
    dates: "May to August 2026",
    description: "A comparative dashboard examining clean energy and climate readiness across 15 Long Island municipalities.",
    tools: "HTML, CSS, JavaScript, Python, CSV",
    contribution: "I cleaned, validated, and organized roughly 1,400 populated data entries across 15 municipalities. I helped define readiness indicators and built an interactive dashboard so community members and local stakeholders could compare documented initiatives.",
    method: "I standardized survey responses and public records for comparison. The dashboard uses HTML, CSS, and JavaScript and is generated from editable CSV data with Python.",
    outcome: "The dashboard brings together evidence on local climate plans, renewable energy goals, and clean energy programs. These indicators describe documented initiatives and readiness. They do not measure actual clean energy utilization.",
    links: [["Open dashboard", town], ["Source code", "https://github.com/Hreneee/town-readiness-dashboard"]],
  },
  {
    slug: projectPaths[1],
    title: "Multi-Criteria Decision Analysis for Nutrition Prioritization in West Africa",
    affiliation: "Independent project",
    dates: "2026",
    description: "A data-driven decision-support model evaluating 834 foods using text mining and multi-criteria decision analysis.",
    tools: "Python, text mining, TOPSIS, Tableau",
    contribution: "I combined a food composition table with public health literature, built the ranking model in Python, and redesigned the interactive dashboard in Tableau.",
    method: "I mined PubMed literature for nutrient mentions, used those counts to weight nutritional criteria, and applied TOPSIS to 834 foods with complete data. I compared rankings under different weighting scenarios to see how sensitive they were to those choices.",
    outcome: "Iron received the strongest signal in the literature, and rankings changed under different weighting assumptions. The weights describe priorities in the literature. They do not establish clinical deficiency prevalence. The analysis also does not account for local prices, availability, or food consumption.",
    links: [["Open dashboard", nutrition], ["Open in Tableau Public", tableau], ["Writeup", "/documents/text-informed-nutritional-prioritization-west-africa.docx"], ["GitHub", nutritionRepo]],
  },
  {
    slug: projectPaths[2],
    title: "Data Envelopment Analysis for Nutritional Efficiency",
    affiliation: "Stony Brook University",
    dates: "January to August 2026",
    description: "An optimization project comparing the nutritional efficiency of more than 1,000 foods across approximately 25 food groups.",
    tools: "Python, Excel, OpenSolver, VBA",
    contribution: "I built the analysis in Python using USDA nutrition data and moved the early spreadsheet models into a reusable workflow that could solve the models across food groups.",
    method: "I used data envelopment analysis (DEA) to compare foods within a group by considering beneficial nutrients alongside dietary risk factors. I worked with binary and continuous models and examined how the assumptions affected relative efficiency scores.",
    outcome: "Binary and continuous models produced different scores and rankings. I traced anomalous results back to nutrient selection and model constraints. Scores are relative to the foods and criteria being compared.",
    links: [],
  },
];

function ProjectVisual({ slug }: { slug: string }) {
  if (slug === projectPaths[0]) {
    return (
      <figure className="space-y-4 border border-black/20 bg-neutral-50 p-5">
        <figcaption className="font-serif text-xl">Documented municipal initiatives</figcaption>
        {[["Climate Smart Communities participants", 14], ["Renewable energy goals", 10], ["Climate action plans", 8]].map(([label, count]) => (
          <div key={label}>
            <div className="mb-1 flex justify-between gap-3 text-sm"><span>{label}</span><span>{count}/15</span></div>
            <div className="h-1.5 bg-neutral-200" aria-hidden="true">
              <div className="h-full bg-secondary" style={{ width: `${Number(count) / 15 * 100}%` }} />
            </div>
          </div>
        ))}
      </figure>
    );
  }

  if (slug === projectPaths[1]) {
    return <img className="w-full border border-black/20" src={figures + "figure-1-abstract-support-counts.png"} alt="Bar chart of supporting public health abstracts by nutrient, with iron receiving the most support." loading="lazy" />;
  }

  return null;
}

export function ProjectGallery() {
  return (
    <section className="space-y-8 pb-16">
      <h2 className="inline-block border-b border-black pb-2 text-xl">Selected Projects</h2>
      <div className="grid gap-x-10 gap-y-8 md:grid-cols-2 xl:grid-cols-3">
        {projects.map(project => (
          <article key={project.slug} className="space-y-3 border-t border-black pt-5">
            <Link className={readLink} to={`/projects/${project.slug}/`}>
              <h3 className="font-serif text-2xl italic">{project.title} <span aria-hidden="true">→</span></h3>
            </Link>
            <p className="text-neutral-700">{project.description}</p>
            <p className="text-sm text-neutral-700">{project.tools}</p>
            <ProjectVisual slug={project.slug} />
          </article>
        ))}
      </div>
    </section>
  );
}

export function CaseStudy() {
  const { slug } = useParams();
  const index = projects.findIndex(project => project.slug === slug);
  const project = projects[index];
  const previous = projects[index - 1];
  const next = projects[index + 1];

  if (!project) return <Link className={readLink} to="/projects/">Back to Projects</Link>;

  return (
    <article className="max-w-5xl space-y-8 pb-16">
      <Link className={readLink} to="/projects/">Back to Projects</Link>
      <header className="space-y-2 border-b border-black pb-5">
        <h2 className="font-serif text-4xl italic">{project.title}</h2>
        <p className="text-neutral-700">{project.affiliation}</p>
        <p className="text-sm text-neutral-700">{project.dates}</p>
      </header>
      {slug === projectPaths[1] && (
        <figure className="space-y-2">
          <iframe className="h-[70vh] min-h-[28rem] w-full border border-black/20" title="West Africa nutrition dashboard in Tableau" src={tableau + "?:showVizHome=no&:embed=yes"} loading="lazy" />
          <figcaption><a href={tableau} className={readLink}>Open the full dashboard in Tableau Public</a></figcaption>
        </figure>
      )}
      <ProjectVisual slug={project.slug} />
      {slug === projectPaths[0] && (
        <figure className="space-y-2">
          <iframe className="h-[70vh] min-h-[28rem] w-full border border-black/20" title="Town Readiness Assessment dashboard" src={town} loading="lazy" />
          <figcaption><a className={readLink} href={town}>Open the full town readiness dashboard</a></figcaption>
        </figure>
      )}
      <div className="max-w-[75ch] space-y-6">
        {[
          ["Overview", project.description],
          ["My contributions", project.contribution],
          ["Data, methods, and tools", project.method],
          ["Outcomes and limitations", project.outcome],
        ].map(([heading, body]) => (
          <section key={heading} className="space-y-2">
            <h3 className="font-serif text-2xl italic">{heading}</h3>
            <p className="text-neutral-700">{body}</p>
          </section>
        ))}
        {project.links.length > 0 && (
          <section className="space-y-2">
            <h3 className="font-serif text-2xl italic">Deliverables</h3>
            <ul className="flex flex-wrap gap-4">
              {project.links.map(([label, href]) => <li key={href}><a className={readLink} href={href}>{label}</a></li>)}
            </ul>
          </section>
        )}
      </div>
      <nav aria-label="Case studies" className="grid grid-cols-2 gap-4 border-t border-black pt-5">
        <div>{previous && <Link className={readLink} to={`/projects/${previous.slug}/`}>Previous project<span className="sr-only">: {previous.title}</span></Link>}</div>
        <div className="text-right">{next && <Link className={readLink} to={`/projects/${next.slug}/`}>Next project<span className="sr-only">: {next.title}</span></Link>}</div>
      </nav>
    </article>
  );
}
