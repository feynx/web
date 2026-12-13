// ============================================================
//  EDIT EVERYTHING HERE — this is the ONLY file you need to edit
//  Content below matches phoenix_cv.pdf (checked against the CV).
//  Lists are newest -> oldest (current first, top to bottom).
// ============================================================

export const profile = {
  name: "Htet Wai Aung",
  brand: "Feynx.",
  role: "Junior DevOps Engineer",
  greeting: "Hi, I'm Htet Wai Aung",
  tagline:
    "From keeping hotel networks online in Phuket to automating cloud infrastructure.",
  heroDescription:
    "I help teams build reliable, scalable, and automated systems by combining development and operations through modern DevOps practices.",
  about:
    "I am an IT professional with over 5 years of experience in system maintenance, network administration, and technical support. I am skilled in Windows, Linux, Cisco networking, Docker, Git/GitHub, and AWS Cloud. Currently, I am advancing my DevOps journey by strengthening cloud and automation skills, including hands-on experience with AWS, Docker, Git/GitHub, and Terraform.",
  heroImage: "/assets/profile1.jpg",
  aboutImage: "/assets/profile2.jpg",
  cv: "/assets/phoenix_cv.pdf",
  formspreeId: "mrelopqd", // https://formspree.io/f/mrelopqd
  // from CV — shown in the Contact section
  email: "htetwaiaung5797@gmail.com",
  phone: "+66 950378786",
  location: "Kata Beach, Phuket 83100, Thailand",
};

export const socials = [
  { label: "LinkedIn", href: "https://www.linkedin.com/in/htet-wai-aung-769bb6223" },
  { label: "GitHub", href: "https://github.com/feynx" },
  { label: "WhatsApp", href: "https://wa.me/+66950378786?text=Hello%2C%20I%20saw%20your%20portfolio%20and%20want%20to%20discuss%20a%20work-related%20matter%2E" },
];

// Shown as the numbered strip under the hero — edit freely
export const highlights = ["Linux servers", "Networking", "Docker", "AWS and Terraform"];

// Newest -> oldest. accent: ember | peach | rose | magenta
export const journey = [
  {
    accent: "ember",
    date: "Now",
    title: "Learning DevOps",
    description: "AWS, Docker, Git/GitHub and Terraform, hands-on.",
  },
  {
    accent: "peach",
    date: "Mar 2026 – Present",
    title: "IT Support, Club Med Phuket",
    description:
      "Lotus Technology Co., Ltd. (onsite) — APs, switches, PMS, IP phones, IPTV and end-user support.",
  },
  {
    accent: "rose",
    date: "Dec 2023 – Jan 2026",
    title: "IT Technician (Remote / Freelance), T4B Co., Ltd.",
    description:
      "Remote troubleshooting and end-user support for clients in Yangon; weekly support reports.",
  },
  {
    accent: "magenta",
    date: "May 2022 – Nov 2023",
    title: "IT Technician (Onsite), T4B Co., Ltd.",
    description:
      "Windows/Linux, Dell EMC servers, Cisco/Mikrotik, CCTV, fingerprint, UPS and PABX.",
  },
  {
    accent: "ember",
    date: "Feb 2021 – Apr 2022",
    title: "Fiber Optic Installer, Heng An Communication",
    description: "Fiber installation, splicing and maintenance; TP-Link/Xiaomi routers.",
  },
  {
    accent: "peach",
    date: "2013 – 2018",
    title: "BSc (Hons) Geology",
    description: "Dagon University, Yangon.",
  },
];

// Newest -> oldest. Dates from the old portfolio where the CV gives none.
export const education = [
  { date: "Dec 2025", title: "AWS Cloud – Basic Concepts", text: "KodeKloud" },
  { date: "May 2025", title: "Docker – Fundamentals", text: "KodeKloud" },
  { date: "Oct 2023", title: "CCNA 200-301", text: "Local Training Center – Myanmar" },
  { date: "Jul 2023", title: "Linux Server Administration", text: "Local Training Program – Myanmar" },
  { date: "Certification", title: "Networking Essentials", text: "Local Training Program – Myanmar" },
  { date: "Certification", title: "EnGenius Certified Network Specialist", text: "EnGenius" },
  { date: "Certification", title: "EnGenius Certified Wireless Professional", text: "EnGenius" },
  { date: "Certification", title: "EnGenius Certified Security Professional", text: "EnGenius" },
  { date: "2018", title: "BSc Hons Geology", text: "Dagon University, Yangon (2013 - 2018)" },
];

// Newest -> oldest, exactly as in the CV.
export const experience = [
  {
    date: "Mar 2026 - Present",
    title: "IT Support (Onsite at Club Med Phuket) — Lotus Technology Co., Ltd.",
    text: "Installed, configured, and troubleshot network devices including APs, switches, end-user software and the Property Management System (PMS). Provided end-user support for desktops, laptops, printers and other IT equipment. Deployed and configured IP phones for staff and GM rooms; resolved IPTV issues in GM rooms. Diagnosed cabling, connectivity and Wi-Fi performance issues. Monitored and maintained IT infrastructure with the global IT team, minimizing disruption and downtime.",
  },
  {
    date: "Dec 2023 - Jan 2026",
    title: "IT Technician (Remote / Freelance) — T4B Co., Ltd. | Yangon, Myanmar",
    text: "Provided remote troubleshooting and end-user technical support for software and hardware issues, and communicated with clients to identify problems and recommend IT solutions. Performed regular monitoring, maintenance and health checks of client systems. Prepared weekly reports on support activities, system status and resolved issues. Assisted users with system configuration, application issues and basic network troubleshooting.",
  },
  {
    date: "May 2022 - Nov 2023",
    title: "IT Technician (Onsite) — T4B Co., Ltd. | Yangon, Myanmar",
    text: "Troubleshot and installed client computer software and hardware. Installed Windows OS and standard software. Configured network devices (Cisco APs, Cisco switches, Mikrotik routers). Installed and maintained CCTV, fingerprint devices and UPS. Regularly checked and maintained the local network, access points, wireless routers, file/printer sharing, POS printers and tablets, and the PABX system. Set up Dell EMC servers and installed Linux OS. Reported daily progress to HR.",
  },
  {
    date: "Feb 2021 - April 2022",
    title: "Fiber Optic Installer — Heng An Communication | Myanmar–China Border",
    text: "Conducted day-to-day fiber optic cable installation, splicing and maintenance. Prepared optical path designs and implementation across multiple teams. Configured wireless Wi-Fi routers (TP-Link, Xiaomi).",
  },
];

// level = 0-100, shown as a bar (from your GitHub site)
export const skills = [
  { name: "Networking", level: 90, accent: "ember" },
  { name: "Linux Server Administration", level: 80, accent: "peach" },
  { name: "AWS Cloud", level: 90, accent: "rose" },
  { name: "Docker", level: 70, accent: "ember" },
  { name: "Terraform", level: 70, accent: "peach" },
  { name: "EnGenius Certified Professional", level: 80, accent: "magenta" },
  { name: "Windows", level: 85, accent: "rose" },
  { name: "Git and GitHub", level: 80, accent: "magenta" },
];
