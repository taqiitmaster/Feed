import noor from './assets/noor.jpg'
import irfan from './assets/irfan.jpg'
import asim from './assets/asim.jpg'
import shiraz from './assets/shiraz.jpg'
import usman from './assets/usman.jpg'
import anwar from './assets/anwar.jpg'
import ruqqia from './assets/ruqqia.jpg'
import niaz from './assets/niaz.jpg'
import imtiaz from './assets/imtiaz.jpg'

export const IBAN = 'PK84FAYS3598499000013161'

export const services = [
  { icon: 'book', title: 'Educational Development', desc: 'Funding and resources that strengthen teaching, learning and academic facilities for students.' },
  { icon: 'flask', title: 'Research & Innovation', desc: 'Backing student and faculty research that advances engineering knowledge and real-world solutions.' },
  { icon: 'briefcase', title: 'Internship Programs', desc: 'Structured, hands-on industry training that prepares students for professional careers.' },
  { icon: 'tools', title: 'Skills Development', desc: 'Practical workshops in emerging technologies that bridge classroom and industry.' },
  { icon: 'users', title: 'Alumni Mentorship', desc: 'Connecting experienced graduates with students for guidance and career direction.' },
  { icon: 'chip', title: 'Technology Initiatives', desc: 'Projects that bring modern tools, labs and digital capability to campus.' },
  { icon: 'link', title: 'Industry Linkages', desc: 'Building lasting partnerships between UET, alumni organisations and industry.' },
]

export const stats = [
  { target: 3, suffix: '', label: 'Internship Cycles Delivered' },
  { target: 250, suffix: '+', label: 'Students Benefited' },
  { target: 120, suffix: '+', label: 'Alumni Contributors' },
  { target: 4000, suffix: '+', label: 'Training Hours Delivered' },
  { target: 8, suffix: '', label: 'Educational Initiatives' },
]

// Committee. `photo` when available, otherwise `initials` are shown.
export const members = [
  { name: 'Dr. Noor Muhammad Sheikh', role: 'President', photo: noor },
  { name: 'Muhammad Irfan Gohar', role: 'Vice President', photo: irfan },
  { name: 'Mian Asim Aziz', role: 'General Secretary', photo: asim },
  { name: 'Ahmad Hassan Sheraz', role: 'Finance Secretary', photo: shiraz },
  { name: 'Salis Usman', role: 'Member', photo: usman },
  { name: 'Junaid Ishaq Qureshi', role: 'Member', initials: 'JQ' },
  { name: 'Ruqayya Khan', role: 'Member', photo: ruqqia },
  { name: 'Anwar Pasha', role: 'Member', photo: anwar },
  { name: 'Niaz Ahmed', role: 'Member', photo: niaz },
  { name: 'Prof. Dr. Imtiaz Ahmed', role: 'Member', photo: imtiaz },
]

export const govPrinciples = [
  'An elected committee accountable to the alumni community.',
  'Clear separation of leadership, finance and operations.',
  'Decisions recorded through formal meetings.',
  'Independent verification and non-profit registration.',
  'Reports and governance documents available to all.',
]

// Document library. `view` opens the Drive preview in a new tab.
const drive = (id) => `https://drive.google.com/file/d/${id}/preview`
export const docGroups = [
  {
    heading: 'Governance Documents',
    mist: false,
    docs: [
      { title: 'Verification Report', desc: "Independent verification of FEED's organisational status and standing.", view: drive('1sNjCzrLa6qM1XfZ3jmevylVFYGsqZmt5') },
      { title: 'Registration Certificate', desc: "Official registration certificate issued by the Charity Commission, confirming FEED's status as a registered non-profit.", view: drive('1Ant67mzkDmnQB7OK_brsZiKXn7hzMkSk') },
      { title: 'Memorandum', desc: "The founding memorandum setting out FEED's purpose, scope and rules.", view: drive('1aBjHT2gJOVKkM8PPiWOwv3yCXt6rM3nu') },
    ],
  },
  {
    heading: 'Reports',
    mist: true,
    docs: [
      { title: 'Achievement Report 2025', desc: "A full account of FEED's programmes, activities and outcomes across 2025.", view: drive('1BiGp8SvPk0uH2Rvq-DUnxn7jyOgY7Wkg') },
    ],
  },
  {
    heading: 'Projects',
    mist: false,
    docs: [
      { title: 'AI-Driven Safe Campus', desc: 'Overview, objectives and progress of the AI-powered campus safety initiative.', view: drive('1gyZ6a873FOOaGrjFdF_2QS3F1l8F_M-M') },
    ],
  },
]

export const faqs = [
  { q: 'How much of my donation reaches students?', a: '100% of donations are utilised for educational and developmental initiatives. The committee volunteers its time, and use of funds is documented in published reports.' },
  { q: 'Can I donate from outside Pakistan?', a: 'Yes. The IBAN can be used for international transfers. If you need additional bank details for an overseas transfer, please contact us.' },
  { q: 'Will I receive confirmation?', a: 'Yes. After transferring, please contact us with your transaction reference and we will acknowledge your contribution.' },
]

export const timeline = [
  { yr: 'Origins', text: 'Alumni begin informally supporting students and small campus initiatives, laying the groundwork for an organised effort.' },
  { yr: 'Formation of FEED', text: 'FEED is formally established and registered as a non-profit, with a constitution, memorandum and elected committee.' },
  { yr: 'First Internship Cycle', text: 'FEED launches its structured internship programme, giving students hands-on industry training delivered by alumni and partners.' },
  { yr: 'Expansion', text: 'Programmes broaden to research support, mentorship, skills workshops and technology initiatives such as AI-Driven Safe Campus.' },
  { yr: '2025 — Reporting & Transparency', text: 'FEED publishes its Achievement Report 2025 and a full set of governance documents.' },
  { yr: '2026 — Internship Cycle 3', text: 'The third internship cycle begins in January 2026, covering AI, Generative AI, Cyber Security, Multimedia and Digital Technologies.' },
]
