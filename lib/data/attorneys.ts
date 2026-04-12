export type Attorney = {
  id: string;
  name: string;
  title: string;
  practiceAreas: string[];
  image: string;
  bio: string;
  education: string[];
  awards: string[];
  barAdmissions: string[];
  personalNote: string;
  email: string;
  linkedin: string;
};

export const attorneys: Attorney[] = [
  {
    id: "sarah-chen",
    name: "Sarah Chen",
    title: "Managing Partner",
    practiceAreas: ["Personal Injury", "Medical Malpractice"],
    image: "/sarah_chen_portrait_1775993154529.png",
    bio: "Sarah Chen is a founding partner with over 20 years of experience in personal injury litigation. She has recovered over $200 million for her clients and is recognized as a Super Lawyer in her field.",
    education: [
      "J.D., Harvard Law School, magna cum laude",
      "B.A., Yale University, Political Science",
    ],
    awards: ["Super Lawyers 2020-2024", "Best Lawyers in America", "Top 100 Trial Lawyers"],
    barAdmissions: ["New York", "New Jersey", "Connecticut"],
    personalNote: "When not in the courtroom, Sarah enjoys hiking with her family and volunteering at local legal aid clinics.",
    email: "schen@lexosplus.com",
    linkedin: "https://linkedin.com/in/sarahchen",
  },
  {
    id: "michael-rodriguez",
    name: "Michael Rodriguez",
    title: "Senior Partner",
    practiceAreas: ["Criminal Defense", "White Collar Crimes"],
    image: "/michael_rodriguez_portrait_1775993169333.png",
    bio: "A former federal prosecutor, Michael brings unique insight to criminal defense. His aggressive yet strategic approach has resulted in a 95% case dismissal or acquittal rate.",
    education: [
      "J.D., Georgetown University Law Center",
      "B.A., University of Miami, Criminology",
    ],
    awards: ["National Trial Lawyers Top 40 Under 40", "AV Preeminent Rating", "Criminal Defense Lawyer of the Year"],
    barAdmissions: ["New York", "Florida", "Federal Courts"],
    personalNote: "Michael coaches youth basketball and is passionate about criminal justice reform.",
    email: "mrodriguez@lexosplus.com",
    linkedin: "https://linkedin.com/in/michaelrodriguez",
  },
  {
    id: "jennifer-okonkwo",
    name: "Jennifer Okonkwo",
    title: "Partner",
    practiceAreas: ["Family Law", "Mediation"],
    image: "/jennifer_okonkwo_portrait_2_1775993244112.png",
    bio: "Jennifer is a certified family law specialist and mediator who believes in finding solutions that protect families while minimizing conflict. She has helped over 1,000 families navigate difficult transitions.",
    education: [
      "J.D., NYU School of Law",
      "B.A., Spelman College, Psychology",
      "Certified Family Law Mediator",
    ],
    awards: ["Family Law Attorney of the Year", "Rising Star 2018-2022", "Collaborative Law Excellence Award"],
    barAdmissions: ["New York", "California"],
    personalNote: "A mother of three, Jennifer understands firsthand the importance of family. She volunteers with organizations supporting domestic violence survivors.",
    email: "jokonkwo@lexosplus.com",
    linkedin: "https://linkedin.com/in/jenniferokonkwo",
  },
  {
    id: "david-kim",
    name: "David Kim",
    title: "Partner",
    practiceAreas: ["Business Law", "Mergers & Acquisitions"],
    image: "/david_kim_portrait_1775993309970.png",
    bio: "David advises corporations and startups on complex business transactions, from formation to exit. He has closed over $2 billion in M&A deals and represents clients across technology, healthcare, and finance sectors.",
    education: [
      "J.D./M.B.A., Stanford University",
      "B.S., MIT, Computer Science",
    ],
    awards: ["Deal Maker of the Year", "Best M&A Lawyers", "Tech Lawyer of the Year"],
    barAdmissions: ["New York", "California", "Delaware"],
    personalNote: "A former software engineer, David brings a unique technical perspective to his practice. He mentors young entrepreneurs and teaches a business law seminar at Columbia.",
    email: "dkim@lexosplus.com",
    linkedin: "https://linkedin.com/in/davidkim",
  },
  {
    id: "maria-santos",
    name: "Maria Santos",
    title: "Senior Associate",
    practiceAreas: ["Immigration", "Asylum"],
    image: "/maria_santos_portrait_1775993353345.png",
    bio: "Maria is a passionate advocate for immigrants and their families. Fluent in Spanish and Portuguese, she has helped hundreds of families achieve their American dream with a 98% visa approval rate.",
    education: [
      "J.D., Columbia Law School",
      "B.A., University of Texas at Austin, Latin American Studies",
    ],
    awards: ["Immigration Lawyer of the Year", "Pro Bono Champion", "AILA Recognition"],
    barAdmissions: ["New York", "Texas", "Immigration Courts"],
    personalNote: "The daughter of immigrants herself, Maria is deeply committed to immigration rights. She provides pro bono services to asylum seekers and volunteers with refugee organizations.",
    email: "msantos@lexosplus.com",
    linkedin: "https://linkedin.com/in/mariasantos",
  },
  {
    id: "robert-thompson",
    name: "Robert Thompson",
    title: "Of Counsel",
    practiceAreas: ["Estate Planning", "Trust Administration"],
    image: "/robert_thompson_portrait_1775993382653.png",
    bio: "With 35 years of experience, Robert is one of the region's most respected estate planning attorneys. He has protected over $2 billion in family assets and created comprehensive plans for multi-generational wealth transfer.",
    education: [
      "LL.M., Taxation, NYU School of Law",
      "J.D., University of Pennsylvania Law School",
      "B.A., Princeton University, Economics",
    ],
    awards: ["Estate Planning Hall of Fame", "AV Preeminent 25+ Years", "Trusts & Estates Star"],
    barAdmissions: ["New York", "New Jersey", "U.S. Tax Court"],
    personalNote: "Robert enjoys sailing, playing chess with his grandchildren, and teaching estate planning seminars at local community centers.",
    email: "rthompson@lexosplus.com",
    linkedin: "https://linkedin.com/in/robertthompson",
  },
];
