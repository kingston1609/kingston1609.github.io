/* ------------------------------------------------------------------
   EDIT YOUR DETAILS HERE. Anything left as "" is simply not shown.
------------------------------------------------------------------- */
const ME = {
  name: "Kingston Nuing Scott",
  photo: "img/me.jpg",
  phone: "012-475 1609",
  phoneLink: "+60124751609",
  email: "kingston1609scott@gmail.com",
  location: "",              // town and state
  linkedin: "",              // full link, https://...
  github: "https://github.com/kingston1609",                // full link, https://...
  languages: "",
  available: "",             // e.g. "Internship from July 2028"
  programme: "Bachelor of Computer Science (Computer Networking) with Honours",
  university: "Universiti Teknikal Malaysia Melaka (UTeM)",
};

/* Academic history, newest first. "years" may stay empty. */
const SCHOOLS = [
  { stage: "Degree", years: "", now: "Current study", place: ME.university, course: `${ME.programme} (BITC)`, big: "", bigLabel: "",
    subjects: [["Workshop I", "SAFEMS, a C++ and MySQL system", "workshop"], ["Object Oriented Programming (OOP)", "Member discounts in Java", "oop"], ["Graphic Visualization and Computational Modelling (GVCM)", "Honest and misleading charts", "gvcm"], ["Local Area Network", "Inter-VLAN routing", "vlan"], ["Human Computer Interaction", "StepPulse app design", "steppulse"]] },
  { stage: "Foundation", years: "Batch 2024/2025", now: "Completed", place: "Kolej Matrikulasi Negeri Sembilan (KMNS)", course: "Matriculation programme", big: "3.75", bigLabel: "PNGK (CGPA)",
    subjects: [["Chemistry", "Mole calculator in Java", "mole"], ["Physics", "Projectile motion demo", "lab"], ["Mathematics", "Quadratic grapher demo", "lab"], ["English", "Writing checker demo", "lab"]] },
];

const JOB = {
  company: "ALL IT", place: "Digital Mall, Petaling Jaya", years: "About May to August 2025",
  learned: [
    ["Talking with customers", "I learned how to communicate with customers in the shop."],
    ["Selling", "I worked on my sales skills while serving customers."],
    ["Networking", "I picked up networking knowledge at work, which links to what I study now."],
  ],
};

const SKILLS = [
  ["Programming", "Confident with complex coding tasks, from a C++ event system to a Python game I made alone"],
  ["Databases", "Eight linked MySQL tables behind SAFEMS, my Workshop I project"],
  ["Networking", "Inter-VLAN routing, learned in my Local Area Network subject"],
  ["Reading charts", "Spotting graphs that mislead, learned in my GVCM labs"],
  ["GitHub", "I use it to keep my code and show proof of my work"],
  ["Customer service and sales", "From working at ALL IT in Digital Mall, Petaling Jaya"],
  ["Interface design", "I designed StepPulse, a seven-screen health app, in Figma"],
  ["Presentation design", "Pitch deck for Cook.GPT at UMHackathon 2026, made in Canva"],
  ["Report writing", "Documented the rules, design and code of SAFEMS in a full project report"],
];
