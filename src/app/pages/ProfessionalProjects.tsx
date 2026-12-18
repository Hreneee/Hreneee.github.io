import { Link, useParams } from "react-router";
import { useEffect, useRef, useState } from "react";
import { Code2, FileSpreadsheet, ListOrdered, Search } from "lucide-react";
import { projectPaths } from "../project-paths";

const town = "https://town-readiness-dashboard.vercel.app/";
const tableau = "https://public.tableau.com/views/Nutrition-Library/Overview";
const nutritionRepo = "https://github.com/Hreneee/west-africa-nutrition-ranking";
const readLink = "underline underline-offset-4 transition-colors hover:text-primary";
const toolLogos: Record<string, string> = {
  HTML: "/skill-icons/html5.svg",
  CSS: "/skill-icons/css3.svg",
  JavaScript: "/skill-icons/javascript.svg",
  Python: "/skill-icons/python.svg",
  Tableau: "/skill-icons/tableau.svg",
  Excel: "/skill-icons/microsoftexcel.svg",
  VBA: "/skill-icons/visualbasic.svg",
};
const toolSymbols: Record<string, typeof Code2> = {
  OpenSolver: FileSpreadsheet,
  TOPSIS: ListOrdered,
  "Text mining": Search,
};

function ToolList({ tools }: { tools: string[] }) {
  return (
    <ul className="flex flex-wrap gap-x-5 gap-y-3 pt-3 text-sm text-neutral-700" aria-label="Tools and methods">
      {tools.map(tool => {
        const logo = toolLogos[tool];
        const Symbol = toolSymbols[tool] ?? Code2;
        return (
          <li key={tool} className="inline-flex items-center gap-2 whitespace-nowrap">
            <span className="grid size-8 shrink-0 place-items-center bg-neutral-100">
              {logo ? <img className="size-5" src={logo} alt="" /> : <Symbol className="size-5 text-secondary" aria-hidden="true" strokeWidth={1.6} />}
            </span>
            {tool}
          </li>
        );
      })}
    </ul>
  );
}

const projects = [
  {
    slug: projectPaths[0],
    title: "Renewable Energy Town Readiness Dashboard",
    description: (
      <>
        Municipalities across Long Island have been making strides toward a cleaner energy future, but information about these efforts is often scattered across government websites, reports, and planning documents. As part of a <a className={readLink} href="https://www.nyserda.ny.gov/">NYSERDA</a>-backed pilot, I developed an interactive dashboard consolidating approximately 1,500 records across 15 municipalities, allowing community members and local stakeholders to explore and compare their clean energy initiatives.
      </>
    ),
    tools: ["HTML", "CSS", "JavaScript", "Python"],
    dashboardLink: { label: "Open dashboard", href: town },
    findings: [
      { value: "11 of 15", label: "Long Island municipalities had documented greenhouse gas inventories" },
      { value: "8 of 15", label: "Long Island municipalities had a formal climate action plan" },
      { value: "50%", label: "Of municipalities with large-scale solar projects lacked community-wide renewable energy goals" },
    ],
    method: "I collected, cleaned, and standardized data from surveys and publicly available records and helped establish indicators for assessing municipal readiness. I built the dashboard using HTML, CSS, and JavaScript, with a Python-based workflow that allows the underlying data to be updated through CSV files.",
    outcome: [
      "The assessment revealed opportunities to build upon existing municipal clean energy initiatives. While 11 of the 15 municipalities had documented greenhouse gas inventories, only eight had formal climate action plans. Additionally, half of the municipalities with large-scale solar projects lacked community-wide renewable energy goals. These findings suggest opportunities to translate existing emissions assessments and infrastructure investments into longer-term municipal energy strategies.",
      "Published on Renewable Energy Long Island's website, the dashboard helps local stakeholders identify these gaps, prioritize areas for further development, and explore approaches adopted by neighboring municipalities.",
    ],
    links: [["GitHub Repo", "https://github.com/Hreneee/town-readiness-dashboard"]],
  },
  {
    slug: projectPaths[1],
    title: "Nutrition Prioritization in West Africa",
    description: "While conducting my research on nutritional efficiency, I began to wonder how food selection might change when considering the nutritional needs of a particular population. I developed a multi-criteria decision model to evaluate foods against nutrient priorities identified in West African public health literature, exploring how the resulting rankings could inform food selection for nutrition programs, such as school meal initiatives.",
    tools: ["Python", "Text mining", "TOPSIS", "Tableau"],
    dashboardLink: { label: "Open in Tableau Public", href: tableau },
    findings: [
      { value: "≈51%", label: "Of the total weight from the literature went to iron" },
      { value: "8 of 10", label: "Foods stayed in the top 10 when iron's weight was halved" },
      { value: "2 of 10", label: "Foods stayed in the top 10 when all nutrients were weighted equally" },
    ],
    method: "I used text mining to analyze 675 PubMed records and derive weights for 17 nutritional criteria. Using Python, I processed the West Africa Food Composition Table, applied TOPSIS to rank 834 foods, and conducted sensitivity analyses to examine how different weighting assumptions influenced the rankings. I visualized the findings through an interactive Tableau dashboard.",
    outcome: [
      "Iron accounted for approximately 51% of the literature-derived criterion weights, heavily favoring foods with higher reported iron content in the rankings. Halving iron’s initial weight preserved eight of the ten highest-ranked foods, while assigning equal weights to all criteria preserved only two.",
      "These findings demonstrate how prioritizing different nutrients can substantially change a nutrition program's shortlist. The model provides a systematic starting point for evaluating candidate foods alongside practical considerations for implementation, including local nutritional needs, prices, and availability.",
    ],
    links: [["Writeup", "/documents/multi-criteria-decision-analysis-for-nutrition-prioritization-in-west-africa.pdf"], ["GitHub Repo", nutritionRepo]],
  },
];

const tableauSheets = [
  { label: "Overview", view: "Overview" },
  { label: "Food explorer", view: "Foodexplorer" },
  { label: "Literature", view: "Literature" },
  { label: "Sensitivity", view: "Sensitivity" },
];

function NutritionDashboard() {
  const [sheet, setSheet] = useState(tableauSheets[0]);
  const [panelWidth, setPanelWidth] = useState(0);
  const panelRef = useRef<HTMLDivElement>(null);
  const workbookWidth = 1104;
  const workbookHeight = 904;
  const scale = panelWidth / workbookWidth;
  const url = new URL(sheet.view, tableau);
  url.search = ":showVizHome=no&:embed=yes&:tabs=no&:toolbar=no&:device=desktop";

  useEffect(() => {
    const panel = panelRef.current;
    if (!panel) return;
    const observer = new ResizeObserver(([entry]) => setPanelWidth(entry.contentRect.width));
    observer.observe(panel);
    return () => observer.disconnect();
  }, []);

  return (
    <section className="space-y-4" aria-label="West Africa nutrition dashboard">
      <div className="inline-flex flex-wrap gap-1 bg-neutral-100 p-1" role="group" aria-label="Dashboard pages">
        {tableauSheets.map(page => (
          <button
            key={page.view}
            type="button"
            aria-pressed={sheet === page}
            onClick={() => setSheet(page)}
            className="px-3 py-2 text-sm text-neutral-700 hover:bg-neutral-200 aria-pressed:bg-black aria-pressed:text-white"
          >
            {page.label}
          </button>
        ))}
      </div>
      <div ref={panelRef} className="w-full overflow-hidden border border-black" role="region" aria-label={`Tableau dashboard: ${sheet.label}`}>
        <div className="relative aspect-[1104/904]">
          {panelWidth > 0 && (
            <iframe
              key={sheet.view}
              className="absolute left-0 top-0 block max-w-none origin-top-left"
              style={{ width: workbookWidth, height: workbookHeight, transform: `scale(${scale})` }}
              title={`West Africa nutrition dashboard: ${sheet.label}`}
              src={url.href}
            />
          )}
        </div>
      </div>
    </section>
  );
}

export function CaseStudy() {
  const { slug } = useParams();
  const index = slug ? projects.findIndex(project => project.slug === slug) : 0;
  const project = projects[index];

  if (!project) return <Link className={readLink} to="/projects/">View Selected Projects</Link>;

  const previous = projects[(index + projects.length - 1) % projects.length];
  const next = projects[(index + 1) % projects.length];
  const isTown = project.slug === projectPaths[0];

  return (
    <article className="space-y-9 pb-16">
      <header className="grid gap-x-8 gap-y-3 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-baseline">
        <h2 className="font-serif text-2xl italic xl:text-[1.65rem]">{project.title}</h2>
        <nav aria-label="Case studies" className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm lg:justify-end">
          <span className="tabular-nums text-neutral-700">{index + 1} / {projects.length}</span>
          <Link className="py-2 hover:text-primary" to={`/projects/${previous.slug}/`}>← Previous project<span className="sr-only">: {previous.title}</span></Link>
          <Link className="py-2 hover:text-primary" to={`/projects/${next.slug}/`}>Next project →<span className="sr-only">: {next.title}</span></Link>
        </nav>
        <div className="flex flex-wrap items-baseline gap-x-5 gap-y-3 text-sm lg:col-span-2">
          <a className={`${readLink} font-medium focus-visible:text-primary`} href="#project-case-study">
            Read case study <span aria-hidden="true">↓</span>
          </a>
          <ul className="flex flex-wrap gap-x-5 gap-y-2" aria-label="Project links">
            {[[project.dashboardLink.label, project.dashboardLink.href], ...project.links].map(([label, href]) => (
              <li key={href}>
                <a className={`${readLink} focus-visible:text-primary`} href={href} target={href.endsWith(".pdf") ? "_blank" : undefined} rel={href.endsWith(".pdf") ? "noopener noreferrer" : undefined}>
                  {label}{href.endsWith(".pdf") && <span className="sr-only"> (opens in a new tab)</span>}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </header>

      <section className="min-w-0" aria-label="Interactive dashboard">
        {isTown ? (
          <iframe className="block h-[62svh] min-h-64 w-full" title="Town Readiness Assessment dashboard" src="/dashboards/town-readiness.html?view=explorer" />
        ) : <NutritionDashboard />}
      </section>

      <div id="project-case-study" className="scroll-mt-32 space-y-7">
          <section className="space-y-2">
            <h3 className="font-serif text-2xl italic">Overview</h3>
            <p className="text-neutral-700">{project.description}</p>
          </section>
          <section className="space-y-4">
            <h3 className="font-serif text-2xl italic">Key findings and outcomes</h3>
            <dl aria-label="Key findings at a glance" className="grid gap-x-10 gap-y-5 sm:grid-cols-3">
              {project.findings.map(({ label, value }) => (
                <div key={label} className="flex max-w-[30ch] flex-col gap-2">
                  <dt className="order-2 text-sm leading-relaxed text-neutral-700">{label}</dt>
                  <dd className="order-1 font-serif text-4xl leading-none text-secondary">{value}</dd>
                </div>
              ))}
            </dl>
            <div className="space-y-2">
              {project.outcome.map(paragraph => <p key={paragraph} className="text-neutral-700">{paragraph}</p>)}
            </div>
          </section>
        <section className="space-y-2">
          <h3 className="font-serif text-2xl italic">Data, methods, and tools</h3>
          <p className="text-neutral-700">{project.method}</p>
          <ToolList tools={project.tools} />
        </section>
      </div>
    </article>
  );
}
