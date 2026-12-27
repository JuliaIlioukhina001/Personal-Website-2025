// Everything on the Projects page, one list per section. To change the
// page, change this file: each entry is
//   { title, when?, note?, href?, more?, photo?, logo? }
// (`note` is the line under the title; keep it short, and use \n in it
// to start a new line. An entry with an
// `href` gets the little "opens elsewhere" arrow. `more` is a second
// link, { label, href }, shown at the end of the note.)
// In a section marked `photos: true` every entry has a small picture
// beside it, a wide rectangle (5 across to 2 down): its `photo` (a file
// under public/), or an empty frame until it has one. `logo: true` shows
// the whole picture inside the frame rather than filling the frame.
// A section with no entries shows a quiet "nothing here yet" line.
const PROJECTS = [
  {
    id: 'community',
    label: 'Community',
    photos: true,
    entries: [
      {
        title: 'Hack the North Organizer',
        when: 'Feb 2026 – Oct 2026',
        note: 'Partnerships coordinator. Helped raise a record $x,xxx,xxx, MCed ceremonies, VC partnerships lead, and decor squad.',
        href: 'https://hackthenorth.com/',
        // `t=0s` makes the video play from its first second, even for
        // someone YouTube would otherwise drop back in where they left off
        more: { label: 'watch the video', href: 'https://www.youtube.com/watch?v=ej6h5W335kE&t=0s' },
        photo: '/images/projects/hack-the-north.png',
        logo: true,
      },
      {
        title: 'AWS Cloud Club',
        when: 'Jan 2025 – Dec 2025',
        note: 'President of the club. Hosted the largest student AWS conference at their office. Hosted workshops on SageMaker, S3, common APIs, etc.',
        photo: '/images/projects/aws-cloud-club.webp',
      },
      {
        title: 'WiCS',
        note: 'Mentor.',
        photo: '/images/projects/wics.webp',
      },
      {
        title: 'Mural',
        note: 'Spent over 40 hours painting a mural at my high school and organizing volunteers who wanted to help. The mural has a hidden message/puzzle.',
        photo: '/images/projects/mural.webp',
      },
    ],
  },
  {
    id: 'projects',
    label: 'Projects',
    entries: [
      {
        title: 'Kernel Autoresearch',
        href: 'https://github.com/iankorovinsky/autoresearch',
        note: 'Capstone (in progress). Setting up a loop and harness for creating, validating, and optimizing kernels.',
      },
      {
        title: 'Linguini',
        href: 'https://github.com/BalajiLeninrajan/linguini',
        note: 'Daily word puzzle game with leaderboards, built with friends.',
      },
      {
        title: 'MCP Marketplace Integration',
        href: 'https://github.com/JuliaIlioukhina001/Mijiji-2025',
        note: 'Built an autonomous marketplace agent using MCP and browser automation to generate listings, post items, and negotiate with buyers; won at HackMIT.',
      },
      { title: 'Compiler', note: 'Compiler for a custom language in Scala, outputting MIPS assembly.' },
      { title: 'RAIInet', note: 'C++ recreation of the two-player strategy game of hidden links on an 8×8 board, with text and graphical displays.' },
      {
        title: 'CFR Poker Optimization',
        note: 'Counterfactual Regret Minimization solver that converges on near-optimal strategies for simplified poker.',
      },
      { title: 'Octoproject', note: 'Bluetooth anti-theft system that alerts your phone when your things are touched.' },
      {
        title: 'Flock $tocks',
        href: 'https://github.com/JuliaIlioukhina001/FlockStock-Technova-2024',
        note: 'Stock recommendation app where 3D creatures debate whether you should invest; won at Technova.',
      },
      {
        title: 'SqWiTS Game',
        href: 'https://github.com/JuliaIlioukhina001/SqWiTs-Game-SheHacks-2025',
        note: 'Squid Game-inspired study app that uses computer vision to punish you for checking your phone; won at SheHacks.',
      },
      { title: 'Fraud Guardian', note: 'Detects job posting scams from descriptions or screenshots.' },
      { title: 'Terra Taskers', note: 'Gamified sustainability: complete weekly eco-tasks and earn crypto rewards; won at Web3Apps.' },
      { title: 'VR Tea with Iroh', note: 'Therapeutic VR tea with Uncle Iroh, where the scene and music adapt to your mood.' },
      { title: 'SocialEye', note: 'Raspberry Pi home security system that sends motion alerts and footage to Discord.' },
      {
        title: 'HydroPal',
        href: 'https://github.com/JuliaIlioukhina001/HydroPal-HawkHacks-2024',
        note: 'Computer vision water intake tracker that grows a virtual plant as you drink.',
      },
      { title: 'Upleafed', note: '3D-printed tree whose leaves turn from red to green as tasks on an app are completed.' },
      {
        title: 'Stock Price Prediction',
        note: 'Python LSTM model trained on historical stock prices, with its predictions tested statistically against the real ones.',
      },
      { title: 'CPAP Redesign', note: 'Studied why sleep apnea patients avoid the CPAP machine and redesigned its mask.' },
      { title: 'Lawnmower', note: 'Assembled a lawnmower from scratch.' },
      { title: 'NIM', note: 'The game of Nim in Java, against a computer that is guaranteed to win if you go first.' },
      { title: 'BudgetMaster', note: 'Platform to help university students manage their finances.' },
    ],
  },
  {
    id: 'miscellaneous',
    label: 'Miscellaneous',
    entries: [
      {
        title: 'Former Team Canada Athlete, Aesthetic Group Gymnastics',
        note: 'Did gymnastics for 15 years and competed at 2 world cups.',
      },
      { title: 'Quant Programs', note: 'Jane Street Insight (2025), SIG Discovery (2024), Jane Street WiSE (2023).' },
      { title: 'Conferences', note: 'Harvard WeCode, Grace Hopper, YC Startup School.' },
      {
        title: 'Hackathons',
        note: 'HackMIT (x2), Hack the North, SheHacks, Technova, Web3Apps, HawkHacks, Waterloo Design Challenge, SHAD, JamHacks, Build Hackathon (startup accelerator), Waterloo Engineering Competition, Scotiabank Hacks, CxC Datathon, Poke MCP Hackathon.',
      },
      {
        title: 'High School',
        note: "Robotics Team 5 years, Coding Instructor volunteer, Student Council Arts Convenor, Moderator and Exec team for MUN, Improv Team storyteller, set design for school plays.\nAwards: Top Student (4x), Lieutenant Governor General's Award for Volunteerism, Queen's Chancellor, Western National Scholarship, CCC + AMC 10 Distinction.",
      },
    ],
  },
];

export default PROJECTS;
