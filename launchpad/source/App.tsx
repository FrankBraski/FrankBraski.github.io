import React, { useState, useEffect, useMemo, useRef } from 'react';
import {
  Compass,
  Award,
  BookOpen,
  Briefcase,
  Sparkles,
  CheckCircle2,
  Circle,
  Plus,
  Trash2,
  ExternalLink,
  Rocket,
  Cpu,
  BarChart3,
  Megaphone,
  Send,
  Calendar,
  ChevronRight,
  Copy,
  Check,
  Sun,
  Moon,
  Flame,
  Target,
  Layers,
  Video,
  FileText,
  UserCheck,
  MessageSquare,
  X,
  RefreshCw,
  Filter,
  AlertCircle,
  GraduationCap,
  Wrench,
  Linkedin,
  Github,
  PlayCircle
} from 'lucide-react';

// ============================================================================
// CONSTANTS, REFERENCE DATA & ARCHETYPE DEFINITIONS
// ============================================================================

const STORAGE_KEYS = {
  ASSESSMENT: 'donovan_launchpad_assessment_v1',
  BRAGALOGUE: 'donovan_launchpad_bragalogue_v1',
  OPPORTUNITIES: 'donovan_launchpad_opportunities_v1',
  PORTFOLIO: 'donovan_launchpad_portfolio_v1',
  THEME: 'donovan_launchpad_theme_v1',
  STUDENT_NAME: 'donovan_launchpad_student_name_v1'
};

const REFERENCE_PORTALS = [
  {
    title: 'RoboRAMS Scholarship Opportunities',
    desc: 'Curated STEM, robotics, and Georgia merit scholarships vetted for Donovan students.',
    url: 'https://sites.google.com/donovanathens.org/roborams/scholarship-opportunities',
    tag: 'Scholarships',
    icon: Award
  },
  {
    title: 'RoboRAMS Scholarship Watch',
    desc: 'Active monthly deadlines, rolling grants, and urgent application alerts.',
    url: 'https://sites.google.com/donovanathens.org/roborams/scholarship-opportunities/scholarship-watch',
    tag: 'Deadlines',
    icon: Calendar
  },
  {
    title: 'STREAM Moneyball Analytics',
    desc: 'Data-driven scouting, OPR/DPR metrics, and performance leaderboards.',
    url: 'https://frankbraski.github.io/STREAM-Leaderboards/moneyball/moneyball.html',
    tag: 'Analytics',
    icon: BarChart3
  },
  {
    title: 'STREAM Video Library',
    desc: 'Technical build logs, match film, CAD tutorials, and aerospace mission briefings.',
    url: 'https://frankbraski.github.io/stream-video-library/',
    tag: 'Media Hub',
    icon: Video
  }
];

const THOUGHT_LEADERS = [
  {
    name: 'Mark Rober',
    role: 'Former NASA JPL Engineer & Creative Builder',
    topic: 'Iterative prototyping, joyful physics & turning failures into viral engineering.',
    url: 'https://www.youtube.com/@MarkRober',
    category: 'Systems & Design'
  },
  {
    name: 'Andrej Karpathy',
    role: 'AI Researcher & Educator',
    topic: 'Understanding neural networks, computer vision (YOLOv8), and LLM fundamentals from scratch.',
    url: 'https://www.youtube.com/@AndrejKarpathy',
    category: 'Data & AI'
  },
  {
    name: 'Everyday Astronaut (Tim Dodd)',
    role: 'Aerospace Communicator',
    topic: 'Orbital mechanics, rocket propulsion, and SmallSat/CubeSat mission architecture.',
    url: 'https://www.youtube.com/@EverydayAstronaut',
    category: 'Frontier Aerospace'
  },
  {
    name: 'Mike Rowe / mikeroweWORKS',
    role: 'Skilled Trades & Work Ethic Advocate',
    topic: 'High-demand CTAE careers, precision fabrication, electrical systems & debt-free pathways.',
    url: 'https://www.mikeroweworks.org/',
    category: 'Trades & CTAE'
  }
];

const ARCHETYPES = {
  architect: {
    id: 'architect',
    name: 'Systems Architect & Builder',
    shortName: 'Systems Architect',
    tagline: 'You turn sketches into physical reality—thriving where CAD, mechanisms, wiring, and precision craft meet.',
    color: 'from-amber-500 to-orange-600',
    badgeBg: 'bg-amber-500/15 text-amber-500 border-amber-500/30',
    icon: Wrench,
    pathways: [
      'FTC Robotics (#26461 & #31818) Lead Mechanical / CAD Designer',
      'CTAE Precision Fabrication, CNC, Electronics & Skilled Trades',
      'REC Aerial Drone Airframe & Propulsion Tuning'
    ],
    idealCareers: 'Mechanical Engineering, Mechatronics, Industrial Automation, Master Electrician/Machinist, Aerospace Structures',
    discoverySeed: [
      {
        title: 'FIRST Tech Challenge Dean’s List & Engineering Inspiration',
        category: 'Competitions',
        fit: 'Showcase custom Onshape/SolidWorks subsystems, BOM optimization, and pit troubleshooting.'
      },
      {
        title: 'mikeroweWORKS Work Ethic Scholarship',
        category: 'Scholarships',
        fit: 'Ideal for hands-on builders pursuing CTAE certifications, technical diplomas, or applied engineering.'
      },
      {
        title: 'Athens Regional Advanced Manufacturing & Robotics Co-op',
        category: 'Internships/Co-ops',
        fit: 'Paid high school apprenticeship working alongside industrial controls and automation technicians.'
      }
    ]
  },
  strategist: {
    id: 'strategist',
    name: 'Data & AI Strategist',
    shortName: 'Data & AI Strategist',
    tagline: 'You see patterns others miss—leveraging computer vision, Moneyball telemetry, and algorithms to win before the match begins.',
    color: 'from-cyan-500 to-blue-600',
    badgeBg: 'bg-cyan-500/15 text-cyan-400 border-cyan-500/30',
    icon: Cpu,
    pathways: [
      'STREAM Moneyball Scouting & Predictive Match Analytics',
      'FTC Autonomous Pathing, AprilTags & YOLOv8 Vision Pipelines',
      'Unified eSports Telemetry, VOD Review & Meta Strategy'
    ],
    idealCareers: 'Computer Science, AI/Machine Learning Engineer, Data Scientist, Quantitative Analyst, Autonomous Systems Developer',
    discoverySeed: [
      {
        title: 'Regeneron Science Talent Search / Georgia Science & Engineering Fair',
        category: 'Competitions',
        fit: 'Turn your YOLOv8 object detection or Moneyball predictive model into a peer-reviewed research paper.'
      },
      {
        title: 'Amazon Future Engineer Scholarship ($40,000 + Internship)',
        category: 'Scholarships',
        fit: 'Directly rewards high school students building real software, AI tools, and community CS impact.'
      },
      {
        title: 'UGA Computing & Data Analytics Summer Research Assistant',
        category: 'Internships/Co-ops',
        fit: 'Collaborate with Athens-area university labs on applied machine learning and sensor fusion.'
      }
    ]
  },
  commander: {
    id: 'commander',
    name: 'Mission Commander & Storyteller',
    shortName: 'Mission Commander',
    tagline: 'You rally teams, translate complex tech for judges and sponsors, and turn ambitious visions into funded missions.',
    color: 'from-emerald-500 to-teal-600',
    badgeBg: 'bg-emerald-500/15 text-emerald-400 border-emerald-500/30',
    icon: Megaphone,
    pathways: [
      'RoboRAMS Team Captain, Sponsorship Pitching & Judge Portfolio Lead',
      'Unified eSports Program Coordinator & Shoutcaster',
      'STREAM Community Outreach & Youth STEM Mentorship (FLL)'
    ],
    idealCareers: 'Engineering Management, Tech Entrepreneurship, Product Manager, Aerospace Policy, Sports/eSports Operations',
    discoverySeed: [
      {
        title: 'FTC Inspire Award & Control/Connect Portfolio Leadership',
        category: 'Competitions',
        fit: 'Lead the engineering portfolio narrative, sponsor ROI decks, and community sustainability plan.'
      },
      {
        title: 'Coca-Cola Scholars & Elks Most Valuable Student',
        category: 'Scholarships',
        fit: 'Rewards servant leadership, measurable community impact, and entrepreneurial initiative.'
      },
      {
        title: 'Athens Chamber / Innovation Hub Youth Startup Fellowship',
        category: 'Internships/Co-ops',
        fit: 'Manage real client communications, grant writing, and event logistics for local tech ventures.'
      }
    ]
  },
  explorer: {
    id: 'explorer',
    name: 'Frontier Explorer',
    shortName: 'Frontier Explorer',
    tagline: 'You are driven by the unknown—orbital CubeSats, high-altitude flight dynamics, and scientific discovery beyond the textbook.',
    color: 'from-violet-500 to-indigo-600',
    badgeBg: 'bg-violet-500/15 text-violet-400 border-violet-500/30',
    icon: Rocket,
    pathways: [
      'D.R.E.A.M.S. Aerospace & NASA/UGA SSRL LEARNSAT1 CubeSat Mission',
      'REC Aerial Drone Autonomous Flight & Sensor Payloads',
      'Experimental Physics, Telemetry Downlink & Orbital Simulation'
    ],
    idealCareers: 'Aerospace Engineering, Astrophysics, Satellite Systems Engineer, Flight Test Engineer, Defense & Space R&D',
    discoverySeed: [
      {
        title: 'NASA TechRise Student Challenge / CubeSat Launch Initiative',
        category: 'Competitions',
        fit: 'Design and test flight-ready payloads building directly on LEARNSAT1 heritage.'
      },
      {
        title: 'AIAA Lockheed Martin Marillyn Hewson Scholarship',
        category: 'Scholarships',
        fit: 'Dedicated to high school seniors pursuing aerospace engineering with hands-on flight/space projects.'
      },
      {
        title: 'UGA Small Satellite Research Laboratory (SSRL) High School Intern',
        category: 'Internships/Co-ops',
        fit: 'Work side-by-side with collegiate CubeSat engineers in Athens on cleanroom integration and ground stations.'
      }
    ]
  }
};

const ASSESSMENT_QUESTIONS = [
  {
    id: 1,
    scenario: 'Two hours before a major competition, a critical subsystem fails during inspection. What is your immediate instinct?',
    options: [
      { text: 'Grab calipers, zip-ties, and replacement parts—I can re-engineer and mount a mechanical fix fast.', scores: { architect: 3, explorer: 1 } },
      { text: 'Pull the telemetry logs and sensor readouts to isolate the exact software or calibration bug.', scores: { strategist: 3, explorer: 1 } },
      { text: 'Assign clear roles to teammates, calm the pit crew, and prep our backup plan for the judges.', scores: { commander: 3, architect: 1 } },
      { text: 'Test an unconventional workaround we prototyped in R&D—we built margin for extreme conditions.', scores: { explorer: 3, strategist: 1 } }
    ]
  },
  {
    id: 2,
    scenario: 'Mr. Braski announces a brand-new Donovan STREAM special project. Which role do you claim first?',
    options: [
      { text: 'Lead CAD & Fabrication: designing the chassis, wiring harness, or physical test rig.', scores: { architect: 3 } },
      { text: 'Vision & Analytics Lead: building the YOLOv8 detector, Moneyball dashboard, or autonomous code.', scores: { strategist: 3 } },
      { text: 'Mission Director: crafting the project roadmap, sponsor deck, and external outreach video.', scores: { commander: 3 } },
      { text: 'Payload & Flight Scientist: designing the CubeSat/drone experiment and atmospheric telemetry.', scores: { explorer: 3 } }
    ]
  },
  {
    id: 3,
    scenario: 'Which Saturday afternoon activity sounds most energizing to you?',
    options: [
      { text: '3D printing custom parts, soldering a clean power distribution board, or tuning a drone frame.', scores: { architect: 3, explorer: 1 } },
      { text: 'Training a custom AI model, analyzing match win-probability stats, or optimizing code runtime.', scores: { strategist: 3 } },
      { text: 'Mentoring younger FLL students, organizing a Unified eSports tournament, or pitching local businesses.', scores: { commander: 3 } },
      { text: 'Tracking satellite passes, simulating orbital trajectories, or testing long-range radio links.', scores: { explorer: 3, strategist: 1 } }
    ]
  },
  {
    id: 4,
    scenario: 'When presenting your work to college admissions officers or employers, what makes you proudest?',
    options: [
      { text: 'Handing them a physical prototype I built from scratch and explaining every tolerance and trade-off.', scores: { architect: 3 } },
      { text: 'Showing a live dashboard proving how my data model improved team performance by 30%.', scores: { strategist: 3 } },
      { text: 'Telling the story of how I united a diverse team to overcome setbacks and win an award.', scores: { commander: 3 } },
      { text: 'Showing real flight or orbital data collected by hardware I helped send to the edge of space.', scores: { explorer: 3 } }
    ]
  },
  {
    id: 5,
    scenario: 'How do you prefer to learn a tough new technical skill?',
    options: [
      { text: 'Tear down an existing machine, inspect the hardware, and build a working prototype.', scores: { architect: 3 } },
      { text: 'Dive into documentation, datasets, and Python/Java notebooks until the math clicks.', scores: { strategist: 3 } },
      { text: 'Find an expert mentor, ask sharp questions, and teach the concept to my teammates.', scores: { commander: 3 } },
      { text: 'Run controlled experiments, hypothesize what happens at the limits, and measure results.', scores: { explorer: 3 } }
    ]
  },
  {
    id: 6,
    scenario: 'In a Unified eSports or Robotics scrimmage, where do you add the biggest competitive edge?',
    options: [
      { text: 'Ensuring zero hardware disconnects, tuned gear ratios, and rock-solid mechanical reliability.', scores: { architect: 3 } },
      { text: 'Scouting opponent tendencies with Moneyball stats and calling real-time counter-strategies.', scores: { strategist: 3, commander: 1 } },
      { text: 'Keeping comms crystal clear, hyping teammates under pressure, and leading post-match reviews.', scores: { commander: 3 } },
      { text: 'Inventing high-risk, high-reward autonomous routines or unconventional flight maneuvers.', scores: { explorer: 3, strategist: 1 } }
    ]
  },
  {
    id: 7,
    scenario: 'What kind of problem in the world do you most want your future career to solve?',
    options: [
      { text: 'Building resilient infrastructure, clean energy hardware, and next-gen manufacturing.', scores: { architect: 3 } },
      { text: 'Harnessing AI and big data to make healthcare, logistics, or cities dramatically smarter.', scores: { strategist: 3 } },
      { text: 'Launching ventures and leading organizations that create jobs and empower communities.', scores: { commander: 3 } },
      { text: 'Advancing space exploration, Earth observation satellites, and autonomous aviation.', scores: { explorer: 3 } }
    ]
  },
  {
    id: 8,
    scenario: 'Pick your ideal mentor lunch conversation:',
    options: [
      { text: 'A master mechanical engineer or aerospace machinist who builds hardware for NASA.', scores: { architect: 2, explorer: 2 } },
      { text: 'An AI research lead or sports analytics director who turns raw data into championship wins.', scores: { strategist: 3, commander: 1 } },
      { text: 'A tech founder or non-profit CEO who scaled an idea from a high school garage to global impact.', scores: { commander: 3 } },
      { text: 'A CubeSat mission director or test pilot pushing the boundaries of flight.', scores: { explorer: 3, architect: 1 } }
    ]
  }
];

const INTEREST_TOPICS = [
  { id: 'fabrication', label: 'Hands-on Fabrication & CAD', emoji: '⚙️' },
  { id: 'ai_coding', label: 'Software, Python & YOLOv8 AI', emoji: '🧠' },
  { id: 'aerospace', label: 'Aerospace, Drones & CubeSats', emoji: '🛰️' },
  { id: 'esports', label: 'Competitive Gaming & eSports', emoji: '🎮' },
  { id: 'business', label: 'Startups, Pitching & Leadership', emoji: '📈' },
  { id: 'trades', label: 'CTAE Trades, Electrical & Pneumatics', emoji: '⚡' },
  { id: 'analytics', label: 'Moneyball Stats & Data Viz', emoji: '📊' },
  { id: 'community', label: 'Community Impact & Mentoring', emoji: '🤝' }
];

const INITIAL_BRAGALOGUE = [
  {
    id: 'brag-1',
    title: 'FTC #26461 Autonomous Vision & AprilTag Alignment',
    program: 'RoboRAMS FTC (#26461 / #31818)',
    date: '2026-10-18',
    role: 'Lead Vision & Autonomous Programmer',
    challenge: 'During early scrimmages, our robot drifted 4 inches during autonomous scoring due to battery voltage drops and field lighting glare.',
    action: 'Integrated an AprilTag localization pipeline with custom HSV thresholding and a PID heading controller, logging 60+ test runs in STREAM Moneyball.',
    impact: 'Increased autonomous scoring consistency from 45% to 92% across 12 league matches, ranking #2 in autonomous OPR.',
    lesson: 'Hardware tolerances and software feedback loops have to be co-designed—measuring every test run eliminates guesswork.',
    skills: ['Java', 'OpenCV / AprilTags', 'PID Control', 'Data Telemetry']
  },
  {
    id: 'brag-2',
    title: 'D.R.E.A.M.S. LEARNSAT1 CubeSat Thermal & Payload Bracket',
    program: 'D.R.E.A.M.S. Aerospace / UGA SSRL',
    date: '2026-11-05',
    role: 'Student Structural & Payload Designer',
    challenge: 'Needed to mount an Earth-imaging sensor inside a strict 1U CubeSat volume envelope while surviving launch vibration specs.',
    action: 'Modeled a lightweight 6061-T6 aluminum mounting bracket in CAD, ran FEA stress checks, and collaborated with UGA SSRL mentors on fastener staking.',
    impact: 'Reduced bracket mass by 28% while passing vibration safety margins ahead of flight readiness review.',
    lesson: 'In aerospace, every gram matters—and clear documentation is just as critical as clean CAD geometry.',
    skills: ['CAD / FEA', 'Aerospace Standards', 'UGA SSRL Collaboration', 'Systems Engineering']
  }
];

const INITIAL_OPPORTUNITIES = [
  {
    id: 'opp-1',
    title: 'FIRST Tech Challenge Scholarship Program (200+ Providers)',
    category: 'Scholarships',
    status: 'In Progress',
    deadline: '2027-01-15',
    amount: '$5,000 – Full Tuition',
    source: 'RoboRAMS Scholarship Portal',
    notes: 'Requires verification of FTC #26461/#31818 participation from Mr. Braski and 300-word impact essay.',
    checklist: [
      { id: 'c1', text: 'Draft Brag-a-Logue impact narrative', done: true },
      { id: 'c2', text: 'Confirm FTC team roster verification', done: true },
      { id: 'c3', text: 'Request mentor letter from Mr. Braski', done: false }
    ]
  },
  {
    id: 'opp-2',
    title: 'UGA Small Satellite Research Lab (SSRL) Summer Apprenticeship',
    category: 'Internships/Co-ops',
    status: 'Radar / Discovered',
    deadline: '2027-02-01',
    amount: 'Paid / Research Credit',
    source: 'D.R.E.A.M.S. Aerospace Network',
    notes: 'Leverage LEARNSAT1 CubeSat experience and CAD/telemetry portfolio for Athens local placement.',
    checklist: [
      { id: 'c1', text: 'Export LEARNSAT1 CAD renders to portfolio', done: true },
      { id: 'c2', text: 'Update LinkedIn headline & GitHub README', done: false },
      { id: 'c3', text: 'Submit statement of interest', done: false }
    ]
  },
  {
    id: 'opp-3',
    title: 'mikeroweWORKS Work Ethic Scholarship',
    category: 'Scholarships',
    status: 'Radar / Discovered',
    deadline: '2027-03-10',
    amount: '$5,000 – $25,000',
    source: 'RoboRAMS Scholarship Watch',
    notes: 'Ideal for CTAE, Skilled Trades, Automation, and Applied Engineering pathways. Requires S.W.E.A.T. pledge.',
    checklist: [
      { id: 'c1', text: 'Record 60-second workshop craftsmanship video', done: false },
      { id: 'c2', text: 'Complete S.W.E.A.T. pledge reflection', done: false }
    ]
  },
  {
    id: 'opp-4',
    title: 'REC Aerial Drone Championship — Autonomous Flight & Coding',
    category: 'Competitions',
    status: 'In Progress',
    deadline: '2027-01-28',
    amount: 'State & National Qualifier',
    source: 'Donovan STREAM Flight Team',
    notes: 'Optimize obstacle course waypoint timing and battery swap pit checklist.',
    checklist: [
      { id: 'c1', text: 'Log 20 autonomous flight trials in Video Library', done: true },
      { id: 'c2', text: 'Finalize pre-flight safety & telemetry sheet', done: false }
    ]
  },
  {
    id: 'opp-5',
    title: 'Unified eSports Youth Shoutcasting & Tournament Ops Co-op',
    category: 'Life-Fulfilling / Passion',
    status: 'Submitted',
    deadline: '2026-12-20',
    amount: 'Leadership & Broadcast Credit',
    source: 'Donovan Unified eSports',
    notes: 'Organizing spring inclusive tournament and live Moneyball match-stat overlay.',
    checklist: [
      { id: 'c1', text: 'Submit tournament bracket & broadcast plan', done: true },
      { id: 'c2', text: 'Test OBS overlay with live stats', done: true }
    ]
  }
];

const INITIAL_PORTFOLIO_ITEMS = [
  {
    id: 'p-1',
    category: 'LinkedIn Profile',
    label: 'Headline showcases specific technical & leadership identity (e.g., "FTC #26461 Lead Programmer & LEARNSAT1 CubeSat Contributor")',
    done: true
  },
  {
    id: 'p-2',
    category: 'LinkedIn Profile',
    label: 'Compelling "About" narrative generated from Brag-a-Logue with quantifiable metrics',
    done: false
  },
  {
    id: 'p-3',
    category: 'Technical Evidence',
    label: 'GitHub repository or Onshape/SolidWorks CAD portfolio link with clean README documentation',
    done: true
  },
  {
    id: 'p-4',
    category: 'Media & Demos',
    label: 'At least 2 short demo videos uploaded/linked (autonomous run, drone flight, or prototype test)',
    done: false
  },
  {
    id: 'p-5',
    category: 'Recommendations',
    label: 'Brag-Sheet summary shared with Mr. Braski & teachers 3+ weeks before scholarship deadlines',
    done: false
  },
  {
    id: 'p-6',
    category: 'Resume & Credentials',
    label: '1-page action-verb resume listing CTAE certs, FTC/FLL/Drone roles, and Moneyball analytics impact',
    done: false
  }
];

// ============================================================================
// GEMINI API HELPER WITH EXPONENTIAL BACKOFF
// ============================================================================

async function callGeminiAPI({ userQuery, systemPrompt, useSearch = false }) {
  let apiKey = localStorage.getItem('launchpad_gemini_api_key') || "";
  if (!apiKey) {
    apiKey = (window.prompt('The AI Co-Pilot needs a Google Gemini API key (free at aistudio.google.com/apikey). It is saved only in this browser.') || '').trim();
    if (!apiKey) throw new Error('No Gemini API key entered.');
    localStorage.setItem('launchpad_gemini_api_key', apiKey);
  }
  const apiUrl = `https://generativelanguage.googleapis.com/v1beta/models/gemini-3-flash-preview:generateContent?key=${apiKey}`;

  const payload = {
    contents: [{ parts: [{ text: userQuery }] }],
    systemInstruction: {
      parts: [{ text: systemPrompt }]
    }
  };

  if (useSearch) {
    payload.tools = [{ google_search: {} }];
  }

  const delays = [1000, 2000, 4000, 8000];

  for (let attempt = 0; attempt <= delays.length; attempt++) {
    try {
      const response = await fetch(apiUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });

      if (!response.ok) {
        if (attempt < delays.length) {
          await new Promise((res) => setTimeout(res, delays[attempt]));
          continue;
        }
        if (response.status === 400 || response.status === 403) localStorage.removeItem('launchpad_gemini_api_key');
        throw new Error(`API returned status ${response.status}`);
      }

      const result = await response.json();
      const candidate = result.candidates?.[0];
      const text = candidate?.content?.parts?.[0]?.text || '';

      let sources = [];
      const groundingMetadata = candidate?.groundingMetadata;
      if (groundingMetadata?.groundingAttributions) {
        sources = groundingMetadata.groundingAttributions
          .map((attr) => ({
            uri: attr.web?.uri,
            title: attr.web?.title
          }))
          .filter((s) => s.uri && s.title);
      }

      return { text, sources };
    } catch (err) {
      if (attempt < delays.length) {
        await new Promise((res) => setTimeout(res, delays[attempt]));
      } else {
        throw err;
      }
    }
  }
}

// ============================================================================
// LIGHTWEIGHT MARKDOWN-LIKE FORMATTER FOR CLEAN AI RESPONSES
// ============================================================================

function FormattedAIOutput({ text, darkMode }) {
  if (!text) return null;
  const lines = text.split('\n');

  return (
    <div className="space-y-2.5 text-sm leading-relaxed">
      {lines.map((line, idx) => {
        const trimmed = line.trim();
        if (!trimmed) return <div key={idx} className="h-1" />;

        if (trimmed.startsWith('### ') || trimmed.startsWith('## ') || trimmed.startsWith('# ')) {
          const cleanHeader = trimmed.replace(/^#+\s*/, '').replace(/\*\*/g, '');
          return (
            <h4
              key={idx}
              className={`font-bold text-base pt-2 ${
                darkMode ? 'text-cyan-300' : 'text-indigo-900'
              }`}
            >
              {cleanHeader}
            </h4>
          );
        }

        if (trimmed.startsWith('- ') || trimmed.startsWith('* ') || /^\d+\.\s/.test(trimmed)) {
          const content = trimmed.replace(/^([-*]|\d+\.)\s*/, '');
          return (
            <div key={idx} className="flex items-start gap-2 pl-1">
              <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-amber-500 shrink-0" />
              <span>{renderBoldText(content, darkMode)}</span>
            </div>
          );
        }

        return (
          <p key={idx} className={darkMode ? 'text-slate-200' : 'text-slate-700'}>
            {renderBoldText(trimmed, darkMode)}
          </p>
        );
      })}
    </div>
  );
}

function renderBoldText(str, darkMode) {
  const parts = str.split(/(\*\*.*?\*\*)/g);
  return parts.map((part, i) => {
    if (part.startsWith('**') && part.endsWith('**')) {
      return (
        <strong
          key={i}
          className={darkMode ? 'font-semibold text-white' : 'font-semibold text-slate-900'}
        >
          {part.slice(2, -2)}
        </strong>
      );
    }
    return part;
  });
}

// ============================================================================
// MAIN APPLICATION COMPONENT
// ============================================================================

export default function App() {
  // Navigation & Theme State
  const [activeTab, setActiveTab] = useState('compass');
  const [darkMode, setDarkMode] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.THEME);
      return saved ? JSON.parse(saved) : true;
    } catch {
      return true;
    }
  });

  const [studentName, setStudentName] = useState(() => {
    try {
      return localStorage.getItem(STORAGE_KEYS.STUDENT_NAME) || 'Donovan STREAM Scholar';
    } catch {
      return 'Donovan STREAM Scholar';
    }
  });

  // 1. Assessment & Interest State
  const [assessmentState, setAssessmentState] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.ASSESSMENT);
      if (saved) return JSON.parse(saved);
    } catch {}
    return {
      answers: {},
      interests: {
        fabrication: 'like',
        ai_coding: 'like',
        aerospace: 'like',
        esports: 'neutral',
        business: 'neutral',
        trades: 'neutral',
        analytics: 'like',
        community: 'neutral'
      },
      completed: false
    };
  });

  const [aiDiscoveryFeed, setAiDiscoveryFeed] = useState('');
  const [aiDiscoverySources, setAiDiscoverySources] = useState([]);
  const [isGeneratingDiscovery, setIsGeneratingDiscovery] = useState(false);

  // 2. Brag-a-Logue State
  const [bragEntries, setBragEntries] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.BRAGALOGUE);
      return saved ? JSON.parse(saved) : INITIAL_BRAGALOGUE;
    } catch {
      return INITIAL_BRAGALOGUE;
    }
  });

  const [showBragForm, setShowBragForm] = useState(false);
  const [newBrag, setNewBrag] = useState({
    title: '',
    program: 'RoboRAMS FTC (#26461 / #31818)',
    date: new Date().toISOString().split('T')[0],
    role: '',
    challenge: '',
    action: '',
    impact: '',
    lesson: '',
    skills: ''
  });

  const [selectedBragIds, setSelectedBragIds] = useState(['brag-1', 'brag-2']);
  const [narrativeOutput, setNarrativeOutput] = useState({ linkedin: '', essay: '' });
  const [isTranslatingNarrative, setIsTranslatingNarrative] = useState(false);
  const [copiedField, setCopiedField] = useState('');

  // 3. Opportunities Kanban State
  const [opportunities, setOpportunities] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.OPPORTUNITIES);
      return saved ? JSON.parse(saved) : INITIAL_OPPORTUNITIES;
    } catch {
      return INITIAL_OPPORTUNITIES;
    }
  });

  const [oppFilterCategory, setOppFilterCategory] = useState('All');
  const [showOppForm, setShowOppForm] = useState(false);
  const [newOpp, setNewOpp] = useState({
    title: '',
    category: 'Scholarships',
    status: 'Radar / Discovered',
    deadline: '2027-02-15',
    amount: '',
    source: 'RoboRAMS Scholarship Watch',
    notes: ''
  });

  // 4. Portfolio Readiness State
  const [portfolioItems, setPortfolioItems] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.PORTFOLIO);
      return saved ? JSON.parse(saved) : INITIAL_PORTFOLIO_ITEMS;
    } catch {
      return INITIAL_PORTFOLIO_ITEMS;
    }
  });

  // 5. AI Guidance Counselor Co-Pilot Drawer State
  const [copilotOpen, setCopilotOpen] = useState(false);
  const [chatMessages, setChatMessages] = useState([
    {
      role: 'assistant',
      text: "Welcome to the Donovan STREAM Launchpad! I'm your AI Guidance Co-Pilot—built around Mr. Braski's Robotics, Aerospace, Drone, CTAE, and eSports pathways. Ask me to match scholarships to your strengths, turn your Brag-a-Logue into an essay hook, or plan a standout portfolio project."
    }
  ]);
  const [chatInput, setChatInput] = useState('');
  const [isChatLoading, setIsChatLoading] = useState(false);
  const chatEndRef = useRef(null);

  // Toast notification state (non-blocking)
  const [toastMsg, setToastMsg] = useState('');

  const triggerToast = (msg) => {
    setToastMsg(msg);
    setTimeout(() => setToastMsg(''), 3200);
  };

  // Persist to localStorage
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.THEME, JSON.stringify(darkMode));
    } catch {}
  }, [darkMode]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.STUDENT_NAME, studentName);
    } catch {}
  }, [studentName]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.ASSESSMENT, JSON.stringify(assessmentState));
    } catch {}
  }, [assessmentState]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.BRAGALOGUE, JSON.stringify(bragEntries));
    } catch {}
  }, [bragEntries]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.OPPORTUNITIES, JSON.stringify(opportunities));
    } catch {}
  }, [opportunities]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.PORTFOLIO, JSON.stringify(portfolioItems));
    } catch {}
  }, [portfolioItems]);

  useEffect(() => {
    if (copilotOpen) {
      chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [chatMessages, copilotOpen]);

  // ============================================================================
  // COMPUTED ARCHETYPE PROFILE & METRICS
  // ============================================================================

  const archetypeProfile = useMemo(() => {
    const scores = { architect: 0, strategist: 0, commander: 0, explorer: 0 };

    Object.entries(assessmentState.answers).forEach(([qId, optionIdx]) => {
      const q = ASSESSMENT_QUESTIONS.find((item) => item.id === Number(qId));
      const opt = q?.options?.[optionIdx];
      if (opt?.scores) {
        Object.entries(opt.scores).forEach(([arch, pts]) => {
          scores[arch] = (scores[arch] || 0) + pts;
        });
      }
    });

    // Weight by likes/dislikes
    const interestWeights = {
      fabrication: { architect: 2 },
      trades: { architect: 2 },
      ai_coding: { strategist: 2 },
      analytics: { strategist: 2 },
      business: { commander: 2 },
      community: { commander: 2 },
      aerospace: { explorer: 2 },
      esports: { strategist: 1, commander: 1 }
    };

    Object.entries(assessmentState.interests).forEach(([topicId, stance]) => {
      const mult = stance === 'like' ? 1 : stance === 'dislike' ? -1 : 0;
      const weights = interestWeights[topicId] || {};
      Object.entries(weights).forEach(([arch, w]) => {
        scores[arch] = Math.max(0, scores[arch] + mult * w);
      });
    });

    const sorted = Object.entries(scores).sort((a, b) => b[1] - a[1]);
    const primaryKey = sorted[0]?.[0] || 'architect';
    const secondaryKey = sorted[1]?.[0] || 'strategist';

    return {
      scores,
      primary: ARCHETYPES[primaryKey],
      secondary: ARCHETYPES[secondaryKey],
      answeredCount: Object.keys(assessmentState.answers).length
    };
  }, [assessmentState]);

  const readinessScore = useMemo(() => {
    const completed = portfolioItems.filter((i) => i.done).length;
    return Math.round((completed / portfolioItems.length) * 100);
  }, [portfolioItems]);

  // ============================================================================
  // HANDLERS & AI ACTIONS
  // ============================================================================

  const handleSelectAnswer = (qId, optionIdx) => {
    setAssessmentState((prev) => {
      const updatedAnswers = { ...prev.answers, [qId]: optionIdx };
      return {
        ...prev,
        answers: updatedAnswers,
        completed: Object.keys(updatedAnswers).length === ASSESSMENT_QUESTIONS.length
      };
    });
  };

  const cycleInterestStance = (topicId) => {
    const order = ['like', 'neutral', 'dislike'];
    setAssessmentState((prev) => {
      const current = prev.interests[topicId] || 'neutral';
      const next = order[(order.indexOf(current) + 1) % order.length];
      return {
        ...prev,
        interests: { ...prev.interests, [topicId]: next }
      };
    });
  };

  const handleGenerateAIDiscovery = async () => {
    setIsGeneratingDiscovery(true);
    try {
      const likedTopics = INTEREST_TOPICS.filter(
        (t) => assessmentState.interests[t.id] === 'like'
      ).map((t) => t.label);
      const dislikedTopics = INTEREST_TOPICS.filter(
        (t) => assessmentState.interests[t.id] === 'dislike'
      ).map((t) => t.label);

      const systemPrompt = `You are an elite high school STEM, CTAE, and Aerospace guidance counselor working alongside Mr. Braski at Donovan School in Athens, Georgia. Students participate in FIRST Tech Challenge (RoboRAMS #26461 & #31818), FLL, REC Aerial Drone, D.R.E.A.M.S. Aerospace (NASA/UGA SSRL LEARNSAT1 CubeSat), STREAM Moneyball analytics, and Unified eSports. Be encouraging, specific, and practical.`;

      const userQuery = `Create a tailored Opportunity Discovery Feed for a student with:
- Primary Archetype: ${archetypeProfile.primary.name}
- Secondary Archetype: ${archetypeProfile.secondary.name}
- Strong Likes: ${likedTopics.join(', ') || 'Hands-on STEM & Robotics'}
- Dislikes to avoid: ${dislikedTopics.join(', ') || 'None specified'}

Provide 4 concrete, actionable opportunities across:
1. A high-fit Scholarship (national or Georgia/STEM/trades)
2. A Competitive Showcase or Research Challenge
3. A Local Athens/Georgia Internship, Co-op, or University Lab pathway (including UGA SSRL or local tech/trades)
4. A Life-Fulfilling Passion Project they can launch this semester at Donovan School.

For each item, explain WHY it matches their archetype and the exact first step to take.`;

      const { text, sources } = await callGeminiAPI({
        userQuery,
        systemPrompt,
        useSearch: true
      });
      setAiDiscoveryFeed(text);
      setAiDiscoverySources(sources);
      triggerToast('AI Discovery Feed updated for your archetype!');
    } catch (error) {
      setAiDiscoveryFeed(
        'Unable to reach Gemini live search right now. Check your connection or explore the curated archetype opportunities listed above!'
      );
    } finally {
      setIsGeneratingDiscovery(false);
    }
  };

  const handleAddBragEntry = (e) => {
    e.preventDefault();
    if (!newBrag.title.trim() || !newBrag.action.trim()) {
      triggerToast('Please include a project title and the action you took.');
      return;
    }
    const entry = {
      id: `brag-${Date.now()}`,
      ...newBrag,
      skills: newBrag.skills
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean)
    };
    setBragEntries((prev) => [entry, ...prev]);
    setSelectedBragIds((prev) => [entry.id, ...prev]);
    setNewBrag({
      title: '',
      program: 'RoboRAMS FTC (#26461 / #31818)',
      date: new Date().toISOString().split('T')[0],
      role: '',
      challenge: '',
      action: '',
      impact: '',
      lesson: '',
      skills: ''
    });
    setShowBragForm(false);
    triggerToast('Milestone logged to your Brag-a-Logue!');
  };

  const toggleBragSelection = (id) => {
    setSelectedBragIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleTranslateBragToNarrative = async () => {
    const chosen = bragEntries.filter((b) => selectedBragIds.includes(b.id));
    if (chosen.length === 0) {
      triggerToast('Select at least one Brag-a-Logue entry first.');
      return;
    }

    setIsTranslatingNarrative(true);
    try {
      const formattedEntries = chosen
        .map(
          (b, i) =>
            `Entry ${i + 1}: ${b.title} (${b.program}, Role: ${b.role})\n- Challenge: ${b.challenge}\n- Action: ${b.action}\n- Quantifiable Impact: ${b.impact}\n- Lesson Learned: ${b.lesson}\n- Skills: ${b.skills.join(', ')}`
        )
        .join('\n\n');

      const systemPrompt = `You are an expert college admissions essay coach and LinkedIn personal branding strategist for high school engineering, computer science, aerospace, and skilled trades students mentored by Mr. Braski at Donovan School. Write authentic, vivid, zero-fluff copy that highlights agency, problem-solving, and measurable results.`;

      const userQuery = `Student Name: ${studentName}
Primary Strengths Archetype: ${archetypeProfile.primary.name}

Based on these Brag-a-Logue milestones:
${formattedEntries}

Generate TWO distinct sections separated clearly by the exact delimiter "---ESSAY_SECTION---":

SECTION 1 (Before the delimiter):
A punchy, executive-grade LinkedIn "About" summary (2 short paragraphs) followed by 3 metric-driven LinkedIn Experience bullet points ready to copy-paste.

---ESSAY_SECTION---

SECTION 2 (After the delimiter):
A compelling 180-word Common App / Scholarship Essay narrative hook that drops the reader into the moment of technical challenge, shows grit and reflection, and connects their hands-on Donovan STREAM work to their future mission.`;

      const { text } = await callGeminiAPI({ userQuery, systemPrompt, useSearch: false });
      const [linkedinPart, essayPart] = text.split('---ESSAY_SECTION---');

      setNarrativeOutput({
        linkedin: (linkedinPart || text).trim(),
        essay: (essayPart || '').trim()
      });
      triggerToast('LinkedIn profile & essay hook synthesized!');
    } catch (err) {
      triggerToast('Could not connect to Gemini API right now. Please try again.');
    } finally {
      setIsTranslatingNarrative(false);
    }
  };

  const handleCopyText = (text, label) => {
    if (!text) return;
    navigator.clipboard.writeText(text);
    setCopiedField(label);
    triggerToast(`Copied ${label} to clipboard!`);
    setTimeout(() => setCopiedField(''), 2000);
  };

  const handleAddOpportunity = (e) => {
    e.preventDefault();
    if (!newOpp.title.trim()) return;
    const item = {
      id: `opp-${Date.now()}`,
      ...newOpp,
      checklist: [
        { id: `chk-${Date.now()}-1`, text: 'Review eligibility & deadline', done: true },
        { id: `chk-${Date.now()}-2`, text: 'Draft Brag-a-Logue tailored response', done: false }
      ]
    };
    setOpportunities((prev) => [item, ...prev]);
    setNewOpp({
      title: '',
      category: 'Scholarships',
      status: 'Radar / Discovered',
      deadline: '2027-02-15',
      amount: '',
      source: 'RoboRAMS Scholarship Watch',
      notes: ''
    });
    setShowOppForm(false);
    triggerToast('Opportunity added to your Kanban board!');
  };

  const moveOpportunityStatus = (id, nextStatus) => {
    setOpportunities((prev) =>
      prev.map((opp) => (opp.id === id ? { ...opp, status: nextStatus } : opp))
    );
  };

  const toggleOppChecklist = (oppId, chkId) => {
    setOpportunities((prev) =>
      prev.map((opp) => {
        if (opp.id !== oppId) return opp;
        return {
          ...opp,
          checklist: opp.checklist.map((c) => (c.id === chkId ? { ...c, done: !c.done } : c))
        };
      })
    );
  };

  const handleSendChat = async (customPrompt) => {
    const queryText = (customPrompt || chatInput).trim();
    if (!queryText) return;

    const updatedHistory = [...chatMessages, { role: 'user', text: queryText }];
    setChatMessages(updatedHistory);
    if (!customPrompt) setChatInput('');
    setIsChatLoading(true);

    try {
      const bragSummary = bragEntries
        .slice(0, 4)
        .map((b) => `• ${b.title} (${b.program}): ${b.impact}`)
        .join('\n');

      const oppSummary = opportunities
        .map((o) => `• ${o.title} [${o.status}, Due: ${o.deadline}]`)
        .join('\n');

      const systemPrompt = `You are the Donovan School STREAM AI Guidance Counselor Co-Pilot, supporting students mentored by Mr. Braski across RoboRAMS FTC (#26461 & #31818), FLL, REC Aerial Drone, D.R.E.A.M.S. Aerospace (NASA/UGA SSRL LEARNSAT1 CubeSat), CTAE Skilled Trades, STREAM Moneyball Analytics, and Unified eSports.

STUDENT CONTEXT:
- Name: ${studentName}
- Primary Archetype: ${archetypeProfile.primary.name} (${archetypeProfile.primary.tagline})
- Secondary Archetype: ${archetypeProfile.secondary.name}
- Portfolio Readiness Score: ${readinessScore}%
- Recent Brag-a-Logue Milestones:
${bragSummary || 'None logged yet'}
- Tracked Opportunities:
${oppSummary}

Reference portals available to the student:
- RoboRAMS Scholarship Opportunities & Watch
- STREAM Moneyball Analytics
- STREAM Video Library

Give crisp, encouraging, high-agency guidance tailored specifically to this student's profile and milestones.`;

      const { text } = await callGeminiAPI({
        userQuery: queryText,
        systemPrompt,
        useSearch: true
      });

      setChatMessages((prev) => [...prev, { role: 'assistant', text }]);
    } catch (err) {
      setChatMessages((prev) => [
        ...prev,
        {
          role: 'assistant',
          text: 'I hit a brief connection snag reaching the Gemini counselor service. Please try your question again in a moment!'
        }
      ]);
    } finally {
      setIsChatLoading(false);
    }
  };

  // ============================================================================
  // DEADLINE HELPER
  // ============================================================================

  const getDeadlineBadge = (dateStr) => {
    if (!dateStr) return null;
    const now = new Date();
    const target = new Date(dateStr + 'T23:59:59');
    const diffDays = Math.ceil((target - now) / (1000 * 60 * 60 * 24));

    if (diffDays < 0) {
      return {
        label: 'Past Due',
        cls: 'bg-rose-500/15 text-rose-400 border-rose-500/30'
      };
    }
    if (diffDays <= 21) {
      return {
        label: `${diffDays}d left`,
        cls: 'bg-amber-500/15 text-amber-400 border-amber-500/30'
      };
    }
    return {
      label: `${diffDays}d left`,
      cls: darkMode
        ? 'bg-slate-800 text-slate-300 border-slate-700'
        : 'bg-slate-100 text-slate-600 border-slate-300'
    };
  };

  // ============================================================================
  // RENDER HELPERS
  // ============================================================================

  const cardSurface = darkMode
    ? 'bg-slate-900/90 border-slate-800 text-slate-100'
    : 'bg-white border-slate-200 text-slate-900 shadow-sm';

  const subtleSurface = darkMode
    ? 'bg-slate-950/70 border-slate-800/80'
    : 'bg-slate-50 border-slate-200/90';

  const inputSurface = darkMode
    ? 'bg-slate-950 border-slate-700 text-slate-100 placeholder-slate-500 focus:border-cyan-500'
    : 'bg-white border-slate-300 text-slate-900 placeholder-slate-400 focus:border-indigo-600';

  const KANBAN_COLUMNS = [
    'Radar / Discovered',
    'In Progress',
    'Submitted',
    'Awarded / Landed'
  ];

  const filteredOpportunities =
    oppFilterCategory === 'All'
      ? opportunities
      : opportunities.filter((o) => o.category === oppFilterCategory);

  return (
    <div
      className={`min-h-screen transition-colors duration-200 ${
        darkMode ? 'bg-slate-950 text-slate-100' : 'bg-slate-100 text-slate-900'
      }`}
    >
      {/* TOAST NOTIFICATION */}
      {toastMsg && (
        <div className="fixed bottom-5 left-1/2 -translate-x-1/2 z-50 flex items-center gap-2 px-4 py-2.5 rounded-full bg-indigo-600 text-white text-sm font-medium shadow-xl border border-indigo-400/40 animate-bounce">
          <Sparkles className="w-4 h-4 text-amber-300" />
          <span>{toastMsg}</span>
        </div>
      )}

      {/* TOP COMMAND HEADER */}
      <header
        className={`sticky top-0 z-30 border-b backdrop-blur-md ${
          darkMode
            ? 'bg-slate-950/85 border-slate-800'
            : 'bg-white/90 border-slate-200'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 flex flex-wrap items-center justify-between gap-3">
          {/* Brand Identity */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-600 via-blue-600 to-cyan-500 flex items-center justify-center text-white shadow-lg shadow-blue-500/20">
              <Rocket className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="font-bold text-base sm:text-lg tracking-tight">
                  Donovan STREAM Launchpad
                </h1>
                <span className="hidden md:inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-semibold bg-amber-500/15 text-amber-500 border border-amber-500/30">
                  FTC #26461 &bull; #31818 &bull; LEARNSAT1
                </span>
              </div>
              <p className={`text-xs ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>
                AI Guidance Counselor, Brag-a-Logue &amp; Opportunity Mission Control
              </p>
            </div>
          </div>

          {/* Student Profile & Controls */}
          <div className="flex items-center gap-2 sm:gap-3">
            <div
              className={`hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-lg border text-xs ${subtleSurface}`}
            >
              <GraduationCap className="w-4 h-4 text-cyan-500" />
              <input
                type="text"
                value={studentName}
                onChange={(e) => setStudentName(e.target.value)}
                aria-label="Student Name"
                className="bg-transparent font-medium focus:outline-none w-36"
              />
            </div>

            <button
              onClick={() => setDarkMode(!darkMode)}
              title="Toggle Dark/Light Theme"
              className={`p-2 rounded-lg border transition ${
                darkMode
                  ? 'bg-slate-900 border-slate-800 text-amber-400 hover:bg-slate-800'
                  : 'bg-slate-100 border-slate-200 text-slate-700 hover:bg-slate-200'
              }`}
            >
              {darkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>

            <button
              onClick={() => setCopilotOpen(true)}
              className="flex items-center gap-2 px-3.5 py-2 rounded-xl bg-gradient-to-r from-indigo-600 to-cyan-600 hover:from-indigo-500 hover:to-cyan-500 text-white text-xs sm:text-sm font-semibold shadow-md shadow-indigo-500/20 transition"
            >
              <Sparkles className="w-4 h-4 text-amber-300" />
              <span>AI Counselor</span>
            </button>
          </div>
        </div>

        {/* PRIMARY MODULE NAVIGATION */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 overflow-x-auto">
          <nav className="flex items-center gap-1 sm:gap-2 pb-2">
            {[
              { id: 'compass', label: '1. Strengths & Passion Compass', icon: Compass },
              { id: 'bragalogue', label: '2. Brag-a-Logue & Essay Engine', icon: BookOpen },
              { id: 'opportunities', label: '3. Scholarship & Opp Kanban', icon: Briefcase },
              { id: 'portfolio', label: '4. Portfolio & Braski Portals', icon: UserCheck }
            ].map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs sm:text-sm font-medium whitespace-nowrap transition ${
                    isActive
                      ? darkMode
                        ? 'bg-indigo-600/20 text-cyan-300 border border-cyan-500/40'
                        : 'bg-indigo-50 text-indigo-700 border border-indigo-200'
                      : darkMode
                      ? 'text-slate-400 hover:text-slate-200 hover:bg-slate-900'
                      : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </nav>
        </div>
      </header>

      {/* MAIN CONTENT CONTAINER */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-6 space-y-6">
        {/* EXECUTIVE TELEMETRY BAR */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
          <div className={`p-4 rounded-2xl border ${cardSurface}`}>
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium text-slate-400">Primary Archetype</span>
              <Compass className="w-4 h-4 text-cyan-500" />
            </div>
            <p className="mt-1.5 font-bold text-sm sm:text-base truncate">
              {archetypeProfile.primary.shortName}
            </p>
            <p className="text-[11px] text-slate-400 mt-0.5">
              Secondary: {archetypeProfile.secondary.shortName}
            </p>
          </div>

          <div className={`p-4 rounded-2xl border ${cardSurface}`}>
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium text-slate-400">Brag-a-Logue Milestones</span>
              <Flame className="w-4 h-4 text-amber-500" />
            </div>
            <p className="mt-1.5 font-bold text-xl">{bragEntries.length}</p>
            <p className="text-[11px] text-slate-400 mt-0.5">
              Story-ready projects &amp; wins
            </p>
          </div>

          <div className={`p-4 rounded-2xl border ${cardSurface}`}>
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium text-slate-400">Active Opportunities</span>
              <Target className="w-4 h-4 text-emerald-500" />
            </div>
            <p className="mt-1.5 font-bold text-xl">{opportunities.length}</p>
            <p className="text-[11px] text-slate-400 mt-0.5">
              {opportunities.filter((o) => o.status === 'In Progress').length} in active prep
            </p>
          </div>

          <div className={`p-4 rounded-2xl border ${cardSurface}`}>
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium text-slate-400">Portfolio Readiness</span>
              <Award className="w-4 h-4 text-indigo-400" />
            </div>
            <div className="mt-1.5 flex items-baseline gap-2">
              <p className="font-bold text-xl">{readinessScore}%</p>
              <span className="text-[11px] text-emerald-400 font-medium">
                {readinessScore >= 80 ? 'Launch Ready' : 'Building'}
              </span>
            </div>
            <div className="w-full h-1.5 rounded-full bg-slate-800 mt-1.5 overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-indigo-500 to-cyan-400 transition-all duration-300"
                style={{ width: `${readinessScore}%` }}
              />
            </div>
          </div>
        </div>

        {/* ====================================================================
            MODULE 1: MINI SELF-ASSESSMENT & INTEREST SURVEY
           ==================================================================== */}
        {activeTab === 'compass' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Left Column: 8-Scenario Assessment & Likes/Dislikes Matrix */}
            <div className="lg:col-span-7 space-y-6">
              {/* Likes & Dislikes Matrix */}
              <div className={`p-5 rounded-2xl border ${cardSurface}`}>
                <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                  <div>
                    <h2 className="font-bold text-lg flex items-center gap-2">
                      <Layers className="w-5 h-5 text-cyan-500" />
                      Step 1A: STREAM Likes &amp; Dislikes Matrix
                    </h2>
                    <p className="text-xs text-slate-400 mt-0.5">
                      Tap each domain to toggle <strong className="text-emerald-400">Like</strong>,{' '}
                      <strong className="text-slate-300">Neutral</strong>, or{' '}
                      <strong className="text-rose-400">Dislike</strong>—your profile updates live.
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 mt-4">
                  {INTEREST_TOPICS.map((topic) => {
                    const stance = assessmentState.interests[topic.id] || 'neutral';
                    const stanceConfig = {
                      like: {
                        label: 'LOVE / LIKE',
                        cls: 'border-emerald-500/50 bg-emerald-500/10 text-emerald-400'
                      },
                      neutral: {
                        label: 'NEUTRAL',
                        cls: darkMode
                          ? 'border-slate-700 bg-slate-950/60 text-slate-400'
                          : 'border-slate-200 bg-slate-50 text-slate-600'
                      },
                      dislike: {
                        label: 'NOT FOR ME',
                        cls: 'border-rose-500/40 bg-rose-500/10 text-rose-400'
                      }
                    }[stance];

                    return (
                      <button
                        key={topic.id}
                        onClick={() => cycleInterestStance(topic.id)}
                        className={`flex items-center justify-between p-3 rounded-xl border text-left transition ${stanceConfig.cls}`}
                      >
                        <div className="flex items-center gap-2.5">
                          <span className="text-lg">{topic.emoji}</span>
                          <span className="text-xs sm:text-sm font-medium">{topic.label}</span>
                        </div>
                        <span className="text-[10px] font-bold tracking-wider px-2 py-0.5 rounded-full border border-current">
                          {stanceConfig.label}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* 8-Question Scenario Assessment */}
              <div className={`p-5 rounded-2xl border ${cardSurface}`}>
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <h2 className="font-bold text-lg flex items-center gap-2">
                      <Compass className="w-5 h-5 text-amber-500" />
                      Step 1B: StrengthsFinder-Lite Scenario Pulse
                    </h2>
                    <p className="text-xs text-slate-400 mt-0.5">
                      Answered {archetypeProfile.answeredCount} of {ASSESSMENT_QUESTIONS.length}{' '}
                      Donovan STREAM scenarios
                    </p>
                  </div>
                  {archetypeProfile.answeredCount > 0 && (
                    <button
                      onClick={() =>
                        setAssessmentState((prev) => ({
                          ...prev,
                          answers: {},
                          completed: false
                        }))
                      }
                      className="text-xs text-slate-400 hover:text-cyan-400 flex items-center gap-1"
                    >
                      <RefreshCw className="w-3.5 h-3.5" /> Reset
                    </button>
                  )}
                </div>

                <div className="space-y-5">
                  {ASSESSMENT_QUESTIONS.map((q, qIndex) => {
                    const selectedIdx = assessmentState.answers[q.id];
                    return (
                      <div
                        key={q.id}
                        className={`p-4 rounded-xl border ${subtleSurface}`}
                      >
                        <p className="font-semibold text-sm mb-3">
                          <span className="text-cyan-500 font-bold mr-1.5">Q{qIndex + 1}.</span>
                          {q.scenario}
                        </p>
                        <div className="grid grid-cols-1 gap-2">
                          {q.options.map((opt, optIdx) => {
                            const isSelected = selectedIdx === optIdx;
                            return (
                              <button
                                key={optIdx}
                                onClick={() => handleSelectAnswer(q.id, optIdx)}
                                className={`p-3 rounded-lg border text-left text-xs sm:text-sm transition flex items-start gap-2.5 ${
                                  isSelected
                                    ? 'border-cyan-500 bg-cyan-500/15 text-cyan-200 font-medium'
                                    : darkMode
                                    ? 'border-slate-800 bg-slate-900/70 text-slate-300 hover:border-slate-700'
                                    : 'border-slate-200 bg-white text-slate-700 hover:border-indigo-300'
                                }`}
                              >
                                <span
                                  className={`mt-0.5 w-4 h-4 rounded-full border flex items-center justify-center shrink-0 ${
                                    isSelected
                                      ? 'border-cyan-400 bg-cyan-500 text-slate-950'
                                      : 'border-slate-500'
                                  }`}
                                >
                                  {isSelected && <Check className="w-3 h-3 stroke-[3]" />}
                                </span>
                                <span>{opt.text}</span>
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Right Column: Live Student Archetype Profile & Opportunity Discovery Feed */}
            <div className="lg:col-span-5 space-y-6">
              {/* Dynamic Archetype Result Card */}
              <div className={`rounded-2xl border overflow-hidden ${cardSurface}`}>
                <div
                  className={`p-5 bg-gradient-to-r ${archetypeProfile.primary.color} text-white`}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold uppercase tracking-wider bg-black/25 px-2.5 py-1 rounded-full">
                      Your Donovan Archetype
                    </span>
                    {React.createElement(archetypeProfile.primary.icon, {
                      className: 'w-6 h-6 text-white/90'
                    })}
                  </div>
                  <h3 className="text-2xl font-extrabold mt-3">
                    {archetypeProfile.primary.name}
                  </h3>
                  <p className="text-sm text-white/90 mt-1.5 leading-relaxed">
                    {archetypeProfile.primary.tagline}
                  </p>
                </div>

                <div className="p-5 space-y-4">
                  {/* Archetype Score Breakdown Bars */}
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2">
                      Strengths Spectrum
                    </p>
                    <div className="space-y-2">
                      {Object.values(ARCHETYPES).map((arch) => {
                        const raw = archetypeProfile.scores[arch.id] || 0;
                        const pct = Math.min(100, Math.round((raw / 24) * 100));
                        return (
                          <div key={arch.id}>
                            <div className="flex justify-between text-xs mb-1">
                              <span className="font-medium">{arch.shortName}</span>
                              <span className="text-slate-400">{raw} pts</span>
                            </div>
                            <div className="w-full h-2 rounded-full bg-slate-800 overflow-hidden">
                              <div
                                className={`h-full bg-gradient-to-r ${arch.color} transition-all duration-300`}
                                style={{ width: `${Math.max(8, pct)}%` }}
                              />
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  {/* Recommended Donovan Pathways */}
                  <div className={`p-3.5 rounded-xl border ${subtleSurface}`}>
                    <p className="text-xs font-bold text-cyan-400 uppercase tracking-wider mb-2">
                      Recommended Donovan School Pathways
                    </p>
                    <ul className="space-y-1.5 text-xs sm:text-sm">
                      {archetypeProfile.primary.pathways.map((p, idx) => (
                        <li key={idx} className="flex items-start gap-2">
                          <ChevronRight className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
                          <span>{p}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Instant Curated Matches */}
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">
                      High-Fit Opportunities for {archetypeProfile.primary.shortName}s
                    </p>
                    <div className="space-y-2.5">
                      {archetypeProfile.primary.discoverySeed.map((item, i) => (
                        <div
                          key={i}
                          className={`p-3 rounded-xl border ${subtleSurface}`}
                        >
                          <div className="flex items-center justify-between gap-2">
                            <span className="font-semibold text-xs sm:text-sm">
                              {item.title}
                            </span>
                            <span className="text-[10px] px-2 py-0.5 rounded-full bg-indigo-500/15 text-indigo-400 border border-indigo-500/30 shrink-0">
                              {item.category}
                            </span>
                          </div>
                          <p className="text-xs text-slate-400 mt-1">{item.fit}</p>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* AI-Powered Live Opportunity Discovery Feed */}
                  <div className="pt-2 border-t border-slate-800">
                    <button
                      onClick={handleGenerateAIDiscovery}
                      disabled={isGeneratingDiscovery}
                      className="w-full py-3 px-4 rounded-xl bg-gradient-to-r from-indigo-600 to-cyan-600 hover:from-indigo-500 hover:to-cyan-500 text-white font-semibold text-sm flex items-center justify-center gap-2 shadow-lg shadow-indigo-500/20 disabled:opacity-60 transition"
                    >
                      <Sparkles className="w-4 h-4 text-amber-300" />
                      <span>
                        {isGeneratingDiscovery
                          ? 'Scanning Scholarships, Co-ops & Competitions...'
                          : 'Generate AI Personalized Discovery Feed'}
                      </span>
                    </button>

                    {aiDiscoveryFeed && (
                      <div className={`mt-4 p-4 rounded-xl border ${subtleSurface}`}>
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-xs font-bold text-amber-400 uppercase tracking-wider">
                            Gemini Live Discovery Matches
                          </span>
                        </div>
                        <FormattedAIOutput text={aiDiscoveryFeed} darkMode={darkMode} />

                        {aiDiscoverySources.length > 0 && (
                          <div className="mt-3 pt-2 border-t border-slate-800">
                            <p className="text-[11px] font-semibold text-slate-400 mb-1">
                              Grounded Web References:
                            </p>
                            <div className="flex flex-wrap gap-1.5">
                              {aiDiscoverySources.slice(0, 4).map((src, i) => (
                                <a
                                  key={i}
                                  href={src.uri}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="inline-flex items-center gap-1 text-[11px] px-2 py-0.5 rounded bg-slate-800 text-cyan-400 hover:underline"
                                >
                                  <span className="truncate max-w-[180px]">{src.title}</span>
                                  <ExternalLink className="w-3 h-3" />
                                </a>
                              ))}
                            </div>
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ====================================================================
            MODULE 2: THE "BRAG-A-LOGUE" & NARRATIVE STORY ENGINE
           ==================================================================== */}
        {activeTab === 'bragalogue' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Left Column: Structured Brag-a-Logue Milestones */}
            <div className="lg:col-span-7 space-y-5">
              <div className={`p-5 rounded-2xl border ${cardSurface}`}>
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <h2 className="font-bold text-lg flex items-center gap-2">
                      <BookOpen className="w-5 h-5 text-amber-500" />
                      The Brag-a-Logue Milestone Vault
                    </h2>
                    <p className="text-xs text-slate-400 mt-0.5">
                      Log builds, competitions, leadership &amp; metrics now so you never face
                      blank-page syndrome on college or scholarship essays.
                    </p>
                  </div>
                  <button
                    onClick={() => setShowBragForm(!showBragForm)}
                    className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs sm:text-sm transition"
                  >
                    <Plus className="w-4 h-4" />
                    <span>Log New Milestone</span>
                  </button>
                </div>

                {/* New Brag-a-Logue Guided Reflection Form */}
                {showBragForm && (
                  <form
                    onSubmit={handleAddBragEntry}
                    className={`mt-5 p-4 rounded-xl border space-y-3.5 ${subtleSurface}`}
                  >
                    <div className="flex items-center justify-between">
                      <h3 className="font-bold text-sm text-cyan-400">
                        Guided STAR+L Reflection Entry
                      </h3>
                      <button
                        type="button"
                        onClick={() => setShowBragForm(false)}
                        className="text-slate-400 hover:text-slate-200"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <label className="block text-xs font-medium mb-1">
                          Project / Achievement Title *
                        </label>
                        <input
                          type="text"
                          required
                          placeholder="e.g., YOLOv8 Game-Piece Detector"
                          value={newBrag.title}
                          onChange={(e) =>
                            setNewBrag({ ...newBrag, title: e.target.value })
                          }
                          className={`w-full px-3 py-2 rounded-lg border text-sm focus:outline-none ${inputSurface}`}
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-medium mb-1">
                          Donovan Program / Arena
                        </label>
                        <select
                          value={newBrag.program}
                          onChange={(e) =>
                            setNewBrag({ ...newBrag, program: e.target.value })
                          }
                          className={`w-full px-3 py-2 rounded-lg border text-sm focus:outline-none ${inputSurface}`}
                        >
                          <option>RoboRAMS FTC (#26461 / #31818)</option>
                          <option>FIRST LEGO League (FLL Mentor/Competitor)</option>
                          <option>REC Aerial Drone Competition</option>
                          <option>D.R.E.A.M.S. Aerospace / LEARNSAT1 CubeSat</option>
                          <option>Unified eSports</option>
                          <option>CTAE / Skilled Trades &amp; Fabrication</option>
                          <option>Community Service / Leadership</option>
                        </select>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <label className="block text-xs font-medium mb-1">Your Role</label>
                        <input
                          type="text"
                          placeholder="e.g., Lead CAD Designer / Team Captain"
                          value={newBrag.role}
                          onChange={(e) =>
                            setNewBrag({ ...newBrag, role: e.target.value })
                          }
                          className={`w-full px-3 py-2 rounded-lg border text-sm focus:outline-none ${inputSurface}`}
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-medium mb-1">Date</label>
                        <input
                          type="date"
                          value={newBrag.date}
                          onChange={(e) =>
                            setNewBrag({ ...newBrag, date: e.target.value })
                          }
                          className={`w-full px-3 py-2 rounded-lg border text-sm focus:outline-none ${inputSurface}`}
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-medium mb-1 text-amber-400">
                        1. The Challenge (What problem, failure, or constraint did you face?)
                      </label>
                      <textarea
                        rows={2}
                        placeholder="Describe the bottleneck, technical failure, or high-stakes goal..."
                        value={newBrag.challenge}
                        onChange={(e) =>
                          setNewBrag({ ...newBrag, challenge: e.target.value })
                        }
                        className={`w-full px-3 py-2 rounded-lg border text-sm focus:outline-none ${inputSurface}`}
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-medium mb-1 text-cyan-400">
                        2. Your Action (What did YOU specifically design, code, build, or lead?) *
                      </label>
                      <textarea
                        rows={2}
                        required
                        placeholder="Use strong action verbs: engineered, trained, organized, soldered, analyzed..."
                        value={newBrag.action}
                        onChange={(e) =>
                          setNewBrag({ ...newBrag, action: e.target.value })
                        }
                        className={`w-full px-3 py-2 rounded-lg border text-sm focus:outline-none ${inputSurface}`}
                      />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <label className="block text-xs font-medium mb-1 text-emerald-400">
                          3. Quantifiable Impact (Numbers, ranks, % gains)
                        </label>
                        <input
                          type="text"
                          placeholder="e.g., Boosted cycle time by 35%, 2nd place Alliance"
                          value={newBrag.impact}
                          onChange={(e) =>
                            setNewBrag({ ...newBrag, impact: e.target.value })
                          }
                          className={`w-full px-3 py-2 rounded-lg border text-sm focus:outline-none ${inputSurface}`}
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-medium mb-1">
                          Skills / Tools (comma-separated)
                        </label>
                        <input
                          type="text"
                          placeholder="Python, Onshape, Soldering, Public Speaking"
                          value={newBrag.skills}
                          onChange={(e) =>
                            setNewBrag({ ...newBrag, skills: e.target.value })
                          }
                          className={`w-full px-3 py-2 rounded-lg border text-sm focus:outline-none ${inputSurface}`}
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-medium mb-1 text-indigo-400">
                        4. Lesson Learned (How did this shape your mindset?)
                      </label>
                      <input
                        type="text"
                        placeholder="What insight will you carry into college or your career?"
                        value={newBrag.lesson}
                        onChange={(e) =>
                          setNewBrag({ ...newBrag, lesson: e.target.value })
                        }
                        className={`w-full px-3 py-2 rounded-lg border text-sm focus:outline-none ${inputSurface}`}
                      />
                    </div>

                    <div className="flex justify-end gap-2 pt-1">
                      <button
                        type="button"
                        onClick={() => setShowBragForm(false)}
                        className="px-4 py-2 rounded-lg text-xs font-medium text-slate-400 hover:text-slate-200"
                      >
                        Cancel
                      </button>
                      <button
                        type="submit"
                        className="px-4 py-2 rounded-lg bg-cyan-600 hover:bg-cyan-500 text-white text-xs font-bold"
                      >
                        Save to Brag-a-Logue
                      </button>
                    </div>
                  </form>
                )}

                {/* Brag Entries List */}
                <div className="mt-5 space-y-4">
                  {bragEntries.map((entry) => {
                    const isChecked = selectedBragIds.includes(entry.id);
                    return (
                      <div
                        key={entry.id}
                        className={`p-4 rounded-xl border transition ${
                          isChecked
                            ? darkMode
                              ? 'border-cyan-500/50 bg-slate-950/90'
                              : 'border-indigo-400 bg-indigo-50/40'
                            : subtleSurface
                        }`}
                      >
                        <div className="flex items-start justify-between gap-3">
                          <div className="flex items-start gap-3">
                            <button
                              onClick={() => toggleBragSelection(entry.id)}
                              title="Select entry for AI Story Translator"
                              className="mt-1 text-cyan-500 hover:text-cyan-400"
                            >
                              {isChecked ? (
                                <CheckCircle2 className="w-5 h-5" />
                              ) : (
                                <Circle className="w-5 h-5 text-slate-500" />
                              )}
                            </button>
                            <div>
                              <div className="flex flex-wrap items-center gap-2">
                                <h3 className="font-bold text-sm sm:text-base">
                                  {entry.title}
                                </h3>
                                <span className="text-[11px] px-2 py-0.5 rounded-full bg-amber-500/15 text-amber-400 border border-amber-500/30 font-medium">
                                  {entry.program}
                                </span>
                              </div>
                              <p className="text-xs text-slate-400 mt-0.5">
                                {entry.role} &bull; {entry.date}
                              </p>
                            </div>
                          </div>

                          <button
                            onClick={() =>
                              setBragEntries((prev) =>
                                prev.filter((item) => item.id !== entry.id)
                              )
                            }
                            title="Delete entry"
                            className="text-slate-500 hover:text-rose-400 p-1"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>

                        <div className="mt-3 pl-8 space-y-1.5 text-xs sm:text-sm">
                          {entry.challenge && (
                            <p>
                              <span className="font-semibold text-amber-400">Challenge: </span>
                              {entry.challenge}
                            </p>
                          )}
                          <p>
                            <span className="font-semibold text-cyan-400">Action: </span>
                            {entry.action}
                          </p>
                          {entry.impact && (
                            <p>
                              <span className="font-semibold text-emerald-400">Impact: </span>
                              {entry.impact}
                            </p>
                          )}
                          {entry.lesson && (
                            <p className="italic text-slate-400">
                              <span className="font-semibold not-italic text-indigo-400">
                                Takeaway:{' '}
                              </span>
                              “{entry.lesson}”
                            </p>
                          )}

                          {entry.skills?.length > 0 && (
                            <div className="flex flex-wrap gap-1.5 pt-1.5">
                              {entry.skills.map((sk, idx) => (
                                <span
                                  key={idx}
                                  className={`text-[11px] px-2 py-0.5 rounded-md border ${
                                    darkMode
                                      ? 'bg-slate-900 border-slate-700 text-slate-300'
                                      : 'bg-white border-slate-200 text-slate-600'
                                  }`}
                                >
                                  {sk}
                                </span>
                              ))}
                            </div>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Right Column: AI Essay & LinkedIn Translator */}
            <div className="lg:col-span-5 space-y-5">
              <div className={`p-5 rounded-2xl border ${cardSurface}`}>
                <div className="flex items-center gap-2 mb-2">
                  <Sparkles className="w-5 h-5 text-cyan-400" />
                  <h2 className="font-bold text-lg">AI Essay &amp; LinkedIn Translator</h2>
                </div>
                <p className="text-xs text-slate-400 leading-relaxed">
                  Check the Brag-a-Logue entries on the left ({selectedBragIds.length} selected),
                  then synthesize them into a polished LinkedIn profile and a compelling Common
                  App / scholarship essay hook.
                </p>

                <button
                  onClick={handleTranslateBragToNarrative}
                  disabled={isTranslatingNarrative}
                  className="mt-4 w-full py-3 px-4 rounded-xl bg-gradient-to-r from-indigo-600 to-cyan-600 hover:from-indigo-500 hover:to-cyan-500 text-white font-semibold text-sm flex items-center justify-center gap-2 shadow-lg shadow-indigo-500/20 disabled:opacity-60 transition"
                >
                  <Sparkles className="w-4 h-4 text-amber-300" />
                  <span>
                    {isTranslatingNarrative
                      ? 'Crafting LinkedIn & Essay Narrative...'
                      : `Synthesize ${selectedBragIds.length} Selected Milestone(s)`}
                  </span>
                </button>

                {/* LinkedIn Output Card */}
                <div className={`mt-5 p-4 rounded-xl border ${subtleSurface}`}>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-bold uppercase tracking-wider text-cyan-400 flex items-center gap-1.5">
                      <Linkedin className="w-4 h-4" />
                      LinkedIn “About” &amp; Experience Bullets
                    </span>
                    {narrativeOutput.linkedin && (
                      <button
                        onClick={() => handleCopyText(narrativeOutput.linkedin, 'LinkedIn Copy')}
                        className="text-xs flex items-center gap-1 text-slate-400 hover:text-white"
                      >
                        {copiedField === 'LinkedIn Copy' ? (
                          <Check className="w-3.5 h-3.5 text-emerald-400" />
                        ) : (
                          <Copy className="w-3.5 h-3.5" />
                        )}
                        <span>Copy</span>
                      </button>
                    )}
                  </div>
                  {narrativeOutput.linkedin ? (
                    <FormattedAIOutput text={narrativeOutput.linkedin} darkMode={darkMode} />
                  ) : (
                    <p className="text-xs text-slate-500 italic">
                      Click “Synthesize” above to transform your raw technical milestones into
                      recruiter- and admissions-ready LinkedIn copy.
                    </p>
                  )}
                </div>

                {/* Common App / Scholarship Essay Hook Card */}
                <div className={`mt-4 p-4 rounded-xl border ${subtleSurface}`}>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-bold uppercase tracking-wider text-amber-400 flex items-center gap-1.5">
                      <FileText className="w-4 h-4" />
                      Scholarship &amp; Common App Essay Hook
                    </span>
                    {narrativeOutput.essay && (
                      <button
                        onClick={() => handleCopyText(narrativeOutput.essay, 'Essay Hook')}
                        className="text-xs flex items-center gap-1 text-slate-400 hover:text-white"
                      >
                        {copiedField === 'Essay Hook' ? (
                          <Check className="w-3.5 h-3.5 text-emerald-400" />
                        ) : (
                          <Copy className="w-3.5 h-3.5" />
                        )}
                        <span>Copy</span>
                      </button>
                    )}
                  </div>
                  {narrativeOutput.essay ? (
                    <FormattedAIOutput text={narrativeOutput.essay} darkMode={darkMode} />
                  ) : (
                    <p className="text-xs text-slate-500 italic">
                      Your vivid story opener—built around real engineering setbacks and
                      breakthroughs—will appear here.
                    </p>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ====================================================================
            MODULE 3: PROACTIVE OPPORTUNITY & SCHOLARSHIP KANBAN TRACKER
           ==================================================================== */}
        {activeTab === 'opportunities' && (
          <div className="space-y-5">
            {/* Filter & Action Toolbar */}
            <div className={`p-4 rounded-2xl border flex flex-wrap items-center justify-between gap-3 ${cardSurface}`}>
              <div className="flex flex-wrap items-center gap-1.5">
                <Filter className="w-4 h-4 text-slate-400 mr-1" />
                {[
                  'All',
                  'Scholarships',
                  'Competitions',
                  'Internships/Co-ops',
                  'Jobs',
                  'Life-Fulfilling / Passion'
                ].map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setOppFilterCategory(cat)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-medium transition ${
                      oppFilterCategory === cat
                        ? 'bg-indigo-600 text-white'
                        : darkMode
                        ? 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                        : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>

              <button
                onClick={() => setShowOppForm(!showOppForm)}
                className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-xs sm:text-sm transition"
              >
                <Plus className="w-4 h-4" />
                <span>Add Opportunity</span>
              </button>
            </div>

            {/* Add Opportunity Modal/Panel */}
            {showOppForm && (
              <form
                onSubmit={handleAddOpportunity}
                className={`p-5 rounded-2xl border space-y-4 ${cardSurface}`}
              >
                <div className="flex items-center justify-between">
                  <h3 className="font-bold text-base text-emerald-400">
                    Add Opportunity to Your Pipeline
                  </h3>
                  <button
                    type="button"
                    onClick={() => setShowOppForm(false)}
                    className="text-slate-400 hover:text-white"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div>
                    <label className="block text-xs font-medium mb-1">Opportunity Title *</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g., Georgia HOPE / Zell Miller or Local Tech Co-op"
                      value={newOpp.title}
                      onChange={(e) => setNewOpp({ ...newOpp, title: e.target.value })}
                      className={`w-full px-3 py-2 rounded-lg border text-sm focus:outline-none ${inputSurface}`}
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium mb-1">Category</label>
                    <select
                      value={newOpp.category}
                      onChange={(e) => setNewOpp({ ...newOpp, category: e.target.value })}
                      className={`w-full px-3 py-2 rounded-lg border text-sm focus:outline-none ${inputSurface}`}
                    >
                      <option>Scholarships</option>
                      <option>Competitions</option>
                      <option>Internships/Co-ops</option>
                      <option>Jobs</option>
                      <option>Life-Fulfilling / Passion</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-medium mb-1">Pipeline Stage</label>
                    <select
                      value={newOpp.status}
                      onChange={(e) => setNewOpp({ ...newOpp, status: e.target.value })}
                      className={`w-full px-3 py-2 rounded-lg border text-sm focus:outline-none ${inputSurface}`}
                    >
                      {KANBAN_COLUMNS.map((col) => (
                        <option key={col}>{col}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div>
                    <label className="block text-xs font-medium mb-1">Deadline</label>
                    <input
                      type="date"
                      value={newOpp.deadline}
                      onChange={(e) => setNewOpp({ ...newOpp, deadline: e.target.value })}
                      className={`w-full px-3 py-2 rounded-lg border text-sm focus:outline-none ${inputSurface}`}
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium mb-1">Award / Value</label>
                    <input
                      type="text"
                      placeholder="e.g., $2,500 or Paid Summer Internship"
                      value={newOpp.amount}
                      onChange={(e) => setNewOpp({ ...newOpp, amount: e.target.value })}
                      className={`w-full px-3 py-2 rounded-lg border text-sm focus:outline-none ${inputSurface}`}
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium mb-1">Source / Mentor Contact</label>
                    <input
                      type="text"
                      placeholder="e.g., RoboRAMS Scholarship Watch"
                      value={newOpp.source}
                      onChange={(e) => setNewOpp({ ...newOpp, source: e.target.value })}
                      className={`w-full px-3 py-2 rounded-lg border text-sm focus:outline-none ${inputSurface}`}
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-medium mb-1">Strategy Notes</label>
                  <input
                    type="text"
                    placeholder="Key essay angle, Brag-a-Logue tie-in, or required documents..."
                    value={newOpp.notes}
                    onChange={(e) => setNewOpp({ ...newOpp, notes: e.target.value })}
                    className={`w-full px-3 py-2 rounded-lg border text-sm focus:outline-none ${inputSurface}`}
                  />
                </div>

                <div className="flex justify-end gap-2">
                  <button
                    type="button"
                    onClick={() => setShowOppForm(false)}
                    className="px-4 py-2 text-xs text-slate-400"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-4 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold"
                  >
                    Add to Board
                  </button>
                </div>
              </form>
            )}

            {/* 4-Column Responsive Kanban Board */}
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
              {KANBAN_COLUMNS.map((column) => {
                const colItems = filteredOpportunities.filter((o) => o.status === column);
                return (
                  <div
                    key={column}
                    className={`p-3.5 rounded-2xl border flex flex-col min-h-[380px] ${cardSurface}`}
                  >
                    <div className="flex items-center justify-between pb-3 mb-3 border-b border-slate-800">
                      <h3 className="font-bold text-xs uppercase tracking-wider text-slate-300">
                        {column}
                      </h3>
                      <span className="px-2 py-0.5 rounded-full text-xs font-bold bg-slate-800 text-cyan-400">
                        {colItems.length}
                      </span>
                    </div>

                    <div className="space-y-3 flex-1">
                      {colItems.map((opp) => {
                        const badge = getDeadlineBadge(opp.deadline);
                        return (
                          <div
                            key={opp.id}
                            className={`p-3.5 rounded-xl border space-y-2.5 ${subtleSurface}`}
                          >
                            <div className="flex items-start justify-between gap-2">
                              <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-indigo-500/15 text-indigo-400 border border-indigo-500/30">
                                {opp.category}
                              </span>
                              {badge && (
                                <span
                                  className={`text-[10px] font-semibold px-2 py-0.5 rounded border ${badge.cls}`}
                                >
                                  {badge.label}
                                </span>
                              )}
                            </div>

                            <h4 className="font-bold text-sm leading-snug">{opp.title}</h4>

                            {opp.amount && (
                              <p className="text-xs font-semibold text-emerald-400">
                                {opp.amount}
                              </p>
                            )}

                            {opp.notes && (
                              <p className="text-xs text-slate-400 leading-relaxed">
                                {opp.notes}
                              </p>
                            )}

                            {/* Interactive Action Checklist */}
                            {opp.checklist?.length > 0 && (
                              <div className="pt-1 space-y-1">
                                {opp.checklist.map((chk) => (
                                  <button
                                    key={chk.id}
                                    onClick={() => toggleOppChecklist(opp.id, chk.id)}
                                    className="flex items-start gap-1.5 text-left text-[11px] w-full group"
                                  >
                                    {chk.done ? (
                                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                                    ) : (
                                      <Circle className="w-3.5 h-3.5 text-slate-500 group-hover:text-cyan-400 shrink-0 mt-0.5" />
                                    )}
                                    <span
                                      className={
                                        chk.done
                                          ? 'line-through text-slate-500'
                                          : 'text-slate-300'
                                      }
                                    >
                                      {chk.text}
                                    </span>
                                  </button>
                                ))}
                              </div>
                            )}

                            {/* Stage Switcher & Delete */}
                            <div className="pt-2 border-t border-slate-800/80 flex items-center justify-between gap-2">
                              <select
                                value={opp.status}
                                onChange={(e) =>
                                  moveOpportunityStatus(opp.id, e.target.value)
                                }
                                aria-label="Move opportunity stage"
                                className={`text-[11px] px-2 py-1 rounded border focus:outline-none ${inputSurface}`}
                              >
                                {KANBAN_COLUMNS.map((c) => (
                                  <option key={c} value={c}>
                                    Move: {c}
                                  </option>
                                ))}
                              </select>

                              <button
                                onClick={() =>
                                  setOpportunities((prev) =>
                                    prev.filter((item) => item.id !== opp.id)
                                  )
                                }
                                title="Remove opportunity"
                                className="text-slate-500 hover:text-rose-400 p-1"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          </div>
                        );
                      })}

                      {colItems.length === 0 && (
                        <div className="h-32 rounded-xl border border-dashed border-slate-800 flex items-center justify-center text-xs text-slate-500 text-center p-4">
                          No items in this stage
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* ====================================================================
            MODULE 4: PORTFOLIO READINESS BUILDER & MR. BRASKI REFERENCE HUB
           ==================================================================== */}
        {activeTab === 'portfolio' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Left Column: Portfolio & LinkedIn Readiness Checklist */}
            <div className="lg:col-span-6 space-y-6">
              <div className={`p-5 rounded-2xl border ${cardSurface}`}>
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <h2 className="font-bold text-lg flex items-center gap-2">
                      <UserCheck className="w-5 h-5 text-emerald-400" />
                      Portfolio &amp; LinkedIn Readiness Audit
                    </h2>
                    <p className="text-xs text-slate-400 mt-0.5">
                      Complete these 6 executive milestones before sending college, internship,
                      or scholarship applications.
                    </p>
                  </div>
                  <div className="text-right">
                    <span className="text-2xl font-extrabold text-cyan-400">
                      {readinessScore}%
                    </span>
                    <p className="text-[10px] uppercase tracking-wider text-slate-400">
                      Readiness
                    </p>
                  </div>
                </div>

                <div className="w-full h-2.5 rounded-full bg-slate-800 mb-5 overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-emerald-500 via-cyan-400 to-indigo-500 transition-all duration-300"
                    style={{ width: `${readinessScore}%` }}
                  />
                </div>

                <div className="space-y-2.5">
                  {portfolioItems.map((item) => (
                    <button
                      key={item.id}
                      onClick={() =>
                        setPortfolioItems((prev) =>
                          prev.map((p) => (p.id === item.id ? { ...p, done: !p.done } : p))
                        )
                      }
                      className={`w-full p-3.5 rounded-xl border text-left flex items-start gap-3 transition ${
                        item.done
                          ? darkMode
                            ? 'border-emerald-500/40 bg-emerald-500/10'
                            : 'border-emerald-300 bg-emerald-50'
                          : subtleSurface
                      }`}
                    >
                      {item.done ? (
                        <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                      ) : (
                        <Circle className="w-5 h-5 text-slate-500 shrink-0 mt-0.5" />
                      )}
                      <div>
                        <span className="text-[10px] font-bold uppercase tracking-wider text-cyan-400">
                          {item.category}
                        </span>
                        <p
                          className={`text-xs sm:text-sm mt-0.5 ${
                            item.done ? 'line-through text-slate-400' : ''
                          }`}
                        >
                          {item.label}
                        </p>
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Curated Thought Leaders & Watchlist */}
              <div className={`p-5 rounded-2xl border ${cardSurface}`}>
                <div className="flex items-center gap-2 mb-3">
                  <PlayCircle className="w-5 h-5 text-amber-500" />
                  <h2 className="font-bold text-lg">
                    STREAM Thought Leaders &amp; Craft Watchlist
                  </h2>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {THOUGHT_LEADERS.map((leader, idx) => (
                    <a
                      key={idx}
                      href={leader.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`p-3.5 rounded-xl border hover:border-cyan-500/60 transition flex flex-col justify-between ${subtleSurface}`}
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-[10px] font-bold uppercase tracking-wider text-amber-400">
                            {leader.category}
                          </span>
                          <ExternalLink className="w-3.5 h-3.5 text-slate-400" />
                        </div>
                        <h3 className="font-bold text-sm mt-1">{leader.name}</h3>
                        <p className="text-[11px] text-cyan-400">{leader.role}</p>
                        <p className="text-xs text-slate-400 mt-1.5 leading-relaxed">
                          {leader.topic}
                        </p>
                      </div>
                    </a>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Column: Mr. Braski's Official Donovan STREAM Portals */}
            <div className="lg:col-span-6 space-y-6">
              <div className={`p-5 rounded-2xl border ${cardSurface}`}>
                <div className="flex items-center gap-2 mb-2">
                  <Rocket className="w-5 h-5 text-cyan-400" />
                  <h2 className="font-bold text-lg">
                    Donovan STREAM &amp; Mr. Braski Command Portals
                  </h2>
                </div>
                <p className="text-xs text-slate-400 mb-4">
                  Direct links to Mr. Braski’s live scholarship databases, Moneyball scouting
                  leaderboards, and STREAM project video archives.
                </p>

                <div className="space-y-3">
                  {REFERENCE_PORTALS.map((portal, idx) => {
                    const Icon = portal.icon;
                    return (
                      <a
                        key={idx}
                        href={portal.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`block p-4 rounded-xl border hover:border-indigo-500 transition group ${subtleSurface}`}
                      >
                        <div className="flex items-start justify-between gap-3">
                          <div className="flex items-start gap-3">
                            <div className="p-2.5 rounded-xl bg-indigo-500/15 text-indigo-400 group-hover:bg-indigo-600 group-hover:text-white transition">
                              <Icon className="w-5 h-5" />
                            </div>
                            <div>
                              <div className="flex items-center gap-2">
                                <h3 className="font-bold text-sm sm:text-base group-hover:text-cyan-400 transition">
                                  {portal.title}
                                </h3>
                                <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-slate-800 text-slate-300">
                                  {portal.tag}
                                </span>
                              </div>
                              <p className="text-xs text-slate-400 mt-1 leading-relaxed">
                                {portal.desc}
                              </p>
                              <p className="text-[11px] text-cyan-500/80 mt-1.5 truncate max-w-md">
                                {portal.url}
                              </p>
                            </div>
                          </div>
                          <ExternalLink className="w-4 h-4 text-slate-400 group-hover:text-cyan-400 shrink-0 mt-1" />
                        </div>
                      </a>
                    );
                  })}
                </div>
              </div>

              {/* Quick Counselor Action Card */}
              <div className="p-5 rounded-2xl bg-gradient-to-br from-indigo-900/70 via-slate-900 to-cyan-950/70 border border-indigo-500/30 text-white">
                <h3 className="font-bold text-base flex items-center gap-2">
                  <Sparkles className="w-5 h-5 text-amber-400" />
                  Need a Custom Mentor Brag-Sheet or Capstone Idea?
                </h3>
                <p className="text-xs text-slate-300 mt-1.5 leading-relaxed">
                  Launch the AI Guidance Counselor Co-Pilot to turn your Brag-a-Logue entries
                  into a 1-page recommendation briefing for Mr. Braski, or brainstorm a capstone
                  project tailored to your <strong className="text-cyan-300">{archetypeProfile.primary.shortName}</strong> strengths.
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  <button
                    onClick={() => {
                      setCopilotOpen(true);
                      handleSendChat(
                        'Turn my Brag-a-Logue entries into a concise 150-word scholarship bio and mentor brag-sheet summary for Mr. Braski.'
                      );
                    }}
                    className="px-3.5 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs transition"
                  >
                    Generate 150-Word Scholarship Bio
                  </button>
                  <button
                    onClick={() => {
                      setCopilotOpen(true);
                      handleSendChat(
                        'Suggest a high-impact capstone project for my Donovan portfolio that bridges my strengths archetype and UGA/Athens tech opportunities.'
                      );
                    }}
                    className="px-3.5 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-white font-semibold text-xs border border-white/20 transition"
                  >
                    Suggest Portfolio Capstone
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </main>

      {/* ======================================================================
          MODULE 5: SLIDE-OVER AI GUIDANCE COUNSELOR CO-PILOT DRAWER
         ====================================================================== */}
      {copilotOpen && (
        <div className="fixed inset-0 z-50 flex justify-end bg-black/60 backdrop-blur-xs">
          <div
            className={`w-full max-w-lg h-full flex flex-col border-l shadow-2xl ${
              darkMode
                ? 'bg-slate-950 border-slate-800 text-slate-100'
                : 'bg-white border-slate-200 text-slate-900'
            }`}
          >
            {/* Drawer Header */}
            <div className="p-4 border-b border-slate-800 flex items-center justify-between bg-gradient-to-r from-indigo-950 to-slate-900 text-white">
              <div className="flex items-center gap-2.5">
                <div className="p-2 rounded-xl bg-cyan-500/20 border border-cyan-400/30">
                  <MessageSquare className="w-5 h-5 text-cyan-300" />
                </div>
                <div>
                  <h3 className="font-bold text-sm sm:text-base">
                    Donovan AI Guidance Counselor
                  </h3>
                  <p className="text-[11px] text-cyan-300">
                    Context-Aware: {archetypeProfile.primary.shortName} &bull; {bragEntries.length}{' '}
                    Milestones
                  </p>
                </div>
              </div>
              <button
                onClick={() => setCopilotOpen(false)}
                className="p-1.5 rounded-lg hover:bg-white/10 text-slate-300"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Quick-Action Prompt Pills */}
            <div className="p-3 border-b border-slate-800/80 flex gap-1.5 overflow-x-auto">
              {[
                'Find scholarships matching my archetype',
                'Turn my Brag-a-Logue into a 150-word scholarship bio',
                'Suggest a capstone project for my portfolio'
              ].map((prompt, idx) => (
                <button
                  key={idx}
                  onClick={() => handleSendChat(prompt)}
                  disabled={isChatLoading}
                  className="px-3 py-1.5 rounded-full text-[11px] font-medium whitespace-nowrap bg-indigo-500/15 text-cyan-300 border border-indigo-500/30 hover:bg-indigo-500/25 transition"
                >
                  {prompt}
                </button>
              ))}
            </div>

            {/* Chat Transcript */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4">
              {chatMessages.map((msg, idx) => (
                <div
                  key={idx}
                  className={`flex ${
                    msg.role === 'user' ? 'justify-end' : 'justify-start'
                  }`}
                >
                  <div
                    className={`max-w-[88%] rounded-2xl px-4 py-3 text-sm ${
                      msg.role === 'user'
                        ? 'bg-indigo-600 text-white rounded-br-sm'
                        : darkMode
                        ? 'bg-slate-900 border border-slate-800 text-slate-100 rounded-bl-sm'
                        : 'bg-slate-100 border border-slate-200 text-slate-900 rounded-bl-sm'
                    }`}
                  >
                    {msg.role === 'user' ? (
                      <p>{msg.text}</p>
                    ) : (
                      <FormattedAIOutput text={msg.text} darkMode={darkMode} />
                    )}
                  </div>
                </div>
              ))}

              {isChatLoading && (
                <div className="flex justify-start">
                  <div
                    className={`px-4 py-3 rounded-2xl border text-xs flex items-center gap-2 ${subtleSurface}`}
                  >
                    <RefreshCw className="w-3.5 h-3.5 animate-spin text-cyan-400" />
                    <span>Analyzing your Brag-a-Logue &amp; Donovan pathways...</span>
                  </div>
                </div>
              )}
              <div ref={chatEndRef} />
            </div>

            {/* Chat Input Form */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleSendChat();
              }}
              className="p-3.5 border-t border-slate-800 flex items-center gap-2"
            >
              <input
                type="text"
                value={chatInput}
                onChange={(e) => setChatInput(e.target.value)}
                placeholder="Ask about scholarships, essays, LinkedIn, or UGA/Athens internships..."
                className={`flex-1 px-3.5 py-2.5 rounded-xl border text-sm focus:outline-none ${inputSurface}`}
              />
              <button
                type="submit"
                disabled={isChatLoading || !chatInput.trim()}
                className="p-2.5 rounded-xl bg-cyan-600 hover:bg-cyan-500 text-white disabled:opacity-50 transition"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}