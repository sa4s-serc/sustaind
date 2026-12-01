import Link from 'next/link';

const basePath = process.env.NODE_ENV === 'production' ? '/sustaind' : '';
const posterSrc = `${basePath}/data/images/workshop-poster.png`;
const logosSrc = `${basePath}/data/images/workshop-logos.png`;
const contactEmail ='serc.admin@iiit.ac.in';

const facts = [
    { label: 'Date', value: 'Friday, 4 December 2026' },
    { label: 'Time', value: '9:00 AM to 4:30 PM' },
    { label: 'Venue', value: 'Software Engineering Research Center, IIIT Hyderabad' },
    { label: 'Registration', value: 'Closed on Saturday, 28 November 2026' },
];

const learn = [
    'Explain, in plain terms, what an agentic AI system is.',
    'Describe sustainability as more than "green". It spans environmental, economic, technical, social and individual dimensions.',
    'See why agentic systems raise new sustainability concerns.',
    'Recognize that architecture decisions shape sustainability.',
    "Get a feel for SustAInd's research and apply one idea in a small group exercise.",
];

const hands = [
    'Measuring energy consumption',
    'Optimizing agent designs',
    'Assessing technical debt',
    'Exploring runtime adaptations',
];

type Part = { time: string; title: string; who?: string };

const tutorialParts: Part[] = [
    { time: '10:30 to 11:10', title: 'Introduction to the tutorial' },
    { time: '11:10 to 11:20', title: 'Tea break' },
    { time: '11:20 to 11:25', title: 'Setup: open the Colab notebook and run the first cell', who: 'Aneetta Sara Shany' },
    { time: '11:25 to 11:45', title: 'One LLM, one question: what does an answer cost?', who: 'Aneetta Sara Shany' },
    { time: '11:45 to 12:00', title: 'From one LLM call to a helpdesk agent', who: 'Aneetta Sara Shany' },
    { time: '12:00 to 12:10', title: 'Look at the code: what smells?', who: 'Chandru' },
    { time: '12:10 to 12:25', title: 'When things go wrong while it runs', who: 'Akhila Matathammal and Shaunak Biswas' },
    { time: '12:25 to 12:30', title: 'Close: all the numbers in one table, and a note on the hackathon' },
];

const schedule: { time: string; title: string; note: string; parts?: Part[] }[] = [
    { time: '9:00 to 9:30 AM', title: 'Registration of participants', note: 'Attendance is marked.' },
    { time: '9:30 to 10:30 AM', title: 'Introduction by Prof. Karthik', note: 'An introduction to SustAInd and a talk on Agentic AI. Attendance is marked.' },
    {
        time: '10:30 AM to 12:30 PM',
        title: 'Hands-on tutorials by the SustAInd team',
        note: 'Sustainability in Agentic AI at design time and run time, and self-adaptation. Bring your laptop. Attendance is marked.',
        parts: tutorialParts,
    },
    { time: '12:30 to 1:30 PM', title: 'Lunch', note: '' },
    {
        time: '1:30 to 4:15 PM',
        title: 'Hackathon and presentations by the SustAInd team',
        note: '10 groups of 3 students, pre-assigned by the SustAInd team. Each group gets one problem statement. Tea and coffee break in between.',
    },
    { time: '4:15 to 4:30 PM', title: 'Conclusion', note: 'Attendance is marked.' },
];

const details = [
    { title: 'Who it is for', body: 'Engineering students. The workshop is aimed at undergraduate, postgraduate and PhD students interested in Agentic AI and sustainability.' },
    { title: 'Cost', body: 'Registration is free.' },
    { title: 'Selection', body: 'Seats were limited so the workshop stays interactive. Registrations were shortlisted, and the selected participants are listed on this page.' },
    { title: 'Certificate', body: 'All attendees receive a participation certificate. Attendance is mandatory at the introduction, the tutorials and the conclusion.' },
    { title: 'What to bring', body: 'Your own laptop.' },
    { title: 'Accommodation', body: 'Accommodation support is not available because of logistical constraints.' },
];

// Selected participants, sorted by name.
const participants = [
    { name: 'Aisha Shahid Khan', affiliation: 'Chaitanya Bharathi Institute of Technology' },
    { name: 'Aishwarya Kattupalli', affiliation: 'BVRIT HYDERABAD College of Engineering for Women' },
    { name: 'Amey Sachin Kamat', affiliation: 'NIT Goa' },
    { name: 'Dr. Anjana M S', affiliation: 'Amrita Vishwa Vidyapeetham' },
    { name: 'Aritra Baksi', affiliation: 'Jalpaiguri Government Engineering College' },
    { name: 'Avanti Santosh Dharmapurikar', affiliation: 'BVRIT HYDERABAD College of Engineering for Women' },
    { name: 'Balagani Shanmukh', affiliation: 'C R Rao AIMSCS' },
    { name: 'Bhavya Palakonda', affiliation: 'ACE Engineering College' },
    { name: 'Bijli Rakesh', affiliation: 'GITAM Hyderabad' },
    { name: 'Ch Santhosh', affiliation: 'BITS' },
    { name: 'CH Sriram Teja', affiliation: 'Keshav Memorial College of Engineering' },
    { name: 'Cherukuri Sai Praharshitha', affiliation: 'BVRIT HYDERABAD College of Engineering for Women' },
    { name: 'Deepti Ramesh Gatne', affiliation: 'IIT Bombay' },
    { name: 'Dussa Sai Varshini', affiliation: 'Anurag University' },
    { name: 'Harshini Duggempudi', affiliation: 'BVRIT HYDERABAD College of Engineering for Women' },
    { name: 'Ibrahim Faheem', affiliation: 'Deccan College of Engineering and Technology' },
    { name: 'Jabade Sai Praveen', affiliation: 'Srinidhi Institute of Information Technology' },
    { name: 'Kalaga Sadhana', affiliation: 'BVRIT HYDERABAD College of Engineering for Women' },
    { name: 'Kartik Soni', affiliation: 'IISc' },
    { name: 'Keerthipati Sashank Varma', affiliation: 'GITAM Hyderabad' },
    { name: 'Kollipara Krishna Sravanthi', affiliation: 'ACE Engineering College' },
    { name: 'Manisha R', affiliation: 'University of Hyderabad' },
    { name: 'Muna Saldana', affiliation: 'IIT Hyderabad' },
    { name: 'Nenavath Pavan', affiliation: 'Vasavi College of Engineering' },
    { name: 'Nikitha P', affiliation: 'BVRIT HYDERABAD College of Engineering for Women' },
    { name: 'P Meghana', affiliation: 'KL University Hyderabad' },
    { name: 'Pavan Thanay Muthyala', affiliation: 'IIIT Bangalore' },
    { name: 'Pushpendra Singh', affiliation: 'University of Hyderabad' },
    { name: 'Rajveer Vadnal', affiliation: 'Symbiosis Institute of Technology Hyderabad' },
    { name: 'Roshan V P', affiliation: 'NIT Goa' },
    { name: 'Sagi Vedesh', affiliation: 'C R Rao AIMSCS' },
    { name: 'Shivansh Sharma', affiliation: 'MGIT' },
    { name: 'Somavarapu Jahnavi', affiliation: 'VNR VJIET' },
    { name: 'Sree Nidhi Chintapalli', affiliation: 'BVRIT HYDERABAD College of Engineering for Women' },
    { name: 'T. Durga', affiliation: 'BVRIT HYDERABAD College of Engineering for Women' },
    { name: 'Dr. Tejaswi Potluri', affiliation: 'VNR VJIET' },
    { name: 'Tiruca Singh', affiliation: 'GITAM Hyderabad' },
    { name: 'Trupti Agrawal', affiliation: 'BVRIT HYDERABAD College of Engineering for Women' },
    { name: 'Vimal Chamyal', affiliation: 'IIT Roorkee' },
];

const ClosedBadge = ({ className = '' }: { className?: string }) => (
    <span
        className={`inline-flex items-center justify-center rounded-lg bg-gray-200 px-6 py-3 text-base font-semibold text-gray-700 ${className}`}
    >
        Registrations closed
    </span>
);

export default function WorkshopPage() {
    return (
        <div className="bg-white">
            {/* Hero */}
            <section className="relative overflow-hidden bg-[#fbf8f3] text-[#14532d]">
                {/* Decorative shapes echoing the poster */}
                <svg
                    className="pointer-events-none absolute top-0 right-0 hidden sm:block w-72 lg:w-[440px] h-auto"
                    viewBox="0 0 440 240"
                    aria-hidden="true"
                >
                    <path d="M440 0H120C170 40 240 70 300 120C350 162 400 200 440 230Z" fill="#166534" />
                    <path d="M440 230C400 200 350 162 300 120C240 70 170 40 120 0H70C130 50 210 90 270 145C330 200 390 240 440 262Z" fill="#84cc16" opacity="0.6" />
                    <path d="M0 18C60 40 110 30 160 70C200 102 220 150 222 200" fill="none" stroke="#f97316" strokeWidth="2" />
                    <circle cx="222" cy="200" r="6" fill="#f97316" />
                    <path d="M20 0C70 22 110 22 150 50" fill="none" stroke="#166534" strokeWidth="2" />
                    <circle cx="150" cy="50" r="6" fill="#166534" />
                </svg>
                <svg
                    className="pointer-events-none absolute bottom-0 right-0 hidden lg:block w-[380px] h-auto"
                    viewBox="0 0 380 170"
                    aria-hidden="true"
                >
                    <path d="M380 30C280 60 180 110 110 170H380Z" fill="#166534" />
                    <path d="M380 0C270 30 160 90 80 170H110C180 110 280 60 380 30Z" fill="#f97316" />
                </svg>
                <svg
                    className="pointer-events-none absolute right-10 top-1/2 hidden xl:block w-16 h-16"
                    viewBox="0 0 64 64"
                    aria-hidden="true"
                >
                    {[0, 1, 2].map((r) => [0, 1, 2].map((c) => (
                        <circle key={`${r}-${c}`} cx={10 + c * 22} cy={10 + r * 22} r="5" fill={r === 2 && c === 0 ? '#f97316' : '#65a30d'} />
                    )))}
                </svg>

                <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16 lg:pr-[26rem]">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                        src={logosSrc}
                        alt="S4S, SERC and IIIT Hyderabad logos"
                        width={760}
                        height={160}
                        className="h-12 sm:h-16 w-auto mix-blend-multiply"
                    />
                    <div className="mt-8 flex items-center gap-3 max-w-2xl">
                        <span className="h-2 w-2 rounded-full bg-[#14532d]" />
                        <span className="h-px flex-1 bg-[#14532d]" />
                        <span className="text-sm font-semibold uppercase tracking-wide">One-day hands-on workshop on</span>
                        <span className="h-px flex-1 bg-[#14532d]" />
                        <span className="h-2 w-2 rounded-full bg-[#14532d]" />
                    </div>
                    <h1 className="mt-4 text-4xl sm:text-6xl font-bold leading-tight tracking-tight">
                        Engineering <span className="text-lime-600">Sustainable</span>
                        <br />
                        <span className="text-orange-500">Agentic AI</span> Systems
                    </h1>
                    <p className="mt-6 text-lg sm:text-xl text-gray-800 max-w-2xl">
                        Can we engineer Agentic AI systems that are not just intelligent, but also sustainable?
                    </p>
                    <p className="mt-4 max-w-2xl text-gray-700">
                        <span className="font-semibold"><span className="text-lime-600">Sust</span><span className="text-orange-500">AInd</span></span>{' '}
                        (Sustainable AI for India) is organising this in-person workshop at the Software Engineering Research
                        Center (SERC), IIIT Hyderabad.
                    </p>
                    <div className="mt-8 flex flex-wrap items-center gap-4 lg:hidden">
                        <ClosedBadge />
                        <span className="text-sm text-gray-700">Registrations closed on 28 November. See the <a href="#participants" className="font-medium text-green-700 underline">selected participants</a>.</span>
                    </div>
                </div>
            </section>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="lg:grid lg:grid-cols-[1fr_22rem] lg:gap-12">
                    {/* Main column */}
                    <div className="py-12 space-y-14 min-w-0">
                        <section>
                            <h2 className="text-2xl font-bold text-gray-900">About the workshop</h2>
                            <div className="mt-4 space-y-4 text-gray-700 leading-relaxed">
                                <p>
                                    Agentic AI systems call large language models and tools in a loop until a task is done. A
                                    single request can turn into many model calls, so energy use and cost grow in ways that are hard
                                    to see from the outside. Each extra component and prompt also adds to what the team has to
                                    maintain later.
                                </p>
                                <p>
                                    Much of this footprint is decided early. The choice of model and the way an agent is broken into
                                    steps shape it at design time. Once the system runs, it can adapt to keep the footprint in check
                                    as load and conditions change. This workshop treats sustainability as an engineering concern at
                                    both stages.
                                </p>
                                <p>
                                    We start with the basics of AI agents and an introduction to SustAInd. The hands-on sessions then
                                    cover the topics below, and the day ends with a team hackathon where each group works on one
                                    problem statement.
                                </p>
                            </div>
                            <ul className="mt-4 grid gap-2 sm:grid-cols-2 text-gray-700">
                                {hands.map((h) => (
                                    <li key={h} className="flex items-center gap-2">
                                        <span className="h-1.5 w-1.5 rounded-full bg-orange-500" />
                                        {h}
                                    </li>
                                ))}
                            </ul>
                        </section>

                        <section>
                            <h2 className="text-2xl font-bold text-gray-900">What you will learn</h2>
                            <ul className="mt-5 grid gap-3 sm:grid-cols-2">
                                {learn.map((item) => (
                                    <li key={item} className="flex gap-3 rounded-lg border border-gray-200 p-4 text-gray-700">
                                        <svg className="mt-0.5 h-5 w-5 shrink-0 text-green-600" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                                            <path fillRule="evenodd" d="M16.7 5.3a1 1 0 010 1.4l-7.5 7.5a1 1 0 01-1.4 0L3.3 9.7a1 1 0 111.4-1.4l3.8 3.8 6.8-6.8a1 1 0 011.4 0z" clipRule="evenodd" />
                                        </svg>
                                        <span>{item}</span>
                                    </li>
                                ))}
                            </ul>
                        </section>

                        <section id="participants">
                            <h2 className="text-2xl font-bold text-gray-900">Selected participants</h2>
                            <p className="mt-2 text-gray-700">
                                These {participants.length} participants have been selected for the workshop.
                            </p>
                            <div className="mt-5 overflow-hidden rounded-lg border border-gray-200">
                                <table className="w-full text-left text-sm">
                                    <thead className="bg-gray-50 text-gray-900">
                                        <tr>
                                            <th scope="col" className="px-4 py-2 font-semibold w-10">#</th>
                                            <th scope="col" className="px-4 py-2 font-semibold">Name</th>
                                            <th scope="col" className="px-4 py-2 font-semibold">Affiliation</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-gray-100 text-gray-700">
                                        {participants.map((p, i) => (
                                            <tr key={p.name}>
                                                <td className="px-4 py-2 text-gray-400 tabular-nums">{i + 1}</td>
                                                <td className="px-4 py-2 font-medium text-gray-900">{p.name}</td>
                                                <td className="px-4 py-2">{p.affiliation}</td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </section>

                        <section id="schedule">
                            <h2 className="text-2xl font-bold text-gray-900">Schedule</h2>
                            <ol className="mt-6 border-l-2 border-green-200 space-y-6 ml-2">
                                {schedule.map((s) => (
                                    <li key={s.time} className="relative pl-6">
                                        <span className="absolute -left-[9px] top-1.5 h-4 w-4 rounded-full border-2 border-green-600 bg-white" />
                                        <p className="text-sm font-semibold text-orange-600">{s.time}</p>
                                        <p className="font-semibold text-gray-900">{s.title}</p>
                                        {s.note && <p className="text-sm text-gray-600 mt-0.5">{s.note}</p>}
                                        {s.parts && (
                                            <ul className="mt-3 space-y-2 rounded-lg bg-gray-50 p-4 text-sm">
                                                {s.parts.map((p) => (
                                                    <li key={p.time} className="sm:flex sm:gap-4">
                                                        <span className="block sm:w-28 shrink-0 font-medium text-gray-500">{p.time}</span>
                                                        <span className="text-gray-800">
                                                            {p.title}
                                                            {p.who && <span className="text-gray-500">, {p.who}</span>}
                                                        </span>
                                                    </li>
                                                ))}
                                            </ul>
                                        )}
                                    </li>
                                ))}
                            </ol>
                        </section>

                        <section>
                            <h2 className="text-2xl font-bold text-gray-900">Good to know</h2>
                            <dl className="mt-5 grid gap-4 sm:grid-cols-2">
                                {details.map((d) => (
                                    <div key={d.title} className="rounded-lg bg-gray-50 p-4">
                                        <dt className="font-semibold text-gray-900">{d.title}</dt>
                                        <dd className="mt-1 text-sm text-gray-700">{d.body}</dd>
                                    </div>
                                ))}
                            </dl>
                        </section>

                        <section id="poster">
                            <h2 className="text-2xl font-bold text-gray-900">Poster</h2>
                            <a href={posterSrc} target="_blank" rel="noopener noreferrer" className="mt-5 block max-w-md">
                                {/* eslint-disable-next-line @next/next/no-img-element */}
                                <img
                                    src={posterSrc}
                                    alt="Workshop poster. Engineering Sustainable Agentic AI Systems, 4 December 2026, 9:00 AM to 4:30 PM, IIIT Hyderabad. 30 seats. Contact serc.admin@iiit.ac.in."
                                    width={1080}
                                    height={1350}
                                    className="w-full h-auto rounded-lg border border-gray-200 shadow-sm"
                                />
                            </a>
                            <p className="mt-2 text-sm text-gray-600">Click the poster to open it at full size.</p>
                        </section>

                        <section className="rounded-xl bg-green-50 p-6 sm:p-8 text-center">
                            <h2 className="text-2xl font-bold text-gray-900">Registrations are closed</h2>
                            <p className="mt-2 text-gray-700">
                                Registrations closed on Saturday, 28 November 2026. The <a href="#participants" className="font-medium text-green-700 underline">selected participants</a> are listed above.
                            </p>
                            <p className="mt-5 text-sm text-gray-700">
                                Questions? Write to{' '}
                                <a href={`mailto:${contactEmail}`} className="font-medium text-green-700 underline">{contactEmail}</a>.
                            </p>
                        </section>

                        <section className="border-t border-gray-200 pt-8 text-sm text-gray-600">
                            <p className="font-semibold text-gray-900">Organised by</p>
                            <p className="mt-2">Software Engineering Research Center (SERC)</p>
                            <p>International Institute of Information Technology Hyderabad (IIITH)</p>
                            <p className="mt-4">
                                This project is under the support of the Anusandhan National Research Foundation (ANRF).
                            </p>
                            <p className="mt-4">
                                Learn more about <Link href="/about" className="text-green-700 underline">SustAInd</Link>.
                            </p>
                        </section>
                    </div>

                    {/* Sticky summary card */}
                    <aside className="hidden lg:block">
                        <div className="sticky top-24 -mt-44 rounded-xl border border-gray-200 bg-white p-6 shadow-lg">
                            <p className="text-2xl font-bold text-green-700">Free</p>
                            <p className="text-sm text-gray-600"><a href="#participants" className="text-green-700 underline">{participants.length} participants selected</a></p>
                            <ClosedBadge className="mt-4 w-full" />
                            <dl className="mt-6 space-y-4 text-sm">
                                {facts.map((f) => (
                                    <div key={f.label}>
                                        <dt className="font-semibold text-gray-900">{f.label}</dt>
                                        <dd className="text-gray-700">{f.value}</dd>
                                    </div>
                                ))}
                            </dl>
                            <ul className="mt-6 space-y-2 border-t border-gray-100 pt-4 text-sm text-gray-700">
                                <li>Certificate of participation</li>
                                <li>Bring your own laptop</li>
                                <li>In person only</li>
                            </ul>
                            <p className="mt-4 border-t border-gray-100 pt-4 text-sm text-gray-700">
                                Contact{' '}
                                <a href={`mailto:${contactEmail}`} className="font-medium text-green-700 underline break-all">{contactEmail}</a>
                            </p>
                        </div>
                    </aside>
                </div>

                {/* Facts for small screens */}
                <section className="lg:hidden -mt-4 mb-10 rounded-xl border border-gray-200 p-5">
                    <dl className="grid gap-4 sm:grid-cols-2 text-sm">
                        {[...facts, { label: 'Contact', value: contactEmail }].map((f) => (
                            <div key={f.label}>
                                <dt className="font-semibold text-gray-900">{f.label}</dt>
                                <dd className="text-gray-700">{f.value}</dd>
                            </div>
                        ))}
                    </dl>
                </section>
            </div>
        </div>
    );
}
