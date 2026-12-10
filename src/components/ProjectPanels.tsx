
import { useEffect, useState, useRef, type ReactNode, type MouseEvent } from 'react'
import { Ticket, Robot, FlowArrow, type Icon } from '@/components/slab'
import { lazy, Suspense } from 'react'
import AIStackGrid from './AIStackGrid'
import { AppsSection } from './Projects'
import { useFunnelModal } from './FunnelModal'
import { websiteFunnel } from '@/data/funnels'

const FunnelBarrel = lazy(() => import('./FunnelBarrel'))

const inboxAsset = (name: string) =>
  `${import.meta.env.BASE_URL}projects/${encodeURIComponent(name)}`

/* ========================================
   EXECUTIVE SUPPORT PROJECTS
======================================== */

const executiveCases = [
  {
    id: 'inbox',
    number: '01',
    title: 'Inbox Management',
    eyebrow: 'Executive Inbox Management',
    headline: '3,714 emails, 241 unread —',
    highlight: 'now zero.',
    description:
      'From unstructured correspondence to a priority-driven inbox management system.',
    tool: 'Gmail',
    shots: [
      {
        name: 'Before',
        status: '241 unread',
        file: 'inbox-before.png',
        desc: 'Unsorted correspondence with no custom labeling system.',
      },
      {
        name: 'After',
        status: 'Inbox zero',
        file: 'inbox-after.png',
        desc: 'Color-coded labels and dedicated action sections.',
      },
    ],
    challenge:
      'Thousands of unsorted emails made it difficult to identify urgent requests and track follow-ups.',
    approach:
      'Created color-coded labels by category and priority, cleared the backlog, set up action sections, and maintained daily inbox reviews.',
    result:
      'Inbox zero achieved, with a structured system for tracking requests and managing correspondence.',
  },
  {
    id: 'calendar',
    number: '02',
    title: 'Calendar Management',
    eyebrow: 'Executive Calendar Management',
    headline: 'From an empty calendar to',
    highlight: 'organized priorities.',
    description:
      'A structured executive scheduling sample designed to balance meetings, administrative responsibilities, travel, and personal commitments.',
    tool: 'Google Calendar',
    shots: [
      {
        name: 'Before',
        status: 'Unstructured calendar',
        file: 'calendar-before.png',
        desc: 'An empty monthly calendar without organized schedules or task categories.',
      },
      {
        name: 'After',
        status: 'Structured schedule',
        file: 'calendar-after.png',
        desc: 'A centralized, color-coded executive calendar with organized priorities and recurring responsibilities.',
      },
    ],
    challenge:
      'An unstructured calendar makes it difficult to visualize priorities, coordinate commitments, and allocate time effectively.',
    approach:
      'Created five color-coded scheduling categories for meetings, administrative tasks, urgent priorities, travel, and personal appointments. Organized recurring responsibilities and key executive activities throughout the month.',
    result:
      'A centralized monthly schedule that provides clear visibility into executive priorities, upcoming commitments, and daily responsibilities.',
  },
  {
    id: 'meeting',
    number: '03',
    title: 'Meeting Coordination',
    eyebrow: 'Executive Meeting Coordination',
    headline: 'From preparation to',
    highlight: 'accountability.',
    description:
      'A complete executive meeting management sample covering preparation, documentation, action tracking, and post-meeting communication.',
    tool: 'Google Docs · Google Sheets · Gmail · Google Calendar',
    shots: [],
    challenge:
      'Without a structured meeting process, important decisions, assigned responsibilities, and deadlines can easily be overlooked.',
    approach:
      'Prepared a leadership meeting agenda, documented key discussions and decisions, created an action item tracker with a visual dashboard, and drafted a follow-up email outlining responsibilities and deadlines.',
    result:
      'A complete meeting coordination workflow designed to improve communication, provide visibility into outstanding tasks, and maintain accountability.',
  },
  {
    id: 'dms',
    number: '04',
    title: 'Document Management',
    eyebrow: 'Executive Document Management',
    headline: 'From scattered documents to',
    highlight: 'structured control.',
    description:
      'A centralized document management system designed for organized file storage, document tracking, version control, and review monitoring.',
    tool: 'Google Drive · Google Sheets',
    shots: [],
    challenge:
      'Unstructured file storage and inconsistent naming conventions make documents difficult to locate, track, and maintain.',
    approach:
      'Designed a color-coded Google Drive folder architecture, established standardized file naming conventions, created a master document register with review tracking, and developed a visual reporting dashboard.',
    result:
      'A functional portfolio sample containing 22 registered documents across six business categories, supported by eight main folders, document links, version tracking, and review monitoring.',
  },
  {
    id: 'travel',
    number: '05',
    title: 'Travel Management',
    eyebrow: 'Executive Travel Management',
    headline: 'From travel research to',
    highlight: 'executive-ready recommendations.',
    description:
      'A simulated executive business trip to Singapore, covering flight and hotel research, ground transportation, budget analysis and approval planning.',
    tool: 'Google Sheets · Airline Websites · Hotel Websites · Klook · LTA Singapore',
    shots: [],
    challenge:
      'Balance cost, comfort, scheduling and booking flexibility within a proposed travel budget.',
    approach:
      'Compared three airlines, three hotels and three transportation options, then consolidated the findings into a five-tab workbook with a budget and approval workflow.',
    result:
      'An executive-ready portfolio sample with an estimated budget of ₱93,465.71 and ₱6,534.29 remaining from the proposed ₱100,000 budget. Rates are provisional; no bookings were made.',
  },
]

/* ========================================
   MEETING DELIVERABLES
======================================== */

const meetingDeliverables = [
  {
    number: '01',
    phase: 'PREPARE',
    title: 'Meeting Agenda',
    description:
      'A structured leadership meeting agenda outlining objectives, discussion topics, and meeting priorities.',
    file: 'SAMPLE WORK I Meeting Agenda.pdf',
    type: 'pdf',
    tool: 'Google Docs',
    action: 'View meeting agenda',
  },
  {
    number: '02',
    phase: 'DOCUMENT',
    title: 'Meeting Minutes',
    description:
      'A professional record of key discussions, decisions, assigned responsibilities, and agreed next steps.',
    file: 'Sample Work I Meeting Minutes.pdf',
    type: 'pdf',
    tool: 'Google Docs',
    action: 'View meeting minutes',
  },
  {
    number: '03',
    phase: 'TRACK',
    title: 'Action Item Tracker',
    description:
      'An executive dashboard with task assignments, status monitoring, priorities, deadlines, and progress visualization.',
    file: 'meeting-action-tracker-final.png',
    type: 'image',
    tool: 'Google Sheets',
    action: 'View action tracker',
  },
  {
    number: '04',
    phase: 'FOLLOW UP',
    title: 'Post-Meeting Follow-Up',
    description:
      'A professional follow-up email summarizing action items, deadlines, meeting resources, and upcoming commitments.',
    file: 'meeting-follow-up.png',
    type: 'image',
    tool: 'Gmail',
    action: 'View follow-up email',
  },
]

function MeetingDeliverables() {
  return (
    <div className="meeting-project">
      <div className="meeting-project__intro">
        <span className="meeting-project__label">
          THE DELIVERABLES
        </span>
        <h3>A complete meeting management workflow.</h3>
        <p>
          Leadership Strategy Meeting · May 21, 2026
          · Illustrative portfolio sample
        </p>
      </div>

      <div className="meeting-deliverables">
        {meetingDeliverables.map((item) => (
          <article
            className="meeting-deliverable"
            key={item.number}
          >
            <div className="meeting-deliverable__top">
              <span className="meeting-deliverable__number">
                {item.number}
              </span>
              <span className="meeting-deliverable__phase">
                {item.phase}
              </span>
            </div>

            <h3>{item.title}</h3>
            <p>{item.description}</p>

            <a
              className="meeting-deliverable__preview"
              href={inboxAsset(item.file)}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Open ${item.title} in a new tab`}
            >
              {item.type === 'image' ? (
                <img
                  src={inboxAsset(item.file)}
                  alt={item.title}
                  loading="lazy"
                  decoding="async"
                />
              ) : (
                <div className="meeting-deliverable__document">
                  <svg
                    width="48"
                    height="48"
                    viewBox="0 0 48 48"
                    fill="none"
                    aria-hidden="true"
                  >
                    <path
                      d="M10 4H29L39 14V44H10V4Z"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M29 4V14H39"
                      stroke="currentColor"
                      strokeWidth="2"
                    />
                    <path
                      d="M16 22H33M16 28H33M16 34H28"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                    />
                  </svg>
                  <strong>{item.title}</strong>
                  <span>PDF DOCUMENT</span>
                </div>
              )}
            </a>

            <div className="meeting-deliverable__footer">
              <span>{item.tool}</span>
              <a
                href={inboxAsset(item.file)}
                target="_blank"
                rel="noopener noreferrer"
              >
                {item.action} ↗
              </a>
            </div>
          </article>
        ))}
      </div>

      <div className="meeting-workflow">
        <span className="meeting-project__label">
          MEETING MANAGEMENT PROCESS
        </span>
        <div className="meeting-workflow__steps">
          {['Prepare', 'Document', 'Track', 'Follow up'].map(
            (step, index) => (
              <div
                className="meeting-workflow__step"
                key={step}
              >
                <span>{`0${index + 1}`}</span>
                <strong>{step}</strong>
              </div>
            )
          )}
        </div>
      </div>
    </div>
  )
}

/* ========================================
   DOCUMENT MANAGEMENT
======================================== */

const dmsDeliverables = [
  {
    number: '01',
    phase: 'ORGANIZE',
    title: 'Google Drive Architecture',
    description:
      'A structured, color-coded folder hierarchy with eight main folders and dedicated subfolders for efficient document retrieval.',
    file: 'dms-drive.png',
    tool: 'Google Drive',
    action: 'View folder architecture',
  },
  {
    number: '02',
    phase: 'STANDARDIZE',
    title: 'File Naming Convention',
    description:
      'A consistent naming system incorporating document dates, category codes, descriptive filenames, and version numbers.',
    file: 'dms-naming.svg',
    tool: 'Document Control',
    action: 'View naming convention',
  },
  {
    number: '03',
    phase: 'REGISTER',
    title: 'Master Document Register',
    description:
      'A centralized tracker containing document IDs, categories, ownership, versions, approval statuses, review dates, and direct document links.',
    file: 'dms-register.png',
    tool: 'Google Sheets',
    action: 'View document register',
  },
  {
    number: '04',
    phase: 'MONITOR',
    title: 'Document Management Dashboard',
    description:
      'A visual reporting dashboard displaying document totals, approval statuses, review deadlines, and category distribution.',
    file: 'dms-dashboard.png',
    tool: 'Google Sheets',
    action: 'View dashboard',
  },
  {
    number: '05',
    phase: 'MAINTAIN',
    title: 'Document Control Workflow',
    description:
      'A standardized process for organizing, registering, reviewing, updating, and maintaining business documents.',
    file: 'dms-workflow.svg',
    tool: 'Process Documentation',
    action: 'View document workflow',
  },
]

function DMSDeliverables() {
  return (
    <div className="meeting-project dms-project">
      <div className="meeting-project__intro">
        <span className="meeting-project__label">
          THE DELIVERABLES
        </span>
        <h3>A complete document management system.</h3>
        <p>
          Summit Business Solutions · May 2026
          · Illustrative portfolio sample
        </p>
      </div>

      <div className="meeting-deliverables">
        {dmsDeliverables.map((item) => (
          <article
            className="meeting-deliverable"
            key={item.number}
          >
            <div className="meeting-deliverable__top">
              <span className="meeting-deliverable__number">
                {item.number}
              </span>
              <span className="meeting-deliverable__phase">
                {item.phase}
              </span>
            </div>

            <h3>{item.title}</h3>
            <p>{item.description}</p>

            <a
              className="meeting-deliverable__preview"
              href={inboxAsset(item.file)}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Open ${item.title} in a new tab`}
            >
              <img
                src={inboxAsset(item.file)}
                alt={item.title}
                loading="lazy"
                decoding="async"
              />
            </a>

            <div className="meeting-deliverable__footer">
              <span>{item.tool}</span>
              <a
                href={inboxAsset(item.file)}
                target="_blank"
                rel="noopener noreferrer"
              >
                {item.action} ↗
              </a>
            </div>
          </article>
        ))}
      </div>

      <div className="meeting-workflow">
        <span className="meeting-project__label">
          DOCUMENT MANAGEMENT PROCESS
        </span>

        <div className="meeting-workflow__steps">
          {[
            'Organize',
            'Standardize',
            'Register',
            'Monitor',
            'Maintain',
          ].map((step, index) => (
            <div
              className="meeting-workflow__step"
              key={step}
            >
              <span>{`0${index + 1}`}</span>
              <strong>{step}</strong>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

/* ========================================
   TRAVEL MANAGEMENT
======================================== */

const travelDeliverables = [
  {
    number: '01',
    phase: 'PLAN',
    title: 'Travel Requirements',
    file: 'travel-requirements.png',
    description:
      'Trip objectives, dates, preferences and proposed budget.',
  },
  {
    number: '02',
    phase: 'COMPARE',
    title: 'Flight Comparison',
    file: 'flight-comparison.png',
    description:
      'Airline schedules, fares, baggage and booking conditions.',
  },
  {
    number: '03',
    phase: 'RESEARCH',
    title: 'Hotel Comparison',
    file: 'hotel-comparison.png',
    description:
      'Accommodation options, amenities, rates and policies.',
  },
  {
    number: '04',
    phase: 'COORDINATE',
    title: 'Ground Transportation',
    file: 'ground-transportation.png',
    description:
      'Private transfers, taxi and MRT options.',
  },
  {
    number: '05',
    phase: 'RECOMMEND',
    title: 'Executive Recommendation',
    file: 'travel-recommendation.png',
    description:
      'Consolidated arrangements, estimated budget and approval requirements.',
  },
]

function TravelDeliverables() {
  return (
    <div className="meeting-project dms-project">
      <div className="meeting-project__intro">
        <span className="meeting-project__label">
          THE DELIVERABLES
        </span>

        <h3>A complete executive travel planning workbook.</h3>

        <p>
          Singapore · January 18–21, 2027
          · Illustrative portfolio sample
        </p>

        <div className="travel-summary">
          <div className="travel-summary__metrics">
            <div>
              <span>Proposed budget</span>
              <strong>₱100,000</strong>
            </div>
            <div>
              <span>Estimated cost</span>
              <strong>₱93,465.71</strong>
            </div>
            <div>
              <span>Remaining budget</span>
              <strong>₱6,534.29</strong>
            </div>
          </div>

          <div className="travel-summary__workbook">
            <svg
              width="32"
              height="32"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path fill="#188038" d="M4 2h11l5 5v15H4z" />
              <path fill="#81c995" d="M15 2v5h5z" />
              <path
                fill="none"
                stroke="#fff"
                strokeWidth="1.2"
                d="M7 10h10v8H7zM7 14h10M12 10v8"
              />
            </svg>

            <div>
              <strong>Executive Travel Workbook</strong>
              <p>Google Sheets · 5 worksheets</p>
            </div>

            <a
              className="travel-summary__button"
              href="https://docs.google.com/spreadsheets/d/16UBjmdDaffoyApL04LlgQb2RBMcOu4tLLPqR0Ni4UXU/edit?usp=sharing"
              target="_blank"
              rel="noopener noreferrer"
            >
              View Full Project <span aria-hidden="true">↗</span>
            </a>
          </div>
        </div>
      </div>

      <div className="meeting-deliverables">
        {travelDeliverables.map((item) => (
          <article
            className="meeting-deliverable"
            key={item.number}
          >
            <div className="meeting-deliverable__top">
              <span className="meeting-deliverable__number">
                {item.number}
              </span>
              <span className="meeting-deliverable__phase">
                {item.phase}
              </span>
            </div>

            <h3>{item.title}</h3>
            <p>{item.description}</p>

            <a
              className="meeting-deliverable__preview"
              href={inboxAsset(item.file)}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Open ${item.title} in a new tab`}
            >
              <img
                src={inboxAsset(item.file)}
                alt={item.title}
                loading="lazy"
                decoding="async"
              />
            </a>

            <div className="meeting-deliverable__footer">
              <span>Google Sheets</span>
              <a
                href={inboxAsset(item.file)}
                target="_blank"
                rel="noopener noreferrer"
              >
                View screenshot ↗
              </a>
            </div>
          </article>
        ))}
      </div>

      <div className="meeting-workflow">
        <span className="meeting-project__label">
          TRAVEL MANAGEMENT PROCESS
        </span>

        <div className="meeting-workflow__steps">
          {[
            'Plan',
            'Compare',
            'Research',
            'Coordinate',
            'Recommend',
          ].map((step, index) => (
            <div
              className="meeting-workflow__step"
              key={step}
            >
              <span>{`0${index + 1}`}</span>
              <strong>{step}</strong>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

/* ========================================
   EXECUTIVE PROJECT PANEL
======================================== */

export function AutomationsPanel() {
  const [activeCase, setActiveCase] = useState(0)
  const project = executiveCases[activeCase]

  return (
    <div className="ppanel ppanel--window inbox-window">
      <div className="ppanel__bar">
        <span className="ppanel__dots" aria-hidden="true">
          <i />
          <i />
          <i />
        </span>

        <span className="ppanel__url">
          <span className="ppanel__url-host">
            Executive & Business Operations
          </span>
          {' / case studies'}
        </span>
      </div>

      <nav
        className="executive-case-tabs"
        aria-label="Executive support projects"
      >
        {executiveCases.map((item, index) => (
          <button
            key={item.id}
            type="button"
            className={`executive-case-tab ${
              activeCase === index ? 'is-active' : ''
            }`}
            aria-pressed={activeCase === index}
            onClick={() => setActiveCase(index)}
          >
            <span className="executive-case-tab__number">
              {item.number}
            </span>
            <span>{item.title}</span>
          </button>
        ))}
      </nav>

      <div className="inbox-gallery" key={project.id}>
        <article className="inbox-case executive-case-content">
          <header className="inbox-case__header">
            <span className="inbox-case__eyebrow">
              {project.number} / {project.eyebrow}
            </span>

            <h2>
              {project.headline}{' '}
              <em>{project.highlight}</em>
            </h2>

            <p>{project.description}</p>
          </header>

          {project.id === 'meeting' ? (
            <MeetingDeliverables />
          ) : project.id === 'dms' ? (
            <DMSDeliverables />
          ) : project.id === 'travel' ? (
            <TravelDeliverables />
          ) : (
            <div className="inbox-case__comparison">
              {project.shots.map((shot) => (
                <figure
                  key={shot.name}
                  className="inbox-case__shot"
                  data-state={shot.name.toLowerCase()}
                >
                  <div className="inbox-case__shot-head">
                    <strong>{shot.name}</strong>
                    <span>{shot.status}</span>
                  </div>

                  <a
                    href={inboxAsset(shot.file)}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Open ${shot.name.toLowerCase()} screenshot full size (new tab)`}
                  >
                    <img
                      src={inboxAsset(shot.file)}
                      alt={`${shot.name} — ${project.title}`}
                    />
                  </a>

                  <figcaption>{shot.desc}</figcaption>
                </figure>
              ))}
            </div>
          )}

          <div className="inbox-case__details">
            <section>
              <h3>The challenge</h3>
              <p>{project.challenge}</p>
            </section>

            <section>
              <h3>My approach</h3>
              <p>{project.approach}</p>
            </section>

            <section className="inbox-case__result">
              <h3>The result</h3>
              <p>{project.result}</p>
            </section>
          </div>

          <footer className="inbox-case__footer">
            <span>
              {project.id === 'meeting' ||
              project.id === 'dms' ||
              project.id === 'travel'
                ? 'Tools: '
                : 'Tool: '}
              {project.tool}
            </span>

            <span>
              {project.number} / {project.title}
            </span>
          </footer>
        </article>
      </div>
    </div>
  )
}

/* ========================================
   OTHER PROJECT PANELS
======================================== */

function SectionWindow({
  label,
  children,
}: {
  label: string
  children: ReactNode
}) {
  return (
    <div className="ppanel ppanel--window">
      <div className="ppanel__bar">
        <span className="ppanel__dots" aria-hidden="true">
          <i />
          <i />
          <i />
        </span>

        <span className="ppanel__url">
          <span className="ppanel__url-host">
            {label}
          </span>
        </span>
      </div>

      <div className="ppanel__scroll">
        {children}
      </div>
    </div>
  )
}

export function BarrelPanel() {
  const { openFull, modal } = useFunnelModal()

  return (
    <div className="ppanel ppanel--barrel">
      <Suspense
        fallback={
          <div
            className="funnels__barrel-skeleton"
            aria-hidden="true"
          />
        }
      >
        <FunnelBarrel
          funnels={websiteFunnel}
          onOpen={openFull}
        />
      </Suspense>

      {modal}
    </div>
  )
}

export function AIWindow() {
  return (
    <SectionWindow label="Your systems">
      <AIStackGrid />
    </SectionWindow>
  )
}

export function AppsWindow() {
  return (
    <SectionWindow label="Your apps">
      <AppsSection />
    </SectionWindow>
  )
}

/* ========================================
   REAL ESTATE OPERATIONS
======================================== */

const realEstateDeliverables = [
  {
    number: '01',
    phase: 'SOURCE',
    title: 'Property Lead Sourcing',
    file: 'har-property-search.png',
    tool: 'HAR.com',
    description:
      'Targeted property searches using location, price range, property type, listing availability and listing recency.',
  },
  {
    number: '02',
    phase: 'SCREEN',
    title: 'Property Listing Review',
    file: 'har-property-listing.png',
    tool: 'HAR.com',
    description:
      'Initial screening of property listings, asking prices, property conditions and potential investment opportunities.',
  },
  {
    number: '03',
    phase: 'RESEARCH',
    title: 'Detailed Property Research',
    file: 'har-property-details.png',
    tool: 'HAR.com',
    description:
      'Collection of MLS information, property specifications, lot size, construction details and listing descriptions.',
  },
  {
    number: '04',
    phase: 'ANALYZE',
    title: 'Market Value & Tax Research',
    file: 'har-market-value.png',
    tool: 'HAR.com',
    description:
      'Review of historical county market values, tax assessments and property tax information to support preliminary screening.',
  },
  {
    number: '05',
    phase: 'CROSS-CHECK',
    title: 'Cross-Platform Property Research',
    file: 'coldwell-property-research.png',
    tool: 'Coldwell Banker',
    description:
      'Comparison of listing information across real estate platforms, including property specifications and parcel identification.',
  },
  {
    number: '06',
    phase: 'ORGANIZE',
    title: 'Master Property Lead Database',
    file: 'property-lead-database.png',
    tool: 'Google Sheets',
    description:
      'A centralized database of 50 property records with source links, ownership fields, listing statuses, research notes and lead priorities.',
  },
  {
    number: '07',
    phase: 'PRIORITIZE',
    title: 'High-Priority Lead Shortlist',
    file: 'high-priority-leads.png',
    tool: 'Google Sheets',
    description:
      'A filtered shortlist of 17 preliminary high-priority property leads for further qualification and ownership verification.',
  },
]

/* ========================================
   PROPERTY RESEARCH WORKFLOW DATA
======================================== */

const researchSteps = [
  [
    'Source',
    'Property Lead Sourcing',
    'Search targeted listings using location, price range and property type.',
    'M10 4a6 6 0 1 0 0 12 6 6 0 0 0 0-12m5 11 6 6',
  ],
  [
    'Screen',
    'Property Listing Review',
    'Review asking prices, listing descriptions and potential investment opportunities.',
    'M5 3h14v18H5z M8 12l3 3 5-6',
  ],
  [
    'Research',
    'Detailed Property Research',
    'Collect property specifications, historical market values and tax information.',
    'M3 10l9-7 9 7v11H3z M9 21v-8h6v8',
  ],
  [
    'Cross-check',
    'Cross-Platform Research',
    'Compare available property information across HAR.com and Coldwell Banker.',
    'M3 7h17m-4-4 4 4-4 4M21 17H4m4-4-4 4 4 4',
  ],
  [
    'Organize',
    'Master Property Lead Database',
    'Centralize property records, source links, listing statuses and research notes.',
    'M4 5c0-4 16-4 16 0s-16 4-16 0v14c0 4 16 4 16 0V5M4 12c0 4 16 4 16 0',
  ],
  [
    'Prioritize',
    'High-Priority Lead Shortlist',
    'Identify preliminary high-priority prospects for further qualification and ownership verification.',
    'M5 22V3c5-5 9 5 15 0v12c-6 5-10-5-15 0',
  ],
]

/* ========================================
   ANIMATED KPI COUNTERS
======================================== */

function ResearchMetrics({ crm = false }: { crm?: boolean }) {
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    if (
      window.matchMedia(
        '(prefers-reduced-motion: reduce)'
      ).matches
    ) {
      setProgress(1)
      return
    }

    let frame = 0
    const start = performance.now()

    const tick = (now: number) => {
      const t = Math.min((now - start) / 850, 1)

      setProgress(1 - Math.pow(1 - t, 3))

      if (t < 1) {
        frame = requestAnimationFrame(tick)
      }
    }

    frame = requestAnimationFrame(tick)

    return () => cancelAnimationFrame(frame)
  }, [])

  const metrics = crm ? [
    { label: 'Imported Property Leads', value: 50 },
    { label: 'High Priority', value: 17 },
    { label: 'Research & Review', value: 47 },
    { label: 'Pending Research', value: 2 },
  ] : [
    { label: 'Total Property Leads', value: 50 },
    { label: 'High Priority', value: 17 },
    { label: 'Recorded Active', value: 43 },
    { label: 'Needs Review', value: 47 },
  ]

  return (
    <div className="re-metrics">
      {metrics.map((item) => (
        <div key={item.label}>
          <span>{item.label}</span>
          <strong aria-label={String(item.value)}>
            {Math.round(item.value * progress)}
          </strong>
        </div>
      ))}
    </div>
  )
}

/* ========================================
   ANIMATED PROPERTY RESEARCH WORKFLOW
======================================== */

function ResearchWorkflow() {
  const [active, setActive] = useState(0)
  const [paused, setPaused] = useState(false)

  useEffect(() => {
    if (
      paused ||
      window.matchMedia(
        '(prefers-reduced-motion: reduce)'
      ).matches
    ) {
      return
    }

    const timer = window.setInterval(() => {
      setActive(
        (i) => (i + 1) % researchSteps.length
      )
    }, 2600)

    return () => window.clearInterval(timer)
  }, [paused])

  return (
    <section className="re-workflow">
      <div className="re-workflow-head">
        <span className="meeting-project__label">
          PROPERTY RESEARCH WORKFLOW
        </span>

        <button
          type="button"
          onClick={() => setPaused((p) => !p)}
        >
          {paused ? 'Play' : 'Pause'}
        </button>
      </div>

      <h3>From discovery to prioritization.</h3>

      <div className="re-steps">
        <div className="re-rail" aria-hidden="true">
          <i
            style={{
              width: `${(active / 5) * 100}%`,
            }}
          />
        </div>

        {researchSteps.map((step, i) => (
          <button
            type="button"
            key={step[0]}
            className={`re-step ${
              i === active
                ? 'is-active'
                : i < active
                ? 'is-complete'
                : ''
            }`}
            aria-pressed={i === active}
            onClick={() => {
              setActive(i)
              setPaused(true)
            }}
          >
            <span className="re-node">
              <svg
                viewBox="0 0 24 24"
                width="22"
                height="22"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.7"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d={step[3]} />
              </svg>
            </span>

            <strong>{step[0]}</strong>
          </button>
        ))}
      </div>

      <div className="re-step-detail">
        <span>
          {String(active + 1).padStart(2, '0')}
        </span>

        <div key={active}>
          <strong>{researchSteps[active][1]}</strong>
          <p>{researchSteps[active][2]}</p>
        </div>
      </div>

      <div className="re-dots" aria-hidden="true">
        {researchSteps.map((_, i) => (
          <i
            key={i}
            className={i === active ? 'is-active' : ''}
          />
        ))}
      </div>
    </section>
  )
}

/* ========================================
   REAL ESTATE TOOLS
======================================== */

function ResearchTools() {
  return (
    <span className="re-tools">
      <span>Tools:</span>

      <span className="re-tool-har">
        HAR.com
      </span>

      <span className="re-tool-cb">
        Coldwell Banker
      </span>

      <span className="re-tool-sheets">
        <svg
          width="18"
          height="18"
          viewBox="0 0 24 24"
          aria-hidden="true"
        >
          <path
            fill="#188038"
            d="M4 2h11l5 5v15H4z"
          />
          <path
            fill="#81c995"
            d="M15 2v5h5z"
          />
          <path
            fill="none"
            stroke="#fff"
            d="M7 10h10v8H7zM7 14h10M12 10v8"
          />
        </svg>

        Google Sheets
      </span>
    </span>
  )
}

/* ========================================
   REAL ESTATE CASE STUDY PANEL
======================================== */

const crmGroups = [
  { title: 'CRM Setup & Data Management', items: [
    ['IMPORT', 'Successful Data Import', 'hubspot-import-success.png', 'Imported 50 property records with zero import errors.'],
    ['ORGANIZE', 'Centralized Deal Database', 'hubspot-deal-database.png', 'Custom property fields, source information and research statuses in one CRM.'],
    ['TRACK', 'Real Estate Acquisition Pipeline', 'hubspot-acquisition-pipeline.png', 'A dedicated pipeline for monitoring property research and acquisition stages.'],
  ] },
  { title: 'Lead Prioritization & Research', items: [
    ['PRIORITIZE', 'High-Priority Property Leads', 'hubspot-high-priority-leads.png', 'A saved view of 17 preliminary high-priority property records.'],
    ['REVIEW', 'Property Research & Review', 'hubspot-research-review.png', 'A filtered view of 47 records requiring further review.'],
    ['DOCUMENT', 'Individual Property Record', 'hubspot-property-record.png', 'Structured property details and research documentation within a deal record.'],
  ] },
  { title: 'Task Management & Follow-Up', items: [
    ['ASSIGN', 'Research Tasks', 'hubspot-research-tasks.png', 'Dedicated research tasks associated with pending property records.'],
    ['PLAN', 'Research Task Details', 'hubspot-research-task-details.png', 'Documented next actions for property research and verification.'],
    ['MONITOR', 'Task Management', 'hubspot-task-management.png', 'A centralized view of task priorities, deadlines and progress.'],
  ] },
]

function CRMCase() {
  const card = (item: string[], index: number, featured = false) => (
    <article key={item[2]} className={`meeting-deliverable ${featured ? 're-featured' : ''}`}>
      <div className="meeting-deliverable__top">
        <span className="meeting-deliverable__number">{String(index + 1).padStart(2, '0')}</span>
        <span className="meeting-deliverable__phase">{item[0]}</span>
      </div>
      <h3>{item[1]}</h3><p>{item[3]}</p>
      <a className="meeting-deliverable__preview" href={inboxAsset(item[2])} target="_blank" rel="noopener noreferrer">
        <img src={inboxAsset(item[2])} alt={item[1]} loading="lazy" decoding="async" />
      </a>
      <div className="meeting-deliverable__footer"><span>HubSpot</span><a href={inboxAsset(item[2])} target="_blank" rel="noopener noreferrer">View screenshot ↗</a></div>
    </article>
  )
  return (
    <article className="inbox-case executive-case-content re-case">
      <header className="inbox-case__header">
        <span className="inbox-case__eyebrow">02 / CRM & Pipeline Management</span>
        <h2>From property records to <em>organized acquisition pipelines.</em></h2>
        <p>A practical HubSpot CRM system for organizing property leads, monitoring research progress and coordinating follow-up tasks.</p>
      </header>
      <div className="meeting-project re-project">
        <div className="meeting-project__intro">
          <span className="meeting-project__label">THE DELIVERABLES</span>
          <h3>A centralized real estate acquisition CRM.</h3>
          <p>Houston, Texas · HubSpot CRM · November 2026</p>
          <ResearchMetrics crm />
        </div>
        <div className="meeting-deliverables re-deliverables">
          {card(['REPORT', 'Real Estate Acquisition Dashboard', 'hubspot-acquisition-dashboard.png', 'A consolidated overview of property records, acquisition stages and research priorities.'], 0, true)}
        </div>
        {crmGroups.map((group, i) => (
          <section key={group.title} style={{ marginTop: '24px' }}>
            <h3 style={{ marginBottom: '12px' }}>{group.title}</h3>
            <div className="meeting-deliverables re-deliverables">
              {group.items.map((item, j) => card(item, 1 + i * 3 + j))}
            </div>
          </section>
        ))}
      </div>
      <div className="inbox-case__details">
        <section><h3>The challenge</h3><p>Property records need a centralized system for tracking research status, lead priorities and outstanding verification tasks.</p></section>
        <section><h3>My approach</h3><p>Configured a dedicated HubSpot acquisition pipeline, mapped spreadsheet fields, imported records, created filtered views, documented research and assigned verification tasks.</p></section>
        <section className="inbox-case__result"><h3>The result</h3><p>50 records imported with zero import errors, 17 preliminary high-priority leads, 47 records under review and two pending research tasks. Ownership verification and outreach remain outstanding.</p></section>
      </div>
      <footer className="inbox-case__footer"><span><span className="crm-tools">
  <span>Tools:</span>

  <span className="crm-tool-hubspot">
    HubSpot
  </span>

  <span className="crm-tool-sheets">
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      aria-hidden="true"
    >
      <path fill="#188038" d="M4 2h11l5 5v15H4z" />
      <path fill="#81c995" d="M15 2v5h5z" />
      <path
        fill="none"
        stroke="#fff"
        d="M7 10h10v8H7zM7 14h10M12 10v8"
      />
    </svg>
    Google Sheets
  </span>
</span></span><span>02 / CRM & Pipeline Management</span></footer>
    </article>
  )
}

const sellerWorkbook = 'https://docs.google.com/spreadsheets/d/1vdfUieFtrwBrqT9d-f_jhdhhZKDLSKqa9S__opNSsjE/edit#gid='

const sellerResources = [
  { title: 'Seller Acquisition Dashboard', phase: 'REPORT', file: 'seller-acquisition-dashboard.png', tool: 'Google Sheets', url: sellerWorkbook + '897582688', action: 'Explore dashboard', description: 'A visual summary of eight practice call records, call outcomes, lead priorities and scheduled follow-ups.' },
  { title: 'Cold Calling & Seller Qualification Script', phase: 'PREPARE', file: 'cold-calling-script.png', tool: 'Google Docs', url: 'https://docs.google.com/document/d/1h68Ush6Ug3L74uhzxzGFhFUCKcMngv3e/edit?usp=sharing', action: 'Read full script', description: 'A structured guide for opening calls, qualifying sellers, documenting responses and arranging next steps.' },
  { title: 'Objection Handling Playbook', phase: 'RESPOND', file: 'objection-handling-playbook.png', tool: 'Google Docs', url: 'https://docs.google.com/document/d/13CSupFUbjcDYLISDxI62bFiuFJ9selZq/edit?usp=sharing', action: 'Read full playbook', description: 'Professional responses to common seller objections, with respectful contact and follow-up guidelines.' },
  { title: 'Seller Qualification Questionnaire', phase: 'QUALIFY', file: 'seller-qualification-form.png', tool: 'Google Forms', url: 'https://docs.google.com/forms/d/e/1FAIpQLSeQvUt47aH-I4fH2uXxrnTgy3fznKdG24BYHUfvPJiUFjPA2w/viewform', action: 'Explore form', description: 'A branching questionnaire for capturing seller responses, property details and recommended next actions.' },
  { title: 'Form Responses Database', phase: 'CAPTURE', file: 'seller-form-responses.png', tool: 'Google Sheets', url: sellerWorkbook + '2103239048', action: 'View database', description: 'A centralized database connected to Google Forms containing eight practice submissions.' },
  { title: 'Call Activity Tracker', phase: 'TRACK', file: 'call-activity-tracker.png', tool: 'Google Sheets', url: sellerWorkbook + '1867515974', action: 'Open tracker', description: 'An automated call log with outcomes, lead priorities, qualification statuses and contact metrics.' },
  { title: 'Follow-Up & Appointments', phase: 'SCHEDULE', file: 'follow-up-appointments.png', tool: 'Google Sheets', url: sellerWorkbook + '1000306966', action: 'View schedule', description: 'A filtered schedule of practice callbacks, appointments and pending follow-up actions.' },
  { title: 'Qualified Leads Tracker', phase: 'SHORTLIST', file: 'qualified-leads-tracker.png', tool: 'Google Sheets', url: sellerWorkbook + '1452832243', action: 'View shortlist', description: 'An automated shortlist of preliminary qualified and potential leads requiring further verification.' },
]

function SellerQualificationCase() {
  const card = (item: typeof sellerResources[number], index: number, featured = false) => (
    <article key={item.file} className={`meeting-deliverable ${featured ? 're-featured' : ''}`}>
      <div className="meeting-deliverable__top">
        <span className="meeting-deliverable__number">{String(index + 1).padStart(2, '0')}</span>
        <span className="meeting-deliverable__phase">{item.phase}</span>
      </div>
      <h3>{item.title}</h3>
      <p>{item.description}</p>
      <a className="meeting-deliverable__preview" href={inboxAsset(item.file)} target="_blank" rel="noopener noreferrer" aria-label={`View ${item.title} screenshot`}>
        <img src={inboxAsset(item.file)} alt={item.title} loading="lazy" decoding="async" />
      </a>
      <div className="meeting-deliverable__footer" style={{ flexWrap: 'wrap', gap: '8px' }}>
        <span>{item.tool}</span>
        <a href={inboxAsset(item.file)} target="_blank" rel="noopener noreferrer">View screenshot ↗</a>
      </div>
      <a href={item.url} target="_blank" rel="noopener noreferrer" style={{ display: 'block', textAlign: 'center', padding: '10px 12px', marginTop: '10px', borderRadius: '8px', background: '#F4DCE6', color: '#793B55', fontWeight: 600, fontSize: '13px', textDecoration: 'none' }}>{item.action} ↗</a>
    </article>
  )
  return (
    <article className="inbox-case executive-case-content re-case">
      <header className="inbox-case__header">
        <style>{`.re-case .seller-tracking-grid { grid-template-columns: repeat(2, minmax(0, 1fr)) !important; } @media (max-width: 520px) { .re-case .seller-tracking-grid { grid-template-columns: minmax(0, 1fr) !important; } }`}</style>
        <span className="inbox-case__eyebrow">03 / Cold Calling & Seller Qualification</span>
        <h2>From seller conversations to <em>structured acquisition opportunities.</em></h2>
        <p>A practical demonstration of call preparation, seller qualification, follow-up coordination and acquisition reporting using eight practice records.</p>
      </header>
      <div className="meeting-project re-project">
        <div className="meeting-project__intro">
          <span className="meeting-project__label">THE DELIVERABLES</span>
          <h3>A complete seller qualification and call tracking system.</h3>
          <p>Horizon Property Investments · Houston, Texas · Portfolio Demonstration</p>
          <div className="re-metrics">
            {[['Practice Call Records', '8'], ['Practice Contact Rate', '87.5%'], ['Practice Callbacks', '3'], ['Practice Appointments', '1']].map(([label, value]) => (
              <div key={label}><span>{label}</span><strong>{value}</strong></div>
            ))}
          </div>
        </div>
        <div className="meeting-deliverables re-deliverables">{card(sellerResources[0], 0, true)}</div>
        <section style={{ marginTop: '24px' }}>
          <h3 style={{ marginBottom: '12px' }}>Call Preparation & Qualification</h3>
          <div className="meeting-deliverables re-deliverables">{sellerResources.slice(1, 4).map((item, i) => card(item, i + 1))}</div>
          <p style={{ fontSize: '12px', marginTop: '10px' }}>Questionnaire preview: please do not submit responses to the original practice form.</p>
        </section>
        <section style={{ marginTop: '24px' }}>
          <h3 style={{ marginBottom: '12px' }}>Acquisition Tracking System</h3>
          <div className="meeting-deliverables re-deliverables seller-tracking-grid">{sellerResources.slice(4).map((item, i) => card(item, i + 4))}</div>
        </section>
      </div>
      <div className="inbox-case__details">
        <section><h3>The challenge</h3><p>Seller conversations require consistent qualification, accurate documentation and clear follow-up actions.</p></section>
        <section><h3>My approach</h3><p>Created a call script, objection handling playbook and branching Google Form, then connected responses to automated spreadsheet trackers and a reporting dashboard.</p></section>
        <section className="inbox-case__result"><h3>The result</h3><p>Eight practice records demonstrate three scheduled callbacks, one appointment, one preliminarily qualified lead and one do-not-contact request. No actual seller calls or appointments were made.</p></section>
      </div>
      <footer className="inbox-case__footer">
        <span className="re-tools" style={{ flexWrap: 'wrap' }}>
          <span>Tools:</span>
          {[['Google Docs', '#4285F4'], ['Google Forms', '#7248B9'], ['Google Sheets', '#188038']].map(([name, color]) => (
            <span key={name} style={{ display: 'inline-flex', alignItems: 'center', gap: '4px', color, fontWeight: 600 }}>
              <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><path fill={color} d="M4 2h11l5 5v15H4z"/><path fill="#ffffff" opacity=".45" d="M15 2v5h5z"/><path fill="none" stroke="#fff" strokeWidth="1.2" d={name === 'Google Sheets' ? 'M7 10h10v8H7zM7 14h10M12 10v8' : 'M7 11h10M7 14h10M7 17h7'}/></svg>
              {name}
            </span>
          ))}
        </span>
        <span>03 / Cold Calling & Seller Qualification</span>
      </footer>
    </article>
  )
}

const appointmentResources = [
  { title: 'Seller Appointment Scheduling', phase: 'SCHEDULE', file: 'acquisitions-calendar.png', tool: 'Google Calendar', url: '', action: '', description: 'A dedicated Central Time calendar with three practice seller callbacks and one acquisitions appointment.' },
  { title: 'Acquisitions Appointment Details', phase: 'COORDINATE', file: 'acquisitions-appointment-details.png', tool: 'Google Calendar', url: '', action: '', description: 'A structured appointment record with lead information, discussion objectives and handoff instructions.' },
  { title: 'Appointment Confirmation & Reminder Templates', phase: 'COMMUNICATE', file: 'appointment-reminder-templates.png', tool: 'Google Docs', url: 'https://docs.google.com/document/d/1rsXZmyZgT80cNLS9CzDcSI0gRXV4sKeJ/edit?usp=sharing', action: 'Read full document', description: 'Five reusable communication templates for confirmations, reminders, rescheduling and missed appointments.' },
  { title: 'Acquisitions Handoff Brief', phase: 'HANDOFF', file: 'acquisitions-handoff-brief.png', tool: 'Google Docs', url: 'https://docs.google.com/document/d/1vuVztrSYt8T-xmlLUw4uhB8mS6FBeYXK/edit?usp=sharing', action: 'Read handoff brief', description: 'A concise practice lead brief covering seller motivation, property condition, pricing and outstanding verification requirements.' },
  { title: 'Appointment Coordination Tracker', phase: 'TRACK', file: 'follow-up-appointments.png', tool: 'Google Sheets', url: sellerWorkbook + '1000306966', action: 'Open spreadsheet', description: 'The existing automated follow-up tracker connects practice call records with scheduled callbacks and appointments.' },
]

function AppointmentCase() {
  const card = (item: typeof appointmentResources[number], index: number, featured = false) => (
    <article key={item.file} className={`meeting-deliverable ${featured ? 're-featured' : ''}`}>
      <div className="meeting-deliverable__top">
        <span className="meeting-deliverable__number">{String(index + 1).padStart(2, '0')}</span>
        <span className="meeting-deliverable__phase">{item.phase}</span>
      </div>
      <h3>{item.title}</h3>
      <p>{item.description}</p>
      <a className="meeting-deliverable__preview" href={inboxAsset(item.file)} target="_blank" rel="noopener noreferrer" aria-label={`View ${item.title} screenshot`}>
        <img src={inboxAsset(item.file)} alt={item.title} loading="lazy" decoding="async" />
      </a>
      <div className="meeting-deliverable__footer" style={{ flexWrap: 'wrap', gap: '8px' }}>
        <span>{item.tool}</span>
        <a href={inboxAsset(item.file)} target="_blank" rel="noopener noreferrer">View screenshot ↗</a>
      </div>
      {item.url && <a href={item.url} target="_blank" rel="noopener noreferrer" style={{ display: 'block', textAlign: 'center', padding: '10px 12px', marginTop: '10px', borderRadius: '8px', background: '#F4DCE6', color: '#793B55', fontWeight: 600, fontSize: '13px', textDecoration: 'none' }}>{item.action} ↗</a>}
    </article>
  )
  return (
    <article className="inbox-case executive-case-content re-case">
      <header className="inbox-case__header">
        <style>{`.re-case .appointment-support-grid { grid-template-columns: repeat(2, minmax(0, 1fr)) !important; } @media (max-width: 520px) { .re-case .appointment-support-grid { grid-template-columns: minmax(0, 1fr) !important; } }`}</style>
        <span className="inbox-case__eyebrow">04 / Appointment Setting & Acquisitions Handoff</span>
        <h2>From scheduled conversations to <em>seamless acquisitions handoffs.</em></h2>
        <p>A practical demonstration of seller appointment coordination, professional communication and organized handoffs to an acquisitions team.</p>
      </header>
      <div className="meeting-project re-project">
        <div className="meeting-project__intro">
          <span className="meeting-project__label">THE DELIVERABLES</span>
          <h3>A structured appointment coordination system.</h3>
          <p>Horizon Property Investments · Houston, Texas · Portfolio Demonstration</p>
          <div className="re-metrics">
            {[['Practice Events', '4'], ['Seller Callbacks', '3'], ['Practice Appointments', '1'], ['Communication Templates', '5']].map(([label, value]) => (
              <div key={label}><span>{label}</span><strong>{value}</strong></div>
            ))}
          </div>
        </div>
        <div className="meeting-deliverables re-deliverables">{card(appointmentResources[0], 0, true)}</div>
        <section style={{ marginTop: '24px' }}>
          <h3 style={{ marginBottom: '12px' }}>Appointment Coordination & Handoff</h3>
          <div className="meeting-deliverables re-deliverables appointment-support-grid">{appointmentResources.slice(1).map((item, i) => card(item, i + 1))}</div>
        </section>
      </div>
      <div className="inbox-case__details">
        <section><h3>The challenge</h3><p>Acquisitions teams need clear appointment schedules, consistent seller communication and complete lead information before reviewing potential opportunities.</p></section>
        <section><h3>My approach</h3><p>Organized a dedicated Central Time calendar, prepared reusable confirmation and reminder templates, documented a sample acquisitions handoff and reused the existing follow-up tracker.</p></section>
        <section className="inbox-case__result"><h3>The result</h3><p>A coordinated practice workflow with three seller callbacks, one acquisitions appointment, five communication templates and a structured handoff brief. No actual sellers were contacted or invited.</p></section>
      </div>
      <footer className="inbox-case__footer">
        <span className="re-tools" style={{ flexWrap: 'wrap' }}>
          <span>Tools:</span>
          {[['Google Calendar', '#4285F4'], ['Google Docs', '#4285F4'], ['Google Sheets', '#188038']].map(([name, color]) => (
            <span key={name} style={{ display: 'inline-flex', alignItems: 'center', gap: '4px', color, fontWeight: 600 }}>
              {name === 'Google Calendar' ? (
                <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><rect x="2" y="2" width="20" height="20" rx="3" fill="#4285F4"/><rect x="6" y="6" width="12" height="12" fill="#fff"/><path fill="#34A853" d="M18 6h4v12h-4z"/><path fill="#FBBC04" d="M6 18h12v4H6z"/><path fill="#EA4335" d="M18 18h4l-4 4z"/><text x="12" y="15" textAnchor="middle" fontSize="8" fontWeight="bold" fill="#4285F4">31</text></svg>
              ) : (
                <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><path fill={color} d="M4 2h11l5 5v15H4z"/><path fill="#ffffff" opacity=".45" d="M15 2v5h5z"/><path fill="none" stroke="#fff" strokeWidth="1.2" d={name === 'Google Sheets' ? 'M7 10h10v8H7zM7 14h10M12 10v8' : 'M7 11h10M7 14h10M7 17h7'}/></svg>
              )}
              {name}
            </span>
          ))}
        </span>
        <span>04 / Appointment Setting & Acquisitions Handoff</span>
      </footer>
    </article>
  )
}

const transactionResources = [
  { title: 'Transaction Coordination Dashboard', phase: 'REPORT', files: ['transaction-coordination-dashboard.png'], tool: 'Google Sheets', url: 'https://docs.google.com/spreadsheets/d/1W724FuSnzkVtq4Cd-2tkYS_M77rY_iekyjJN4sG0Tdo/edit?usp=sharing', action: 'Explore dashboard', description: 'Monitor transaction performance, upcoming closings, task completion and overdue requirements.' },
  { title: 'Real Estate Transaction Tracker', phase: 'TRACK', files: ['transaction-tracker.png'], tool: 'Google Sheets', url: 'https://docs.google.com/spreadsheets/d/1W724FuSnzkVtq4Cd-2tkYS_M77rY_iekyjJN4sG0Tdo/edit?gid=1921889566#gid=1921889566', action: 'Open transaction tracker', description: 'Manage property records, purchase prices, contract dates, transaction stages and closing deadlines.' },
  { title: 'Contract-to-Closing Checklist', phase: 'MONITOR', files: ['contract-to-closing-checklist.png'], tool: 'Google Sheets', url: 'https://docs.google.com/spreadsheets/d/1W724FuSnzkVtq4Cd-2tkYS_M77rY_iekyjJN4sG0Tdo/edit?gid=1803896075#gid=1803896075', action: 'Open closing checklist', description: 'Track milestone requirements, assigned responsibilities, priorities and overdue tasks.' },
  { title: 'Contract-to-Closing Operational Checklist', phase: 'STANDARDIZE', files: ['contract-to-closing-document.png', 'closing-post-closing-document.png'], tool: 'Google Docs', url: 'https://docs.google.com/document/d/1VvSLoN1Ydko1-hXFCAIC9nXMLT05h1Iy/edit?usp=sharing&ouid=118308618685058758490&rtpof=true&sd=true', action: 'Read full document', description: 'A two-page operational checklist covering transaction requirements, closing preparation, post-closing documentation and escalation.' },
]

function TransactionCase() {
  return (
    <article className="inbox-case executive-case-content re-case transaction-case">
      <style>{`
        .re-case.transaction-case .transaction-grid { display:grid; grid-template-columns:repeat(2,minmax(0,1fr)) !important; grid-auto-rows:1fr; align-items:stretch; gap:16px; }
        .transaction-case .transaction-grid > .meeting-deliverable { display:flex; flex-direction:column; min-width:0; height:100%; box-sizing:border-box; grid-column:auto !important; }
        .transaction-case .transaction-grid h3 { min-height:2.7em; }
        .transaction-case .transaction-grid article > p { flex:1; }
        .transaction-case .transaction-previews { display:grid; grid-template-columns:minmax(0,1fr); gap:8px; margin-top:12px; }
        .transaction-case .transaction-previews.is-double { grid-template-columns:repeat(2,minmax(0,1fr)); }
        .transaction-case .transaction-shot { min-width:0; display:flex; flex-direction:column; gap:6px; text-decoration:none; color:inherit; }
        .transaction-case .transaction-shot-frame { height:210px; display:flex; align-items:center; justify-content:center; overflow:hidden; background:rgba(216,167,189,.10); border-radius:8px; border:1px solid rgba(216,167,189,.25); }
        .transaction-case .transaction-shot-frame img { display:block; width:100%; height:100%; object-fit:contain; transition:transform .25s ease; }
        .transaction-case .transaction-shot:hover img { transform:scale(1.025); }
        .transaction-case .transaction-shot-label { font-size:11px; text-align:center; min-height:3em; line-height:1.4; }
        .transaction-case .transaction-resource { display:block; text-align:center; padding:10px 12px; margin-top:10px; border-radius:8px; background:#F4DCE6; color:#793B55; font-weight:600; font-size:13px; text-decoration:none; transition:background .2s ease; }
        .transaction-case .transaction-resource:hover { background:#EBCAD8; }
        .transaction-case a:focus-visible { outline:2px solid #BF315E; outline-offset:3px; }
        @media(max-width:520px) { .re-case.transaction-case .transaction-grid { grid-template-columns:minmax(0,1fr) !important; grid-auto-rows:auto; } .transaction-case .transaction-grid h3 { min-height:0; } }
        @media(prefers-reduced-motion:reduce) { .transaction-case .transaction-shot-frame img,.transaction-case .transaction-resource { transition:none; } .transaction-case .transaction-shot:hover img { transform:none; } }
      `}</style>
      <header className="inbox-case__header">
        <span className="inbox-case__eyebrow">05 / Transaction Coordination</span>
        <h2>From signed contracts to <em>organized closings.</em></h2>
        <p>A centralized transaction coordination system designed to monitor acquisition milestones, manage deadlines, track documentation and support a smooth contract-to-closing process.</p>
      </header>
      <div className="meeting-project re-project">
        <div className="meeting-project__intro">
          <span className="meeting-project__label">THE DELIVERABLES</span>
          <h3>A complete contract-to-closing management system.</h3>
          <p>Horizon Property Investments · Houston, Texas · Portfolio Demonstration</p>
          <div className="re-metrics">
            {[['Practice Transactions','5'],['Active Purchase Value','$560K'],['Checklist Tasks','20'],['Task Completion','52.6%']].map(([label,value]) => <div key={label}><span>{label}</span><strong>{value}</strong></div>)}
          </div>
        </div>
        <div className="meeting-deliverables re-deliverables transaction-grid">
          {transactionResources.map((item,index) => (
            <article className="meeting-deliverable" key={item.title}>
              <div className="meeting-deliverable__top"><span className="meeting-deliverable__number">{String(index+1).padStart(2,'0')}</span><span className="meeting-deliverable__phase">{item.phase}</span></div>
              <h3>{item.title}</h3><p>{item.description}</p>
              <div className={`transaction-previews ${item.files.length === 2 ? 'is-double' : ''}`}>
                {item.files.map((file,page) => (
                  <a key={file} className="transaction-shot" href={inboxAsset(file)} target="_blank" rel="noopener noreferrer" aria-label={`Open ${item.title}${item.files.length === 2 ? ` page ${page+1}` : ' screenshot'} full size`}>
                    <span className="transaction-shot-frame"><img src={inboxAsset(file)} alt={item.files.length === 2 ? ['Contract-to-Closing','Closing & Post-Closing'][page] : item.title} loading="lazy" decoding="async" /></span>
                    <span className="transaction-shot-label">{item.files.length === 2 ? <>{['Contract-to-Closing','Closing & Post-Closing'][page]}<br/>View page {page+1} ↗</> : 'View screenshot ↗'}</span>
                  </a>
                ))}
              </div>
              <div className="meeting-deliverable__footer"><span>{item.tool}</span></div>
              <a className="transaction-resource" href={item.url} target="_blank" rel="noopener noreferrer">{item.action} ↗</a>
            </article>
          ))}
        </div>
      </div>
      <div className="inbox-case__details">
        <section><h3>The challenge</h3><p>Managing multiple transactions, deadlines and documentation requirements.</p></section>
        <section><h3>My approach</h3><p>Centralized transaction records, milestone tracking, reporting and standardized operational procedures.</p></section>
        <section className="inbox-case__result"><h3>The result</h3><p>Five practice transactions and 20 checklist tasks organized into one coordinated system. No actual transactions were executed.</p></section>
      </div>
      <footer className="inbox-case__footer">
        <span className="re-tools" style={{flexWrap:'wrap'}}><span>Tools:</span>
          {[['Google Sheets','#188038'],['Google Docs','#4285F4']].map(([name,color]) => <span key={name} style={{display:'inline-flex',alignItems:'center',gap:'4px',color,fontWeight:600}}><svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><path fill={color} d="M4 2h11l5 5v15H4z"/><path fill="#fff" opacity=".45" d="M15 2v5h5z"/><path fill="none" stroke="#fff" strokeWidth="1.2" d={name==='Google Sheets'?'M7 10h10v8H7zM7 14h10M12 10v8':'M7 11h10M7 14h10M7 17h7'}/></svg>{name}</span>)}
        </span><span>05 / Transaction Coordination</span>
      </footer>
    </article>
  )
}

export function RealEstatePanel() {
  const [activeCase, setActiveCase] = useState(0)
  return (
    <div className="ppanel ppanel--window inbox-window">
      <div className="ppanel__bar">
        <span
          className="ppanel__dots"
          aria-hidden="true"
        >
          <i />
          <i />
          <i />
        </span>

        <span className="ppanel__url">
          <span className="ppanel__url-host">
            Real Estate Operations
          </span>
          {' / case studies'}
        </span>
      </div>

      <nav className="executive-case-tabs" aria-label="Real estate projects">
        {['Lead Generation & Property Research', 'CRM & Pipeline Management', 'Cold Calling & Seller Qualification', 'Appointment Setting & Acquisitions Handoff', 'Transaction Coordination'].map((title, index) => (
          <button key={title} type="button" className={`executive-case-tab ${activeCase === index ? 'is-active' : ''}`} aria-pressed={activeCase === index} onClick={() => setActiveCase(index)}>
            <span className="executive-case-tab__number">{String(index + 1).padStart(2, '0')}</span>
            <span>{title}</span>
          </button>
        ))}
      </nav>

      <div className="inbox-gallery" key={activeCase}>
        {activeCase === 4 ? <TransactionCase /> : activeCase === 3 ? <AppointmentCase /> : activeCase === 2 ? <SellerQualificationCase /> : activeCase === 1 ? <CRMCase /> : (
        <article className="inbox-case executive-case-content re-case">
          <header className="inbox-case__header">
            <span className="inbox-case__eyebrow">
              01 / Lead Generation & Property Research
            </span>

            <h2>
              From property listings to{' '}
              <em>actionable lead intelligence.</em>
            </h2>

            <p>
              A structured real estate research workflow
              demonstrating how I source, research,
              organize and prioritize property leads
              to support investment and acquisition teams.
            </p>
          </header>

          <div className="meeting-project re-project">
            <div className="meeting-project__intro">
              <span className="meeting-project__label">
                THE DELIVERABLES
              </span>

              <h3>
                A structured property lead generation system.
              </h3>

              <p>
                Houston, Texas · Property Research · November 2026
              </p>

              <ResearchMetrics />
            </div>

            <div className="meeting-deliverables re-deliverables">
             {[
  realEstateDeliverables[5],
  ...realEstateDeliverables.filter(
    (item) => item.number !== '06'
  ),
].map((item, index) => (
                <article
                  className={`meeting-deliverable ${
                    item.number === '06'
                      ? 're-featured'
                      : ''
                  }`}
                  key={item.number}
                >
                  <div className="meeting-deliverable__top">
                  <span className="meeting-deliverable__number">
  {String(index + 1).padStart(2, '0')}
</span>

                    <span className="meeting-deliverable__phase">
                      {item.phase}
                    </span>
                  </div>

                  <h3>{item.title}</h3>
                  <p>{item.description}</p>

                  <a
                    className="meeting-deliverable__preview"
                    href={inboxAsset(item.file)}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Open ${item.title} in a new tab`}
                  >
                    <img
                      src={inboxAsset(item.file)}
                      alt={item.title}
                      loading="lazy"
                      decoding="async"
                    />
                  </a>

                  <div className="meeting-deliverable__footer">
  <span>{item.tool}</span>

  <a
    href={
      item.number === '06'
        ? 'https://docs.google.com/spreadsheets/d/1bYVV9aYuxvTMYrt3hHmCLsTlMHI0bswIvlLNEy1qac8/edit?usp=sharing'
        : inboxAsset(item.file)
    }
    target="_blank"
    rel="noopener noreferrer"
  >
    {item.number === '06'
      ? 'View Full Workbook ↗'
      : 'View screenshot ↗'}
  </a>
</div>
                </article>
              ))}
            </div>

            <ResearchWorkflow />
          </div>

          <div className="inbox-case__details">
            <section>
              <h3>The challenge</h3>

              <p>
                Real estate acquisition teams need organized
                property information to identify potential
                opportunities without spending unnecessary
                time reviewing scattered listings and
                incomplete records.
              </p>
            </section>

            <section>
              <h3>My approach</h3>

              <p>
                I use targeted property searches, review
                listing descriptions, cross-check available
                property information, document market values,
                and maintain a centralized lead database
                with standardized categories, research
                statuses and priority levels.
              </p>
            </section>

            <section className="inbox-case__result">
              <h3>The result</h3>

              <p>
                An organized database of 50 property leads,
                including 43 recorded active listings and
                17 preliminary high-priority opportunities.
                Unconfirmed ownership, occupancy and equity
                information is flagged for further research
                before outreach or acquisition decisions.
              </p>
            </section>
          </div>

          <footer className="inbox-case__footer">
            <span>
              <ResearchTools />
            </span>

            <span>
              01 / Lead Generation & Property Research
            </span>
          </footer>
        </article>
        )}
      </div>
    </div>
  )
}

/* ========================================
   PLAN PANEL
======================================== */

export function PlanPanel() {
  return (
    <div className="ppanel ppanel--frame">
      <FrameBar
        host="yourdomain.com"
        path="/sample-plan"
      />

      <LiveFrame
        src="/placeholders/sample-plan.html"
        title="Sample document"
      />
    </div>
  )
}

/* ========================================
   FEATURED PROJECT BUILDS
======================================== */

type Build = {
  id: string
  label: string
  src: string
  path: string
  Icon: Icon
}

const BUILDS: Build[] = [
  {
    id: 'ticketing',
    label: 'Featured Project One',
    src: '/placeholders/sample-plan.html?doc=1',
    path: '/featured-one',
    Icon: Ticket,
  },
  {
    id: 'framework',
    label: 'Featured Project Two',
    src: '/placeholders/sample-plan.html?doc=2',
    path: '/featured-two',
    Icon: Robot,
  },
  {
    id: 'workflow',
    label: 'Featured Project Three',
    src: '/placeholders/sample-plan.html?doc=3',
    path: '/featured-three',
    Icon: FlowArrow,
  },
]

function BuildPanel({ build }: { build: Build }) {
  return (
    <div className="ppanel ppanel--frame">
      <FrameBar
        host="yourdomain.com"
        path={build.path}
      />

      <LiveFrame
        src={build.src}
        title={build.label}
      />
    </div>
  )
}

export const TicketingPanel = () => (
  <BuildPanel build={BUILDS[0]} />
)

export const FrameworkPanel = () => (
  <BuildPanel build={BUILDS[1]} />
)

export const WorkflowPanel = () => (
  <BuildPanel build={BUILDS[2]} />
)

/* ========================================
   FRAME BAR
======================================== */

function FrameBar({
  host,
  path,
}: {
  host: string
  path: string
}) {
  return (
    <div className="ppanel__bar">
      <span className="ppanel__dots" aria-hidden="true">
        <i />
        <i />
        <i />
      </span>

      <span className="ppanel__url">
        <span className="ppanel__url-host">
          {host}
        </span>

        <span className="ppanel__url-path">
          {path}
        </span>
      </span>
    </div>
  )
}

/* ========================================
   LIVE FRAME
======================================== */

const FRAME_DELAY_MS = 440

function LiveFrame({
  src,
  title,
}: {
  src: string
  title: string
}) {
  const [ready, setReady] = useState(false)
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    const id = window.setTimeout(
      () => setMounted(true),
      FRAME_DELAY_MS
    )

    return () => window.clearTimeout(id)
  }, [])

  return (
    <div className="ppanel__stage">
      {!ready && (
        <div
          className="ppanel__skeleton"
          aria-hidden="true"
        />
      )}

      {mounted && (
        <iframe
          className="ppanel__iframe"
          src={src}
          title={title}
          loading="eager"
          onLoad={() => setReady(true)}
          data-ready={ready ? 'true' : 'false'}
        />
      )}
    </div>
  )
}
/* ========================================
   SKINCARE CAMPAIGN
======================================== */

const skincareProducts = [
  {
    title: 'Deep Cleansing Foam',
    file: 'poremizing-deep-cleansing-foam.png',
  },
  {
    title: 'Quick Clay Stick Mask',
    file: 'poremizing-quick-clay-stick-mask.png',
  },
  {
    title: 'Clear Toner',
    file: 'poremizing-clear-toner.png',
  },
  {
    title: 'Fresh Ampoule',
    file: 'poremizing-fresh-ampoule.png',
  },
  {
    title: 'Light Gel Cream',
    file: 'poremizing-light-gel-cream.png',
  },
]
export function SkincarePanel() {
  
  const skincareHeroConfig = {
    poster: 'Romanticize Your Skincare Ritual.png',
    badge: 'SLOW BEAUTY CLUB',
   marquee: [
  'romanticize your skincare ritual',
  'a little moment for yourself',
  'slow beauty club',
  'glow at your own pace',
  'SKIN1004',
],
secondaryMarquee: [
  '✿ POREMIZING COLLECTION',
  '✿ YOUR DAILY SKINCARE RITUAL',
  '✿ MADE FOR YOUR MOMENTS',
],
  }

    const skincareSlides = [
    {
      title: 'The Poremizing Collection',
      image: 'SKIN1004 Poremizing Collection – Instagram Carousel.png',
    },
    {
      title: 'Deep Cleansing Foam',
      image: 'poremizing-deep-cleansing-foam.png',
    },
    {
      title: 'Quick Clay Stick Mask',
      image: 'poremizing-quick-clay-stick-mask.png',
    },
    {
      title: 'Clear Toner',
      image: 'poremizing-clear-toner.png',
    },
    {
      title: 'Fresh Ampoule',
      image: 'poremizing-fresh-ampoule.png',
    },
    {
      title: 'Light Gel Cream',
      image: 'poremizing-light-gel-cream.png',
    },
    {
      title: 'Your Skincare Routine',
      image: 'poremizing-skincare-routine.png',
    },
  ]

  const [activeSlide, setActiveSlide] = useState(0)
  const carouselTrackRef = useRef<HTMLDivElement | null>(null)
  
  const heroPosterRef = useRef<HTMLDivElement | null>(null)
  const heroSectionRef = useRef<HTMLElement | null>(null)

  const handleHeroPointerMove = (
    event: MouseEvent<HTMLDivElement>
  ) => {
    if (window.matchMedia('(hover: none), (pointer: coarse)').matches) {
      return
    }

    const poster = heroPosterRef.current
    if (!poster) return

    const bounds = event.currentTarget.getBoundingClientRect()
    const x = (event.clientX - bounds.left) / bounds.width
    const y = (event.clientY - bounds.top) / bounds.height

    const rotateY = (x - 0.5) * 12
    const rotateX = (0.5 - y) * 10

    poster.style.transform =
      `rotateX(${rotateX}deg) rotateY(${rotateY}deg)`
  }

  const handleHeroPointerLeave = () => {
    if (heroPosterRef.current) {
      heroPosterRef.current.style.transform =
        'rotateX(0deg) rotateY(0deg)'
    }
  }

    const goToSlide = (index: number) => {
    const track = carouselTrackRef.current
    if (!track) return

    const slide = track.children[index] as HTMLElement
    if (!slide) return

    const scrollPosition =
      slide.offsetLeft -
      (track.clientWidth - slide.clientWidth) / 2

    track.scrollTo({
      left: scrollPosition,
      behavior: 'smooth',
    })

    setActiveSlide(index)
  }

  const showPreviousSlide = () => {
    const previousIndex =
      (activeSlide - 1 + skincareSlides.length) %
      skincareSlides.length

    goToSlide(previousIndex)
  }

  const showNextSlide = () => {
    const nextIndex =
      (activeSlide + 1) % skincareSlides.length

    goToSlide(nextIndex)
  }
  useEffect(() => {
    const elements = document.querySelectorAll(
      '.skincare-campaign .sk-reveal'
    )

    if (
      window.matchMedia(
        '(prefers-reduced-motion: reduce)'
      ).matches
    ) {
      elements.forEach((el) =>
        el.classList.add('is-visible')
      )
      useEffect(() => {
  const hero = heroSectionRef.current

  if (!hero || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    return
  }

  const scrollContainer = hero.closest('.ppanel__scroll')

  if (!scrollContainer) return

  const updateParallax = () => {
    const heroRect = hero.getBoundingClientRect()
    const containerRect = scrollContainer.getBoundingClientRect()

    const progress =
      (containerRect.bottom - heroRect.top) /
      (containerRect.height + heroRect.height)

    const offset = (0.5 - progress) * 18

    hero.style.setProperty('--skc-copy-parallax', `${offset * 0.45}px`)
    hero.style.setProperty('--skc-poster-parallax', `${-offset}px`)
  }

  scrollContainer.addEventListener('scroll', updateParallax, { passive: true })
  updateParallax()

  return () => {
    scrollContainer.removeEventListener('scroll', updateParallax)
  }
}, [])
      return
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible')
            observer.unobserve(entry.target)
          }
        })
      },
           {
        root: document.querySelector(
          '.skincare-window .ppanel__scroll'
        ),
        threshold: 0.12,
      }
    )

    elements.forEach((el) => observer.observe(el))

    return () => observer.disconnect()
  }, [])

  return (
    <div className="ppanel ppanel--window inbox-window skincare-window">
      <style>{`
       .skincare-window .ppanel__scroll {
  background: #fff8fb;
  height: calc(100% - 48px);
  overflow-y: auto;
  overscroll-behavior: contain;
  scrollbar-width: thin;
  scrollbar-color: #d6a5ba transparent;
}

       .skincare-campaign {
  --sk-pink: #e9b7ca;
  --sk-deep: #743e55;
  --sk-ink: #392a32;
  --sk-soft: #f8e8ef;

  position: relative;
  isolation: isolate;
  color: var(--sk-ink);
  overflow: hidden;
  background: #fff5f8;
  font-family: inherit;
}

.skincare-campaign > :not(.skc-bg) {
  position: relative;
  z-index: 1;
}

.skc-bg {
  position: absolute;
  inset: 0;
  z-index: 0;
  overflow: hidden;
  pointer-events: none;
  background: #fff3f7;
}




.skc-bg__wash {
  position: absolute;
  inset: 0;
  background:
    radial-gradient(circle at 15% 15%, #fff1f6 0, transparent 40%),
    radial-gradient(circle at 85% 40%, #fcecf3 0, transparent 44%),
    linear-gradient(135deg, #fff7fa, #fceef4 55%, #fff8fb);
}






.skc-bg__gingham {
  position: absolute;
  inset: 0;
  opacity: 0.22;
  background-color: #fbeaf1;
  background-image:
    linear-gradient(
      90deg,
      rgba(218, 145, 174, 0.24) 50%,
      transparent 50%
    ),
    linear-gradient(
      rgba(218, 145, 174, 0.38) 50%,
      transparent 50%
    );
  background-size: 64px 64px;
}




.skc-bg__grain {
  position: absolute;
  inset: 0;
  opacity: 0.12;
  background-image: radial-gradient(
    #a66d83 0.45px,
    transparent 0.6px
  );
  background-size: 5px 5px;
}

.skc-bg__glows {
  position: absolute;
  inset: 0;
}

.skc-bg__orb {
  position: absolute;
  display: block;
  border-radius: 50%;
  background: #f4c8d9;
  filter: blur(2px);
  opacity: 0.38;
}

.skc-bg__orb--one {
  width: 180px;
  height: 180px;
  top: 8%;
  left: -65px;
}

.skc-bg__orb--two {
  width: 120px;
  height: 120px;
  top: 35%;
  right: -35px;
}

.skc-bg__orb--three {
  width: 210px;
  height: 210px;
  top: 62%;
  left: 12%;
}

.skc-bg__orb--four {
  width: 150px;
  height: 150px;
  bottom: 3%;
  right: 8%;
}

.skc-bg__details {
  position: absolute;
  inset: 0;
}

.skc-bg__sparkle {
  position: absolute;
  color: #b97896;
  font-size: 25px;
  opacity: 0.55;
}

.skc-bg__sparkle--one {
  top: 12%;
  left: 48%;
}

.skc-bg__sparkle--two {
  top: 45%;
  right: 8%;
}

.skc-bg__sparkle--three {
  bottom: 12%;
  left: 6%;
}

.skc-bg__petal {
  position: absolute;
  width: 20px;
  height: 32px;
  border-radius: 100% 0 100% 0;
  background: #e9b7ca;
  opacity: 0.35;
}

.skc-bg__petal--one {
  top: 22%;
  right: 20%;
  transform: rotate(35deg);
}

.skc-bg__petal--two {
  top: 70%;
  right: 15%;
  transform: rotate(85deg);
}

.skc-bg__petal--three {
  bottom: 18%;
  left: 35%;
  transform: rotate(-35deg);
}

/* =====================================
   SKINCARE HERO — POST 01
===================================== */

.skc-hero {
  --hero-ink: #59434d;
  --hero-rose: #d5a0b5;
  --hero-pink: #f7e5ed;
  --hero-berry: #a87990;

  position: relative;
  isolation: isolate;
  min-height: 700px;
  padding: 72px clamp(34px, 6vw, 88px) 110px;
  overflow: hidden;
  background: transparent;
  color: var(--hero-ink);
}

/* Main two-column layout */

.skc-hero__main {
  position: relative;
  z-index: 2;
  display: grid;
  grid-template-columns: 1.05fr .95fr;
  align-items: center;
  gap: 32px;
  min-height: 480px;
}

/* Headline and copy */

.skc-hero__copy {translate: 0 var(--skc-copy-parallax, 0px);
  position: relative;
  z-index: 3;
}

.skc-hero__eyebrow {
  display: inline-block;
  font-size: 10px;
  font-weight: 600;
  letter-spacing: .2em;
  color: #98677d;
  opacity: 0;
  animation: skc-hero-fade .8s ease .2s forwards;
}

.skc-hero__title {
  margin: 26px 0 24px;
  font-family: Georgia, 'Times New Roman', serif;
  font-size: clamp(54px, 7vw, 96px);
  font-weight: 700;
  line-height: .96;
  letter-spacing: -.065em;
  color: var(--hero-ink);
}

.skc-hero__line {
  display: block;
  overflow: hidden;
  padding: 0 5px 8px 0;
}

.skc-hero__word {
  display: inline-block;
  transform: translateY(115%);
  animation: skc-hero-word-rise .9s cubic-bezier(.2,.75,.25,1) forwards;
}

.skc-hero__line:nth-child(1) .skc-hero__word {
  animation-delay: .45s;
}

.skc-hero__line:nth-child(2) .skc-hero__word {
  animation-delay: .68s;
}

.skc-hero__line:nth-child(3) .skc-hero__word {
  animation-delay: .91s;
}

.skc-hero__title em {
  color: var(--hero-rose);
  font-family: Georgia, 'Times New Roman', serif;
  font-weight: 400;
  font-style: italic;
}

.skc-hero__description {
  max-width: 370px;
  margin: 0;
  color: #806b76;
  font-size: 14px;
  line-height: 1.9;
  opacity: 0;
  animation: skc-hero-fade-up .8s ease 1.25s forwards;
}

.skc-hero__footer {
  margin-top: 34px;
  color: #a17b8c;
  font-size: 10px;
  letter-spacing: .15em;
  opacity: 0;
  animation: skc-hero-fade-up .8s ease 1.5s forwards;
}

/* Poster */

.skc-hero__visual {translate: 0 var(--skc-poster-parallax, 0px);
  position: relative;
  display: grid;
  place-items: center;
  min-width: 0;
  perspective: 1000px;
}

.skc-hero__poster {
  position: relative;
  width: min(100%, 440px);
  min-height: 420px;
  display: grid;
  place-items: center;
  transform-origin: center;
  animation:
    skc-hero-poster-drop 1.15s cubic-bezier(.2,.8,.25,1) .35s both,
    skc-hero-poster-float 6s ease-in-out 1.65s infinite;
  transition: transform .25s ease-out;
}

.skc-hero__poster img {
  display: block;
  width: 100%;
  max-height: 480px;
  object-fit: contain;
  filter: drop-shadow(0 22px 28px #a66d8330);
}

.skc-hero__placeholder {
  display: none;
  width: 85%;
  min-height: 360px;
  padding: 40px 24px;
  border: 1px solid #e8bfd0;
  background: #fff5f8;
  color: var(--hero-berry);
  text-align: center;
  place-content: center;
  gap: 14px;
}

.skc-hero__placeholder span {
  font-size: 11px;
  letter-spacing: .2em;
}

.skc-hero__placeholder strong {
  font-family: Georgia, serif;
  font-size: 30px;
  font-weight: 400;
}

.skc-hero__placeholder small {
  font-size: 10px;
  color: #a17b8c;
}

.skc-hero__poster.is-missing .skc-hero__placeholder {
  display: grid;
}

/* Slow Beauty Club badge */


.skc-hero__badge {
  position: absolute;
  z-index: 5;
  right: 8%;
bottom: 12%;
  width: 112px;
  height: 112px;
  display: grid;
  place-items: center;
  border: 1px solid #e8b9cc;
  border-radius: 50%;
  background: rgba(255, 244, 248, .94);
  color: #a66d83;
  box-shadow: 0 5px 18px rgba(166, 109, 131, .12);
  transition: transform .35s ease, box-shadow .35s ease;
}

.skc-hero__badge:hover {
  transform: scale(1.06);
  box-shadow: 0 8px 22px rgba(166, 109, 131, .18);
}

.skc-hero__badge-text {
  position: absolute;
  inset: 0;
  display: grid;
  place-items: center;
  padding: 9px;
  border-radius: 50%;
  text-align: center;
  font-family: Georgia, serif;
  font-size: 8px;
  line-height: 1.5;
  letter-spacing: .16em;
  animation: skc-hero-badge-rotate 24s linear infinite;
}

.skc-hero__badge-center {
  font-size: 25px;
  color: #c987a2;
}


/* Background orbs and sparkles */

.skc-hero__orbs {
  position: absolute;
  inset: 0;
  z-index: 0;
  overflow: hidden;
  pointer-events: none;
}

.skc-hero__orb {
  position: absolute;
  display: block;
  border-radius: 50%;
  background: #e9b7ca;
  filter: blur(3px);
  opacity: .22;
  animation: skc-hero-orb-drift 12s ease-in-out infinite alternate;
}

.skc-hero__orb--one {
  width: 150px;
  height: 150px;
  top: 12%;
  right: 8%;
}

.skc-hero__orb--two {
  width: 110px;
  height: 110px;
  top: 48%;
  left: -35px;
  animation-delay: -4s;
}

.skc-hero__orb--three {
  width: 180px;
  height: 180px;
  bottom: 8%;
  right: 22%;
  animation-delay: -7s;
}

.skc-hero__sparkle {
  position: absolute;
  color: #b97896;
  font-size: 22px;
  opacity: .5;
  animation: skc-hero-sparkle 4s ease-in-out infinite alternate;
}

.skc-hero__sparkle--one {
  top: 18%;
  left: 46%;
}

.skc-hero__sparkle--two {
  top: 55%;
  right: 5%;
  animation-delay: -1.5s;
}

.skc-hero__sparkle--three {
  bottom: 18%;
  left: 8%;
  animation-delay: -2.5s;
}

/* Two overlapping marquee ribbons */


.skc-hero__ribbons {
  position: absolute;
  z-index: 6;
  left: -5%;
  right: -5%;
  bottom: 28px;
  height: 125px;
  pointer-events: none;
}

.skc-hero__ribbon {
  position: absolute;
  left: -2%;
  width: 106%;
  overflow: hidden;
  white-space: nowrap;
  pointer-events: auto;
}

.skc-hero__ribbon--pink {
  top: 12px;
  padding: 14px 0;
  background: #f5dce7;
  color: #9b647b;
  transform: rotate(-3.5deg);
}

.skc-hero__ribbon--berry {
  top: 65px;
  padding: 11px 0;
  background: #d9a9bd;
  color: #fff8fb;
  transform: rotate(2.5deg);
}

.skc-hero__ribbon-track {
  display: flex;
  width: max-content;
}

.skc-hero__ribbon-content {
  display: flex;
  align-items: center;
  flex-shrink: 0;
  gap: 30px;
  padding-right: 30px;
  animation: skc-hero-marquee 34s linear infinite;
}

.skc-hero__ribbon--berry .skc-hero__ribbon-content {
  animation-direction: reverse;
  animation-duration: 42s;
}

.skc-hero__ribbon-content span {
  display: inline-flex;
  align-items: center;
  gap: 22px;
  font-family: Georgia, 'Times New Roman', serif;
  font-size: 20px;
  font-style: italic;
  letter-spacing: .025em;
}

.skc-hero__ribbon--berry .skc-hero__ribbon-content span {
  font-family: inherit;
  font-size: 10px;
  font-style: normal;
  font-weight: 500;
  letter-spacing: .18em;
}

.skc-hero__ribbon-content i {
  font-family: sans-serif;
  font-size: 17px;
  font-style: normal;
  color: #c1849e;
}

.skc-hero__ribbon--berry .skc-hero__ribbon-content i {
  color: #fff4f8;
}

.skc-hero__ribbon:hover .skc-hero__ribbon-content {
  animation-play-state: paused;
}


/* Animations */

@keyframes skc-hero-fade {
  to { opacity: 1; }
}

@keyframes skc-hero-fade-up {
  from {
    opacity: 0;
    transform: translateY(16px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@keyframes skc-hero-word-rise {
  to { transform: translateY(0); }
}

@keyframes skc-hero-poster-drop {
  0% {
    opacity: 0;
    transform: translateY(-65px) rotate(5deg);
  }
  75% {
    opacity: 1;
    transform: translateY(8px) rotate(-1deg);
  }
  100% {
    opacity: 1;
    transform: translateY(0) rotate(0);
  }
}

@keyframes skc-hero-poster-float {
  0%, 100% { translate: 0 0; }
  50% { translate: 0 -11px; }
}

@keyframes skc-hero-badge-rotate {
  to { transform: rotate(360deg); }
}

@keyframes skc-hero-orb-drift {
  from { transform: translate3d(0, 0, 0); }
  to { transform: translate3d(14px, -18px, 0); }
}

@keyframes skc-hero-sparkle {
  from {
    opacity: .25;
    transform: translateY(0) scale(.85);
  }
  to {
    opacity: .65;
    transform: translateY(-8px) scale(1.08);
  }
}

@keyframes skc-hero-marquee {
  from { transform: translateX(0); }
  to { transform: translateX(-50%); }
}

/* Responsive */

@media (max-width: 640px) {
  .skc-hero {
    min-height: 0;
    padding: 48px 26px 145px;
  }

  .skc-hero__main {
    grid-template-columns: 1fr;
    gap: 24px;
  }

  .skc-hero__title {
    font-size: clamp(48px, 13vw, 72px);
  }

  .skc-hero__poster {
    min-height: 300px;
    width: min(100%, 360px);
  }

  .skc-hero__poster img {
    max-height: 360px;
  }

  .skc-hero__badge {
    right: 0;
    bottom: 5%;
    width: 82px;
    height: 82px;
  }

  .skc-hero__ribbons {
    bottom: 22px;
  }

  .skc-hero__ribbon-content span {
    font-size: 16px;
  }

  .skc-hero__ribbon--berry .skc-hero__ribbon-content span {
    font-size: 9px;
  }
}

/* Reduced motion */

@media (prefers-reduced-motion: reduce) {
  .skc-hero__eyebrow,
  .skc-hero__word,
  .skc-hero__description,
  .skc-hero__footer {
    opacity: 1;
    transform: none;
    animation: none;
  }

  .skc-hero__poster,
  .skc-hero__badge-text,
  .skc-hero__orb,
  .skc-hero__sparkle,
  .skc-hero__ribbon-content {
    animation: none;
  }

  .skc-hero__poster {
    transform: none;
  }
}

        .skincare-campaign * {
          box-sizing: border-box;
        }

        .sk-reveal {
          opacity: 0;
          transform: translateY(32px);
          transition:
            opacity .75s ease,
            transform .75s cubic-bezier(.2,.7,.2,1);
        }

        .sk-reveal.is-visible {
          opacity: 1;
          transform: translateY(0);
        }

        
.sk-hero {
  min-height: 620px;
  padding: 64px clamp(36px, 6vw, 96px);
  display: grid;
  grid-template-columns: 1.05fr 0.95fr;
  align-items: center;
  gap: 36px;
  position: relative;
  isolation: isolate;
  background: transparent;
}

.sk-hero::before {
  content: '';
  position: absolute;
  width: 390px;
  height: 390px;
  border: 1px solid #e9c4d3;
  border-radius: 50%;
  right: 5%;
  top: 12%;
  z-index: -1;
  animation: sk-orbit 18s linear infinite;
}

.sk-hero__copy {
  position: relative;
  z-index: 2;
}

.sk-eyebrow {
  display: inline-flex;
  align-items: center;
  gap: 9px;
  font-size: 10px;
  letter-spacing: .2em;
  text-transform: uppercase;
  color: #9a637b;
  font-weight: 600;
}

.sk-eyebrow::before {
  content: '';
  width: 22px;
  height: 1px;
  background: currentColor;
}

.sk-hero h2 {
  margin: 26px 0 22px;
  font-family: Georgia, 'Times New Roman', serif;
  font-size: clamp(58px, 7.5vw, 108px);
  line-height: .92;
  letter-spacing: -.075em;
  font-weight: 700;
  max-width: 760px;
  color: #30232a;
}

.sk-hero h2 em {
  color: #bd7895;
  font-family: Georgia, 'Times New Roman', serif;
  font-weight: 400;
  font-style: italic;
}

.sk-hero p {
  max-width: 370px;
  font-size: 14px;
  line-height: 1.9;
  color: #806b76;
}

.sk-hero__note {
  margin-top: 34px;
  font-size: 10px;
  letter-spacing: .14em;
  color: #a17b8c;
  text-transform: uppercase;
}

.sk-hero__visual {
  position: relative;
  min-width: 0;
  display: grid;
  place-items: center;
  padding: 12px;
}

.sk-hero__visual img {
  display: block;
  width: 100%;
  max-width: 440px;
  max-height: 500px;
  object-fit: contain;
  filter: drop-shadow(0 24px 32px #a66d8335);
  animation: sk-float 5s ease-in-out infinite;
}

.sk-hero__stamp {
  position: absolute;
  right: 0;
  bottom: 9%;
  width: 94px;
  height: 94px;
  border-radius: 50%;
  display: grid;
  place-items: center;
  text-align: center;
  background: #edc6d6;
  color: #79465c;
  font-size: 9px;
  line-height: 1.5;
  letter-spacing: .1em;
  text-transform: uppercase;
  transform: rotate(10deg);
  box-shadow: 0 8px 24px #a66d8320;
}


/* =================================
   SKINCARE HERO — POST 01
================================= */

.skc-hero {
  --hero-ink: #392630;
  --hero-berry: #75455b;
  --hero-rose: #bd7895;
  --hero-blush: #f5dce7;

  position: relative;
  isolation: isolate;
  min-height: 680px;
  padding: 76px clamp(32px, 7vw, 100px) 130px;
  overflow: hidden;
  background: transparent;
}

.skc-hero__main {
  position: relative;
  z-index: 2;
  display: grid;
  grid-template-columns: 1.05fr .95fr;
  align-items: center;
  gap: 35px;
  max-width: 1200px;
  margin: 0 auto;
}

.skc-hero__copy {
  position: relative;
  z-index: 2;
}

.skc-hero__eyebrow {
  display: inline-block;
  color: #96677c;
  font-size: 10px;
  font-weight: 600;
  letter-spacing: .2em;
  opacity: 0;
  animation: skc-label-in .8s ease .25s forwards;
}

.skc-hero__title {
  margin: 25px 0 24px;
  color: var(--hero-ink);
  font-family: Georgia, 'Times New Roman', serif;
  font-size: clamp(55px, 7vw, 94px);
  font-weight: 700;
  line-height: .98;
  letter-spacing: -.065em;
}

.skc-hero__line {
  display: block;
  overflow: hidden;
  padding: 0 5px 7px 0;
}

.skc-hero__word {
  display: inline-block;
  transform: translateY(115%);
  animation: skc-word-rise .9s cubic-bezier(.2,.75,.25,1) forwards;
}

.skc-hero__line:nth-child(1) .skc-hero__word {
  animation-delay: .65s;
}

.skc-hero__line:nth-child(2) .skc-hero__word {
  animation-delay: .85s;
}

.skc-hero__line:nth-child(3) .skc-hero__word {
  animation-delay: 1.05s;
}

.skc-hero__title em {
  color: var(--hero-rose);
  font-weight: 400;
  font-style: italic;
}

.skc-hero__description {
  max-width: 370px;
  color: #806b76;
  font-size: 13px;
  line-height: 1.9;
  opacity: 0;
  animation: skc-label-in .8s ease 1.45s forwards;
}

.skc-hero__footer {
  margin-top: 34px;
  color: #a17b8c;
  font-size: 9px;
  letter-spacing: .17em;
  opacity: 0;
  animation: skc-label-in .8s ease 1.7s forwards;
}

.skc-hero__visual {
  position: relative;
  display: grid;
  place-items: center;
  min-width: 0;
  perspective: 1000px;
  animation: skc-poster-drop 1.2s cubic-bezier(.2,.8,.25,1) .35s both;
}

.skc-hero__poster {
  position: relative;
  width: 100%;
  max-width: 440px;
  transform-style: preserve-3d;
  transition: transform .35s ease-out;
}

.skc-hero__poster img {
  display: block;
  width: 100%;
  max-height: 490px;
  object-fit: contain;
  filter: drop-shadow(0 24px 28px #a66d8330);
  animation: skc-poster-float 5s ease-in-out 1.6s infinite;
}

.skc-hero__placeholder {
  display: none;
  min-height: 390px;
  padding: 35px;
  border: 1px dashed #c995ad;
  background: #fff5f8;
  color: var(--hero-berry);
  text-align: center;
  place-content: center;
  gap: 12px;
}

.skc-hero__poster.is-missing .skc-hero__placeholder {
  display: grid;
}

.skc-hero__placeholder span {
  font-size: 11px;
  letter-spacing: .2em;
}

.skc-hero__placeholder strong {
  font-family: Georgia, serif;
  font-size: 28px;
  font-weight: 400;
}

.skc-hero__placeholder small {
  font-size: 10px;
}

.skc-hero__badge {
  position: absolute;
  z-index: 3;
  right: -3%;
  bottom: 9%;
  width: 104px;
  height: 104px;
  display: grid;
  place-items: center;
  border: 1px solid #c58ca5;
  border-radius: 50%;
  background: #f1cbd9;
  color: #75455b;
  box-shadow: 0 8px 24px #a66d8320;
  transition: transform .4s ease;
}

.skc-hero__badge:hover {
  transform: scale(1.08);
}

.skc-hero__badge-text {
  position: absolute;
  inset: 8px;
  display: grid;
  place-items: center;
  border: 1px dashed #b47c95;
  border-radius: 50%;
  font-size: 8px;
  font-weight: 600;
  letter-spacing: .13em;
  text-align: center;
  animation: skc-badge-rotate 18s linear infinite;
}

.skc-hero__badge-center {
  font-size: 24px;
}

.skc-hero__orbs {
  position: absolute;
  inset: 0;
  z-index: 0;
  overflow: hidden;
  pointer-events: none;
}

.skc-hero__orb {
  position: absolute;
  display: block;
  border-radius: 50%;
  background: #e9b7ca;
  filter: blur(2px);
  opacity: .28;
  animation: skc-orb-drift 9s ease-in-out infinite alternate;
}

.skc-hero__orb--one {
  width: 125px;
  height: 125px;
  top: 12%;
  right: 8%;
}

.skc-hero__orb--two {
  width: 75px;
  height: 75px;
  top: 55%;
  left: 43%;
  animation-delay: -3s;
}

.skc-hero__orb--three {
  width: 105px;
  height: 105px;
  bottom: 10%;
  right: 28%;
  animation-delay: -5s;
}

.skc-hero__sparkle {
  position: absolute;
  color: #b97896;
  opacity: .55;
  font-size: 23px;
  animation: skc-sparkle-drift 5s ease-in-out infinite alternate;
}

.skc-hero__sparkle--one {
  top: 18%;
  left: 48%;
}

.skc-hero__sparkle--two {
  top: 48%;
  right: 7%;
  animation-delay: -2s;
}

.skc-hero__sparkle--three {
  bottom: 18%;
  left: 8%;
  animation-delay: -3s;
}

/* Layered marquee ribbons */

.skc-hero__ribbons {
  position: absolute;
  z-index: 4;
  left: -2%;
  right: -2%;
  bottom: 35px;
  display: grid;
  gap: 0;
  transform: rotate(-1.5deg);
}

.skc-hero__ribbon {
  width: 104%;
  overflow: hidden;
  white-space: nowrap;
}

.skc-hero__ribbon--pink {
  padding: 13px 0;
  background: #edc4d4;
  color: #75455b;
}

.skc-hero__ribbon--berry {
  width: 102%;
  margin-top: -2px;
  padding: 8px 0;
  background: #75455b;
  color: #fff2f7;
  transform: rotate(1deg);
}

.skc-hero__ribbon-track {
  display: flex;
  width: max-content;
  animation: skc-ribbon-left 32s linear infinite;
}

.skc-hero__ribbon--berry .skc-hero__ribbon-track {
  animation-name: skc-ribbon-right;
  animation-duration: 40s;
}

.skc-hero__ribbon:hover .skc-hero__ribbon-track {
  animation-play-state: paused;
}

.skc-hero__ribbon-content {
  display: flex;
  align-items: center;
  flex-shrink: 0;
  gap: 26px;
  padding-right: 26px;
  font-family: Georgia, serif;
  font-size: clamp(17px, 2.3vw, 25px);
  font-style: italic;
}

.skc-hero__ribbon--berry .skc-hero__ribbon-content {
  font-size: 12px;
  letter-spacing: .13em;
  text-transform: uppercase;
}

.skc-hero__ribbon-content i {
  font-family: sans-serif;
  font-size: 12px;
  font-style: normal;
}

/* Animations */

@keyframes skc-label-in {
  from {
    opacity: 0;
    transform: translateY(12px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@keyframes skc-word-rise {
  to {
    transform: translateY(0);
  }
}

@keyframes skc-poster-drop {
  0% {
    opacity: 0;
    transform: translateY(-65px) rotate(-5deg);
  }
  75% {
    opacity: 1;
    transform: translateY(8px) rotate(1deg);
  }
  100% {
    opacity: 1;
    transform: translateY(0) rotate(0);
  }
}

@keyframes skc-poster-float {
  0%, 100% {
    transform: translateY(0);
  }
  50% {
    transform: translateY(-11px);
  }
}

@keyframes skc-badge-rotate {
  to {
    transform: rotate(360deg);
  }
}

@keyframes skc-orb-drift {
  from {
    transform: translate3d(0, 0, 0);
  }
  to {
    transform: translate3d(14px, -18px, 0);
  }
}

@keyframes skc-sparkle-drift {
  from {
    transform: translateY(0) rotate(0);
  }
  to {
    transform: translateY(-10px) rotate(18deg);
  }
}

@keyframes skc-ribbon-left {
  from {
    transform: translateX(0);
  }
  to {
    transform: translateX(-50%);
  }
}

@keyframes skc-ribbon-right {
  from {
    transform: translateX(-50%);
  }
  to {
    transform: translateX(0);
  }
}

/* Responsive */

@media (max-width: 640px) {
  .skc-hero {
    min-height: 900px;
    padding: 48px 26px 150px;
  }

  .skc-hero__main {
    grid-template-columns: 1fr;
    gap: 25px;
  }

  .skc-hero__title {
    font-size: clamp(52px, 13vw, 76px);
  }

  .skc-hero__visual {
    width: 100%;
  }

  .skc-hero__poster {
    max-width: 330px;
  }

  .skc-hero__poster img {
    max-height: 350px;
  }

  .skc-hero__badge {
    right: 2%;
    bottom: 5%;
    width: 84px;
    height: 84px;
  }

  .skc-hero__ribbons {
    bottom: 35px;
  }

  .skc-hero__ribbon-content {
    font-size: 16px;
  }
}

@media (hover: none), (pointer: coarse) {
  .skc-hero__poster {
    transition: none;
  }
}

@media (prefers-reduced-motion: reduce) {
  .skc-hero__eyebrow,
  .skc-hero__word,
  .skc-hero__description,
  .skc-hero__footer,
  .skc-hero__visual,
  .skc-hero__poster img,
  .skc-hero__badge-text,
  .skc-hero__orb,
  .skc-hero__sparkle,
  .skc-hero__ribbon-track {
    animation: none !important;
    opacity: 1;
    transform: none;
  }

  .skc-hero__line {
    overflow: visible;
  }

  .skc-hero__word {
    transform: none;
  }
}


        .sk-marquee {
          overflow: hidden;
          white-space: nowrap;
          background: #e8bfd0;
          color: #75455b;
          padding: 17px 0;
        }

        .sk-marquee--dark {
          background: #75455b;
          color: #fff2f7;
        }

        .sk-marquee__track {
          display: flex;
          width: max-content;
          animation: sk-marquee 28s linear infinite;
        }

        .sk-marquee--reverse .sk-marquee__track {
          animation-direction: reverse;
          animation-duration: 34s;
        }

        .sk-marquee__content {
          display: flex;
          align-items: center;
          gap: 24px;
          padding-right: 24px;
          font-family: Georgia, serif;
          font-size: clamp(20px, 3vw, 34px);
          font-style: italic;
          letter-spacing: -.02em;
        }

        .sk-marquee__content span {
          font-family: sans-serif;
          font-size: 12px;
          font-style: normal;
        }

        .sk-story {
          padding: clamp(38px, 7vw, 84px);
          display: grid;
          grid-template-columns: 1.1fr .9fr;
          align-items: center;
          gap: clamp(24px, 5vw, 64px);
        }

        .sk-story__image {
          position: relative;
          min-width: 0;
          background: #f5e1e9;
          padding: 22px;
          overflow: hidden;
        }

        .sk-story__image::after {
          content: '';
          position: absolute;
          inset: 12px;
          border: 1px solid #ffffffa8;
          pointer-events: none;
        }

        .sk-story__image img {
          display: block;
          width: 100%;
          height: auto;
          transition: transform .8s cubic-bezier(.2,.7,.2,1);
        }

        .sk-story__image:hover img {
          transform: scale(1.035);
        }
                .sk-carousel {
          min-width: 0;
          position: relative;
          padding: 12px 0 20px;
        }

        .sk-carousel__track {
          display: flex;
          align-items: center;
          gap: 18px;
          overflow-x: auto;
          padding: 24px 12%;
          scroll-snap-type: x mandatory;
          scrollbar-width: none;
          scroll-behavior: smooth;
        }

        .sk-carousel__track::-webkit-scrollbar {
          display: none;
        }

        .sk-carousel__slide {
          flex: 0 0 76%;
          min-width: 0;
          scroll-snap-align: center;
          opacity: .55;
          transform: scale(.88);
          transition:
            opacity .45s ease,
            transform .45s ease;
        }

        .sk-carousel__slide.is-active {
          opacity: 1;
          transform: scale(1);
        }

        .sk-carousel__image {
          aspect-ratio: 4 / 5;
          display: grid;
          place-items: center;
          overflow: hidden;
          background: #f5e1e9;
          padding: 14px;
        }

        .sk-carousel__image img {
          width: 100%;
          height: 100%;
          object-fit: contain;
        }

        .sk-carousel__caption {
          margin-top: 14px;
          text-align: center;
          font-size: 12px;
          color: #75455b;
          letter-spacing: .04em;
        }

        .sk-carousel__controls {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 18px;
          margin-top: 18px;
        }

        .sk-carousel__button {
          width: 38px;
          height: 38px;
          border: 1px solid #d9b5c5;
          border-radius: 50%;
          background: transparent;
          color: #75455b;
          font-size: 20px;
          cursor: pointer;
          transition: background .2s ease, color .2s ease;
        }

        .sk-carousel__button:hover {
          background: #75455b;
          color: white;
        }

        .sk-carousel__progress {
          width: 90px;
          height: 2px;
          background: #e5cbd6;
          overflow: hidden;
        }

        .sk-carousel__progress span {
          display: block;
          height: 100%;
          background: #75455b;
          transition: width .3s ease;
        }

        .sk-story__copy h3 {
          margin: 16px 0;
          font-size: clamp(28px, 4vw, 48px);
          line-height: 1.05;
          letter-spacing: -.05em;
          font-weight: 500;
        }

        .sk-story__copy p {
          font-size: 13px;
          line-height: 1.9;
          color: #806b76;
        }

        .sk-story__number {
          display: block;
          margin-top: 28px;
          font-family: Georgia, serif;
          font-size: 42px;
          font-style: italic;
          color: #d5a2b8;
        }

        .sk-products {
          padding: 58px 0 64px;
          background: #f9edf2;
        }

        .sk-products__heading {
          padding: 0 clamp(24px, 6vw, 72px);
          display: flex;
          align-items: end;
          justify-content: space-between;
          gap: 20px;
          margin-bottom: 30px;
        }

        .sk-products__heading h3 {
          margin: 12px 0 0;
          font-size: clamp(28px, 4vw, 46px);
          letter-spacing: -.05em;
          font-weight: 500;
        }

        .sk-products__heading p {
          max-width: 220px;
          font-size: 11px;
          line-height: 1.7;
          color: #977887;
        }

        .sk-product-track {
          display: flex;
          gap: 18px;
          overflow-x: auto;
          padding: 0 clamp(24px, 6vw, 72px) 22px;
          scroll-snap-type: x mandatory;
          scrollbar-color: #d6a5ba transparent;
          scrollbar-width: thin;
        }

        .sk-product {
          flex: 0 0 clamp(190px, 28%, 270px);
          scroll-snap-align: start;
          min-width: 0;
        }

        .sk-product__image {
          aspect-ratio: 4 / 5;
          background: #fff9fc;
          display: grid;
          place-items: center;
          overflow: hidden;
          position: relative;
        }

        .sk-product__image img {
          width: 100%;
          height: 100%;
          object-fit: contain;
          padding: 18px;
          transition:
            transform .65s cubic-bezier(.2,.7,.2,1);
        }

        .sk-product:hover .sk-product__image img {
          transform: scale(1.07) rotate(-2deg);
        }

        .sk-product__index {
          position: absolute;
          left: 14px;
          top: 14px;
          font-size: 10px;
          color: #b58b9e;
          letter-spacing: .1em;
        }

        .sk-product h4 {
          margin: 14px 0 5px;
          font-size: 14px;
          font-weight: 500;
        }

        .sk-product span {
          font-size: 10px;
          color: #a17b8c;
          letter-spacing: .1em;
          text-transform: uppercase;
        }

        .sk-end {
          padding: 64px 24px;
          text-align: center;
          background: #fff8fb;
        }

        .sk-end h3 {
          margin: 18px auto;
          max-width: 600px;
          font-family: Georgia, serif;
          font-size: clamp(32px, 5vw, 60px);
          font-weight: 400;
          font-style: italic;
          line-height: 1.1;
          color: #86536b;
        }

        .sk-end p {
          font-size: 11px;
          letter-spacing: .14em;
          color: #a17b8c;
          text-transform: uppercase;
        }

        @keyframes sk-marquee {
          from { transform: translateX(0); }
          to { transform: translateX(-50%); }
        }

        @keyframes sk-float {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-12px); }
        }

        @keyframes sk-orbit {
          to { transform: rotate(360deg); }
        }

        @media (max-width: 640px) {
          .sk-hero {
  grid-template-columns: 1fr;
  min-height: auto;
  padding: 46px 26px;
  gap: 20px;
}

          .sk-hero__visual img {
            max-height: 320px;
          }

          .sk-hero::before {
            width: 220px;
            height: 220px;
            top: auto;
            bottom: 6%;
          }

          .sk-story {
            grid-template-columns: 1fr;
            padding: 36px 26px;
          }

          .sk-products__heading {
            align-items: start;
            flex-direction: column;
          }

            .sk-product {
    flex-basis: 72%;
  }

  .sk-carousel__slide {
    flex-basis: 82%;
  }
}

        @media (prefers-reduced-motion: reduce) {
          .sk-marquee__track,
          .sk-hero__visual img,
          .sk-hero::before {
            animation: none !important;
          }

          .sk-reveal {
            opacity: 1;
            transform: none;
            transition: none;
          }

          .sk-product__image img,
          .sk-story__image img {
            transition: none;
          }
          .sk-carousel__slide,
.sk-carousel__progress span {
  transition: none;
}
}
        }
      `}</style>

      <div className="ppanel__bar">
        <span className="ppanel__dots" aria-hidden="true">
          <i />
          <i />
          <i />
        </span>
        <span className="ppanel__url">
          <span className="ppanel__url-host">
            SKINCARE CAMPAIGN
          </span>
          {' / poremizing collection'}
        </span>
      </div>

            <div className="ppanel__scroll">
        <div className="skincare-campaign">
          <div className="skc-bg" aria-hidden="true">
  <div className="skc-bg__wash" />
  <div className="skc-bg__gingham" />
  <div className="skc-bg__grain" />

  <div className="skc-bg__glows">
    <span className="skc-bg__orb skc-bg__orb--one" />
    <span className="skc-bg__orb skc-bg__orb--two" />
    <span className="skc-bg__orb skc-bg__orb--three" />
    <span className="skc-bg__orb skc-bg__orb--four" />
  </div>

  <div className="skc-bg__details">
    <span className="skc-bg__sparkle skc-bg__sparkle--one">✧</span>
    <span className="skc-bg__sparkle skc-bg__sparkle--two">✳</span>
    <span className="skc-bg__sparkle skc-bg__sparkle--three">✧</span>
    <span className="skc-bg__petal skc-bg__petal--one" />
    <span className="skc-bg__petal skc-bg__petal--two" />
    <span className="skc-bg__petal skc-bg__petal--three" />
  </div>
</div>
          
<section className="skc-hero" ref={heroSectionRef}>
  <div className="skc-hero__orbs" aria-hidden="true">
    <span className="skc-hero__orb skc-hero__orb--one" />
    <span className="skc-hero__orb skc-hero__orb--two" />
    <span className="skc-hero__orb skc-hero__orb--three" />
    <span className="skc-hero__sparkle skc-hero__sparkle--one">✧</span>
    <span className="skc-hero__sparkle skc-hero__sparkle--two">✳</span>
    <span className="skc-hero__sparkle skc-hero__sparkle--three">✧</span>
  </div>

  <div className="skc-hero__main">
    <div className="skc-hero__copy">
      <span className="skc-hero__eyebrow">
        SKIN1004 · POREMIZING
      </span>

      <h2 className="skc-hero__title">
        <span className="skc-hero__line">
          <span className="skc-hero__word">Romanticize</span>
        </span>
        <span className="skc-hero__line">
          <span className="skc-hero__word">
            your <em>skincare</em>
          </span>
        </span>
        <span className="skc-hero__line">
          <span className="skc-hero__word">ritual.</span>
        </span>
      </h2>

      <p className="skc-hero__description">
        A little moment for yourself. A gentle reset for
        your skin. Make every step feel like a ritual.
      </p>

      <div className="skc-hero__footer">
        YOUR DAILY DOSE OF SELF-CARE — 01
      </div>
    </div>

    <div
  className="skc-hero__visual"
  onMouseMove={handleHeroPointerMove}
  onMouseLeave={handleHeroPointerLeave}
>
      <div className="skc-hero__poster" ref={heroPosterRef}>
        <img
          src={inboxAsset(skincareHeroConfig.poster)}
          alt="Romanticize your skincare ritual campaign artwork"
          onError={(event) => {
            event.currentTarget.style.display = 'none'
            event.currentTarget.parentElement?.classList.add('is-missing')
          }}
        />

        <div className="skc-hero__placeholder">
          <span>SKIN1004</span>
          <strong>Your campaign poster</strong>
          <small>Poster image unavailable</small>
        </div>
      </div>

      <div className="skc-hero__badge">
        <span className="skc-hero__badge-text">
          {`${skincareHeroConfig.badge} · ${skincareHeroConfig.badge} · `}
        </span>
        <span className="skc-hero__badge-center">
          ✳
        </span>
      </div>
    </div>
  </div>

  <div className="skc-hero__ribbons">
    <div className="skc-hero__ribbon skc-hero__ribbon--pink">
      <div className="skc-hero__ribbon-track">
        {[0, 1].map((copy) => (
          <div className="skc-hero__ribbon-content" key={copy}>
            {skincareHeroConfig.marquee.map((item, index) => (
              <span key={`${copy}-${index}`}>
                {item} <i>✿</i>
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>

    <div className="skc-hero__ribbon skc-hero__ribbon--berry">
      <div className="skc-hero__ribbon-track">
        {[0, 1].map((copy) => (
          <div className="skc-hero__ribbon-content" key={copy}>
            {skincareHeroConfig.secondaryMarquee.map((item, index) => (
              <span key={`${copy}-${index}`}>
                {item} <i>✿</i>
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  </div>
</section>


        <section className="sk-story">
          
<div className="sk-carousel sk-reveal">
  <div
    className="sk-carousel__track"
    ref={carouselTrackRef}
  >
    {skincareSlides.map((item, index) => (
      <article
        className={`sk-carousel__slide ${
          activeSlide === index ? 'is-active' : ''
        }`}
        key={item.image}
      >
        <div className="sk-carousel__image">
          <img
            src={inboxAsset(item.image)}
            alt={item.title}
            loading="lazy"
            decoding="async"
          />
        </div>

        <div className="sk-carousel__caption">
          {item.title}
        </div>
      </article>
    ))}
  </div>

  <div className="sk-carousel__controls">
    <button
      type="button"
      className="sk-carousel__button"
      onClick={showPreviousSlide}
      aria-label="Previous slide"
    >
      ‹
    </button>

    <div
      className="sk-carousel__progress"
      role="progressbar"
      aria-valuemin={1}
      aria-valuemax={skincareSlides.length}
      aria-valuenow={activeSlide + 1}
    >
      <span
        style={{
          width: `${
            ((activeSlide + 1) / skincareSlides.length) * 100
          }%`,
        }}
      />
    </div>

    <button
      type="button"
      className="sk-carousel__button"
      onClick={showNextSlide}
      aria-label="Next slide"
    >
      ›
    </button>
  </div>
</div>


          <div className="sk-story__copy sk-reveal">
            <span className="sk-eyebrow">
              THE CAMPAIGN STORY
            </span>

            <h3>
              Your skin.
              <br />
              Your pace.
              <br />
              Your ritual.
            </h3>

            <p>
              A soft visual direction for the Poremizing
              collection, built around everyday care,
              product discovery and a calm, consistent
              brand mood.
            </p>

            <span className="sk-story__number">
              01 — 02
            </span>
          </div>
        </section>

        <div className="sk-marquee sk-marquee--dark sk-marquee--reverse">
          <div className="sk-marquee__track">
            {[0, 1].map((copy) => (
              <div
                className="sk-marquee__content"
                key={copy}
                aria-hidden={copy === 1}
              >
                <span>✦</span>
                THE POREMIZING COLLECTION
                <span>✦</span>
                YOUR ROUTINE, REIMAGINED
                <span>✦</span>
                THE POREMIZING COLLECTION
                <span>✦</span>
                YOUR ROUTINE, REIMAGINED
                <span>✦</span>
              </div>
            ))}
          </div>
        </div>

        <section className="sk-products">
          <div className="sk-products__heading sk-reveal">
            <div>
              <span className="sk-eyebrow">
                THE PRODUCT LINEUP
              </span>
              <h3>
                Meet your ritual.
              </h3>
            </div>

            <p>
              Five steps. A moment to slow down.
              Swipe to explore the collection.
            </p>
          </div>

          <div className="sk-product-track">
            {skincareProducts.map((item, index) => (
              <article
                className="sk-product sk-reveal"
                key={item.file}
              >
                <div className="sk-product__image">
                  <span className="sk-product__index">
                    0{index + 1}
                  </span>

                  <img
                    src={inboxAsset(item.file)}
                    alt={item.title}
                    loading="lazy"
                    decoding="async"
                  />
                </div>

                <h4>{item.title}</h4>
                <span>Step 0{index + 1} · Poremizing</span>
              </article>
            ))}
          </div>
        </section>

        <div className="sk-marquee">
          <div className="sk-marquee__track">
            {[0, 1].map((copy) => (
              <div
                className="sk-marquee__content"
                key={copy}
                aria-hidden={copy === 1}
              >
                <span>♡</span>
                A MOMENT FOR YOU
                <span>♡</span>
                ROMANTICIZE YOUR ROUTINE
                <span>♡</span>
                A MOMENT FOR YOU
                <span>♡</span>
                ROMANTICIZE YOUR ROUTINE
                <span>♡</span>
              </div>
            ))}
          </div>
        </div>

        <section className="sk-end sk-reveal">
          <span className="sk-eyebrow">
            END OF THE RITUAL
          </span>

          <h3>
            Take your time.
            <br />
            Your glow will follow.
          </h3>

          <p>
            SKIN1004 · POREMIZING COLLECTION
          </p>
       </section>
        </div>
      </div>
    </div>
  )
}

