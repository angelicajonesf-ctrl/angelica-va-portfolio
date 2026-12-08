import '../styles/portfolio-six.css'
import { useCallback, useEffect, useRef, useState, type ComponentType, type ReactNode } from 'react'
import { createPortal } from 'react-dom'
import { ArrowUpRight, X, CursorClick } from '@/components/slab'
import { FlowIcon, PlanIcon, GlobeIcon, SparkIcon, DeviceIcon } from './ProjectIcons'
import { AutomationsPanel, RealEstatePanel } from './ProjectPanels'
import { useIsPhone } from '@/hooks/useMediaQuery'

type Cat = 'work' | 'real' | 'social' | 'sites'
type Project = { id: string; title: string; desc: string; Icon: ComponentType<{size?: number}>; Section: ComponentType; Preview: ComponentType; cat: Cat; span?: 2; logos?: string[] }
const FILTERS: {key: Cat | 'all'; label: string}[] = [{key:'all',label:'All'},{key:'work',label:'Executive'},{key:'real',label:'Real Estate'},{key:'social',label:'Social Media'},{key:'sites',label:'Websites'}]
function WorkflowsPreview() {
  const tasks = [
    {
      title: 'Inbox Management',
      image: 'inbox-after.png',
    },
    {
      title: 'Calendar Management',
      image: 'calendar-after.png',
    },
    {
      title: 'Meeting Coordination',
      image: 'meeting-action-tracker-final.png',
    },
    {
      title: 'Document Management',
      image: 'dms-dashboard.png',
    },
    {
      title: 'Travel Management',
      image: 'travel-recommendation.png',
    },
  ]

  return (
    <div
      className="bento__media inbox-task-preview executive-preview"
      aria-hidden="true"
    >
      <div className="inbox-task-preview__track">
        {[...tasks, ...tasks].map((task, index) => (
          <div
            className="inbox-task-preview__card"
            key={`${task.image}-${index}`}
          >
            <div className="executive-preview__bar">
              <span className="executive-preview__dots">
                <i />
                <i />
                <i />
              </span>
            </div>

            <span className="inbox-task-preview__image">
              <img
                src={`${import.meta.env.BASE_URL}projects/${task.image}`}
                alt={task.title}
                loading="eager"
                decoding="async"
              />
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}


function RealEstatePreview() {
  const slides = [
    {
      title: 'Property Lead Database',
      image: 'property-lead-database.png',
    },
    {
      title: 'Property Lead Sourcing',
      image: 'har-property-search.png',
    },
    {
      title: 'Property Research',
      image: 'har-property-details.png',
    },
    {
      title: 'Market Value Research',
      image: 'har-market-value.png',
    },
    {
      title: 'High-Priority Leads',
      image: 'high-priority-leads.png',
    },
  ]

  const [active, setActive] = useState(0)
  const [paused, setPaused] = useState(false)

  useEffect(() => {
    if (paused) return

    const timer = window.setInterval(() => {
      setActive((current) => (current + 1) % slides.length)
    }, 4000)

    return () => window.clearInterval(timer)
  }, [paused, slides.length])

  return (
    <div
      className="bento__media re-preview"
      aria-hidden="true"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="re-preview__stage">

        {slides.map((slide, index) => {
          const position =
            (index - active + slides.length) % slides.length

          return (
            <div
              key={slide.image}
              className={`re-preview__slide re-preview__slide--${position}`}
            >
              <div className="re-preview__bar">
                <span className="re-preview__dots">
                  <i />
                  <i />
                  <i />
                </span>

                <span>{slide.title}</span>
              </div>

              <div className="re-preview__image">
                <img
                  src={`${import.meta.env.BASE_URL}projects/${slide.image}`}
                  alt=""
                  decoding="async"
                />
              </div>
            </div>
          )
        })}

        <div className="re-preview__badge">
          <span className="re-preview__badge-icon">✓</span>

          <div>
            <strong>17 priority leads</strong>
            <small>Ready for review</small>
          </div>
        </div>

      </div>

      <div className="re-preview__pagination">
        {slides.map((slide, index) => (
          <span
            key={slide.image}
            className={index === active ? 'is-active' : ''}
          />
        ))}
      </div>
    </div>
  )
}

const collections = {
 real: ['Lead Generation & Skip Tracing','CRM & Pipeline Management','Cold Calling & Follow-Ups','Property Research','Appointment Setting'],
 social: ['Brand & Content Strategy','Content Calendar','Social Media Graphics','Community Management','Performance Reporting'],
 reporting: ['Invoice & Payment Tracker','Collections Dashboard','Monthly KPI Report','Budget & Expense Tracker'],
 sop: ['Client Onboarding','SOP Documentation','Notion Workspace','Process Mapping'],
 web: ['Personal Portfolio Website','Wix Website Design','Responsive Layouts','Website Content Management'],
}
function PlannedPanel({title, items}: {title:string; items:string[]}) {
 return <div className="ppanel ppanel--window"><div className="ppanel__bar">{title}</div><div className="ppanel__scroll pg-planned"><span>PORTFOLIO COLLECTION · IN DEVELOPMENT</span><h2>{title}</h2><p>Planned work samples. The previews are illustrative, not completed client deliverables.</p>{items.map((item,i)=><div key={item} className="pg-planned-item"><b>0{i+1}</b> {item}</div>)}</div></div>
}
function Reel({items, web=false}:{items:string[];web?:boolean}) {
 return <div className="bento__media pg-reel" aria-hidden="true"><div className="pg-track">{[0,1].map(copy=><div className="pg-group" key={copy}>{items.map((item,i)=><div className="pg-mini" key={item}><small>{web?'● ● ●':['RESEARCH','QUALIFY','TRACK','SCHEDULE'][i%4]}</small><strong>{item}</strong><i/><i/><i/></div>)}</div>)}</div></div>
}

const SOCIAL_ASSETS = [
  {
    title: 'Romanticize your skincare ritual',
    type: 'CAMPAIGN POST',
    image: 'Romanticize Your Skincare Ritual.png',
  },
  {
    title: "What's in my cart?",
    type: 'CAMPAIGN POST',
    image: 'skin1004-pink-cart.png',
  },
  {
    title: 'Poremizing Line carousel',
    type: '7-SLIDE CAROUSEL',
    image: 'SKIN1004  Poremizing Collection – Instagram Carousel.png',
  },
  {
        title: 'Deep cleansing foam',
    type: 'PRODUCT VISUAL',
    image: 'poremizing-deep-cleansing-foam.png',
  },
  {
    title: 'Quick clay stick mask',
    type: 'PRODUCT VISUAL',
    image: 'poremizing-quick-clay-stick-mask.png',
  },
  {
    title: 'Clear toner',
    type: 'PRODUCT VISUAL',
    image: 'poremizing-clear-toner.png',
  },
  {
    title: 'Fresh ampoule',
    type: 'PRODUCT VISUAL',
    image: 'poremizing-fresh-ampoule.png',
  },
  {
    title: 'Light gel cream',
    type: 'PRODUCT VISUAL',
    image: 'poremizing-light-gel-cream.png',
  },
  {
    title: 'Skincare routine',
    type: 'ROUTINE VISUAL',
    image: 'poremizing-skincare-routine.png',
  },
]

function SocialPreview() {
  return (
    <div className="bento__media social-marquee" aria-hidden="true">
      <div className="social-marquee__track">
        {[0, 1].map((copy) => (
          <div className="social-marquee__group" key={copy}>
            {SOCIAL_ASSETS.map((asset) => (
              <div
                className="social-marquee__card"
                key={`${copy}-${asset.image}`}
              >
                <div className="social-marquee__top">
                  <span className="social-marquee__dots">
                    <i />
                    <i />
                    <i />
                  </span>
                  <span>{asset.type}</span>
                </div>

                <div className="social-marquee__image">
                  <img
                    src={`${import.meta.env.BASE_URL}projects/${encodeURIComponent(asset.image)}`}
                    alt=""
                    loading="lazy"
                    decoding="async"
                  />
                </div>

                <div className="social-marquee__caption">
                  {asset.title}
                </div>
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  )
}

function ReportingPreview(){return <div className="bento__media pg-dash" aria-hidden="true"><div className="pg-stats"><span>Collections<b>Sample KPI</b></span><span>Payments<b>Sample KPI</b></span></div><div className="pg-bars">{[35,60,48,82,95].map((h,i)=><i key={i} style={{height:`${h}%`,animationDelay:`${i*.2}s`}}/>)}</div></div>}
function SOPPreview(){return <div className="bento__media pg-flow" aria-hidden="true">{['Receive request','Process','Review','Complete'].map((t,i)=><span key={t} style={{animationDelay:`${i*1.5}s`}}>0{i+1} · {t}</span>)}</div>}
const PROJECTS: Project[] = [
 {id:'workflows',cat:'work',title:'Executive & Business Operations',desc:'Practical systems for organized communication and streamlined daily operations.',Icon:FlowIcon,logos:[`${import.meta.env.BASE_URL}icons/gmail.png`],Section:AutomationsPanel,span:2,Preview:WorkflowsPreview},
{
  id: 'real',
  cat: 'real',
  title: 'Real Estate Operations',
  desc: 'Strategic lead generation, property research, CRM management and acquisition support.',
  Icon: GlobeIcon,
  logos: [`${import.meta.env.BASE_URL}icons/har.png`],
  span: 2,
  Preview: RealEstatePreview,
  Section: RealEstatePanel,
},
 {id:'social',cat:'social',title:'Social Media & Content Support',desc:'Creative content and consistent brand presence.',Icon:SparkIcon,Preview:SocialPreview,Section:()=> <PlannedPanel title="Social Media & Content Support" items={collections.social}/>},
 {id:'reporting',cat:'work',title:'Business Reporting & Analytics',desc:'Clear insights from everyday business data.',Icon:PlanIcon,Preview:ReportingPreview,Section:()=> <PlannedPanel title="Business Reporting & Analytics" items={collections.reporting}/>},
 {id:'sop',cat:'work',title:'SOPs & Workflow Systems',desc:'Structured processes and repeatable systems.',Icon:FlowIcon,Preview:SOPPreview,Section:()=> <PlannedPanel title="SOPs & Workflow Systems" items={collections.sop}/>},
 {id:'web',cat:'sites',title:'Website & Digital Projects',desc:'Digital experiences and website support.',Icon:DeviceIcon,Preview:()=> <Reel web items={['Portfolio Website','Wix Website','GitHub Pages']}/>,Section:()=> <PlannedPanel title="Website & Digital Projects" items={collections.web}/>},
]
function Marks({ p, size = 22 }: { p: Project; size?: number }) {
  if (!p.logos?.length) {
    return (
      <span className="bento__icon">
        <p.Icon size={size} />
      </span>
    )
  }
  return (
    <span className="bento__logos" aria-hidden="true">
      {p.logos.map((src) => (
        <span key={src} className="bento__logo">
          <img src={src} alt="" width={22} height={22} decoding="async" />
        </span>
      ))}
    </span>
  )
}

function ProjectModal({ project, onClose, children }: { project: Project; onClose: () => void; children: ReactNode }) {
  const closeRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    requestAnimationFrame(() => closeRef.current?.focus())
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [onClose])

  return createPortal(
    <div
      className="pmodal"
      role="dialog"
      aria-modal="true"
      aria-label={project.title}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose()
      }}
    >
      <button ref={closeRef} type="button" className="pmodal__close" onClick={onClose} aria-label="Close">
        <X size={18} weight="bold" />
      </button>
      <div className="pmodal__stage">{children}</div>
    </div>,
    document.body,
  )
}

export default function ProjectsGrid() {
  const [open, setOpen] = useState<Project | null>(null)
  const phone = useIsPhone()
  const [cat, setCat] = useState<Cat | 'all'>('all')
  const keep = (p: Project) => !phone || cat === 'all' || p.cat === cat
  const projects = PROJECTS.filter(keep)
  const triggerRef = useRef<HTMLElement | null>(null)

  const show = useCallback((p: Project, el: HTMLElement) => {
    triggerRef.current = el
    setOpen(p)
  }, [])
  const close = useCallback(() => {
    setOpen(null)
    requestAnimationFrame(() => triggerRef.current?.focus())
  }, [])

  return (
    <section className="pgrid" aria-labelledby="projects-title">
      <header className="pgrid__head">
        <span className="pgrid__eyebrow">Projects</span>
        <h1 className="pgrid__title" id="projects-title">
          Practical work. Meaningful results.
        </h1>
        <p className="pgrid__lede">Explore my work in executive support, real estate, and social media. Open a card to see the details.</p>
      </header>

      {phone && (
        <div className="pfilter" role="group" aria-label="Filter projects">
          {FILTERS.map((f) => (
            <button
              key={f.key}
      
              type="button"
              className="pfilter__btn"
              aria-pressed={cat === f.key}
              onClick={() => setCat(f.key)}
            >
              {f.label}
            </button>
          ))}
        </div>
      )}

      <div className="home__glass pgrid__glass">
        {/* Hung on the sheet's top edge so it reads as a tag on the container,
            not a seventh card. aria-hidden: the lede already says it. */}
        <span className="pgrid__hint" aria-hidden="true">
          <CursorClick size={14} weight="duotone" />
          Click a card to open it
        </span>
        <div className="bento bento--projects portfolio-six">
          {projects.map((p) => (
            
            <button
              key={p.id}
              type="button"
              className={`bento__card bento__card--btn${p.span === 2 ? ' bento__card--wide' : ''}`}
              data-id={p.id}
              onClick={(e) => show(p, e.currentTarget)}
              aria-haspopup="dialog"
            >
              <span className="bento__head">
                <Marks p={p} />
                <span className="bento__title">{p.title}</span>
                <span className="bento__desc">{p.desc}</span>
               
                <ArrowUpRight size={15} weight="bold" aria-hidden="true" className="bento__arrow" />
              </span>
              <p.Preview />
          
            </button>

          ))}

        </div>
      </div>

      {open && (
        <ProjectModal project={open} onClose={close}>
          <open.Section />
        </ProjectModal>
      )}
    </section>
  )
}
