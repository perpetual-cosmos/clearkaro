export interface City {
  slug: string;
  name: string;
  state: string;
  boards: string[];
  metaTitle: string;
  metaDescription: string;
  h1: string;
  intro: string;
  localOverview: string;
  boardInsights: string;
  schoolContext: string;
  nearbyAreas: string[];
  coordinates: { lat: number; lng: number };
  faqs?: {
    question: string;
    answer: string;
  }[];
}

export const cities: City[] = [
  {
    slug: "kanpur",
    name: "Kanpur",
    state: "Uttar Pradesh",
    boards: ["CBSE", "UP Board", "ICSE"],
    metaTitle: "Online 1-on-1 Tuition in Kanpur | CBSE, UP Board & Coding | ClearKaro",
    metaDescription: "Top-rated 1-on-1 online tutor in Kanpur for Class 5-10 & coding. Expert UP Board & CBSE Maths, Physics, Science tutors. Free demo class available.",
    h1: "Personalized 1-on-1 Online Tuition in Kanpur",
    intro: "Empowering Kanpur's students with targeted 1-on-1 online learning. From UP Board numerical physics to CBSE board exam prep, our verified tutors provide individualized attention from the comfort of your home.",
    localOverview: "Kanpur has long been an industrial and educational landmark in Uttar Pradesh, known for intense academic rivalry in school board examinations and engineering entrance preparation across hubs like Kakadeo and Swaroop Nagar. However, traditional crowded coaching institutes in Kanpur often leave students reluctant to voice their doubts in front of 80+ peers.",
    boardInsights: "Students in Kanpur preparing under the UP Board (Madhyamik Shiksha Parishad) face a distinct, rigorous theoretical syllabus in Physics and Mathematics that demands step-by-step presentation. Meanwhile, CBSE and ICSE students in Kanpur require conceptual clarity for competitive application-based questions. ClearKaro bridges both frameworks seamlessly.",
    schoolContext: "Students from leading schools across Kanpur—including Seth Anandram Jaipuria, DPS Kalyanpur, Swaraj India, and Pt. Deen Dayal Upadhyaya Sanatan Dharma Vidyalaya—regularly rely on our 1-on-1 sessions to bridge school classroom gaps and achieve top percentages.",
    nearbyAreas: ["Govind Nagar", "Kidwai Nagar", "Kakadeo", "Civil Lines", "Swaroop Nagar", "Kalyanpur"],
    coordinates: { lat: 26.4499, lng: 80.3319 },
    faqs: [
      {
        question: "Do you provide specialized UP Board tutors in Kanpur?",
        answer: "Yes! We match Kanpur students with experienced tutors fluent in both Hindi and English explanation formats for UP Board Science, Maths, and Physics."
      },
      {
        question: "How does 1-on-1 online tuition compare to Kakadeo coaching hubs?",
        answer: "Unlike 60-student batch coaching in Kakadeo, ClearKaro offers 100% focused attention where every session is customized to your child's specific speed and weaknesses."
      }
    ]
  },
  {
    slug: "lucknow",
    name: "Lucknow",
    state: "Uttar Pradesh",
    boards: ["CBSE", "ICSE", "UP Board"],
    metaTitle: "Best 1-on-1 Online Tutor in Lucknow | Maths, Science & Python | ClearKaro",
    metaDescription: "Get premium 1-on-1 online tuition in Lucknow. Verified tutors for CBSE & ICSE Class 5-10, JEE foundations, and Python coding. Free trial demo.",
    h1: "Premier 1-on-1 Online Tuition in Lucknow",
    intro: "Lucknow's brightest students deserve dedicated personal mentorship. Connect with top subject specialists for 1-on-1 online academic coaching and coding classes tailored to Gomti Nagar, Aliganj, and Hazratganj families.",
    localOverview: "As the administrative and cultural hub of Uttar Pradesh, Lucknow boasts some of Northern India's most prestigious educational institutions. However, navigating daily traffic across Hazratganj, Aliganj, and Indira Nagar to commute to evening tuition centers drains valuable study energy from young learners.",
    boardInsights: "ICSE and ISC boards hold significant presence in Lucknow, demanding deep English comprehension and detailed lab-based Science answers. ClearKaro's specialized tutors assist Lucknow students with precise answer-writing formats required by council examiners.",
    schoolContext: "Our mentors regularly guide students from premier Lucknow schools like La Martiniere College, City Montessori School (CMS), DPS Shaheed Path, and St. Francis College to maintain top rank positions throughout the academic term.",
    nearbyAreas: ["Gomti Nagar", "Aliganj", "Hazratganj", "Indira Nagar", "Jankipuram", "Mahanagar"],
    coordinates: { lat: 26.8467, lng: 80.9462 },
    faqs: [
      {
        question: "Are your tutors experienced with Lucknow ICSE board pattern?",
        answer: "Absolutely. We match ICSE students in Lucknow with tutors who specialize in the CISCE syllabus and past 10-year board paper patterns."
      }
    ]
  },
  {
    slug: "delhi",
    name: "Delhi",
    state: "Delhi NCR",
    boards: ["CBSE", "ICSE", "IB"],
    metaTitle: "1-on-1 Online Tuition in Delhi | CBSE Maths, Physics & Coding | ClearKaro",
    metaDescription: "Top 1-on-1 online tutors in Delhi NCR. Specialized CBSE Class 9-10 coaching, Physics numerical mastery & Python coding. Book a free demo now.",
    h1: "Exclusive 1-on-1 Online Tuition in Delhi",
    intro: "Lead Delhi's competitive academic landscape with tailored 1-on-1 online tutoring. Custom learning roadmaps designed for CBSE board excellence and computer programming mastery.",
    localOverview: "Delhi's school education standard is among the highest in the country, with students striving for 95%+ cutoff scores in board examinations. High competition across Dwarka, Rohini, South Delhi, and Preet Vihar leaves zero room for unaddressed concept gaps.",
    boardInsights: "CBSE board examinations in Delhi test critical thinking, competency-based questions, and case-study scenarios. ClearKaro's live 1-on-1 format gives Delhi students continuous practice with real-time feedback from expert educators.",
    schoolContext: "We support students from DPS R.K. Puram, Modern School Barakhamba Road, Sanskriti School, Sardar Patel Vidyalaya, and St. Columba's in securing top scores while building modern tech skills like Python and Web Development.",
    nearbyAreas: ["Rohini", "Dwarka", "South Delhi", "Janakpuri", "Pitampura", "Vasant Kunj", "Preet Vihar"],
    coordinates: { lat: 28.6139, lng: 77.2090 },
    faqs: [
      {
        question: "Why choose online 1-on-1 tuition over physical home tutors in Delhi?",
        answer: "Online 1-on-1 tuition eliminates tutor travel delays in Delhi traffic, provides digital whiteboards and recorded revision notes, and connects you with verified national subject experts."
      }
    ]
  },
  {
    slug: "noida",
    name: "Noida",
    state: "Uttar Pradesh",
    boards: ["CBSE", "ICSE", "IB"],
    metaTitle: "1-on-1 Coding & Online Tuition in Noida | Python, Maths | ClearKaro",
    metaDescription: "Best 1-on-1 coding classes & school tuition in Noida. Learn Python, Java, MERN stack, CBSE Maths & Physics with expert live mentors. Free demo.",
    h1: "Online 1-on-1 Tuition & Coding Classes in Noida",
    intro: "In Northern India's tech and IT capital, prepare your child for future academic and software careers with elite 1-on-1 online tutoring across Noida Sectors and Greater Noida.",
    localOverview: "Noida has rapidly emerged as a primary technology and corporate nerve center. Parents residing in Noida demand an education that combines core academic excellence in STEM with modern technology skillsets like Python, Javascript, and algorithmic thinking.",
    boardInsights: "With numerous tech professionals residing in Noida, students often aspire to top tech universities. ClearKaro integrates core school syllabus tuition with practical coding projects so students grasp real-world applications of Mathematics and Logic early on.",
    schoolContext: "Students attending Step by Step School, Delhi Public School Noida, Lotus Valley International, and Pathways World School benefit from our personalized learning schedules that align with their school assessment calendar.",
    nearbyAreas: ["Sector 15", "Sector 62", "Greater Noida", "Sector 18", "Sector 128", "Noida Extension"],
    coordinates: { lat: 28.5355, lng: 77.3910 },
    faqs: [
      {
        question: "Do you offer combined school tuition and coding packages in Noida?",
        answer: "Yes, students can balance academic subjects like Maths or Physics alongside practical coding modules in Python or Java with flexible scheduling."
      }
    ]
  },
  {
    slug: "gurgaon",
    name: "Gurgaon",
    state: "Haryana",
    boards: ["CBSE", "IB", "IGCSE", "ICSE"],
    metaTitle: "1-on-1 Online Tuition in Gurgaon | IB, CBSE & Coding Mentorship | ClearKaro",
    metaDescription: "Premier 1-on-1 online tutoring in Gurgaon (Gurugram). Personal mentors for CBSE, IB, IGCSE Maths, Physics & Python coding. Book free demo.",
    h1: "Premium 1-on-1 Online Tuition in Gurgaon",
    intro: "World-class 1-on-1 academic coaching and computer science mentorship tailored for Gurgaon's ambitious students across Golf Course Road, DLF Phase 1-5, and Sohna Road.",
    localOverview: "Gurgaon (Gurugram) hosts a vibrant international ecosystem where students aim for premier domestic universities as well as top global institutions. Parents seek rigorous analytical grounding and customized pacing that traditional group tuition fails to supply.",
    boardInsights: "Gurgaon features a heavy concentration of IB World Schools and IGCSE curriculums alongside traditional CBSE schools. ClearKaro tutors adapt to inquiry-based learning styles, assisting with internal assessments, logic building, and problem solving.",
    schoolContext: "We mentor learners from The Heritage School, Shri Ram School, Pathways School Gurgaon, and DPS Gurgaon, ensuring each student achieves high academic confidence.",
    nearbyAreas: ["DLF Phase 1-5", "Golf Course Road", "Sohna Road", "Sushant Lok", "Nirvana Country"],
    coordinates: { lat: 28.4595, lng: 77.0266 },
    faqs: [
      {
        question: "Can your tutors teach IB and IGCSE syllabus in Gurgaon?",
        answer: "Yes, we have specialized mentors experienced in IB Math AA/AI and IGCSE Physics and Computer Science criteria."
      }
    ]
  },
  {
    slug: "bengaluru",
    name: "Bengaluru",
    state: "Karnataka",
    boards: ["CBSE", "ICSE", "State Board"],
    metaTitle: "1-on-1 Online Coding & Tuition in Bengaluru | Python, MERN | ClearKaro",
    metaDescription: "India's Silicon Valley 1-on-1 online tutoring in Bengaluru. Python, Java, MERN stack coding, CBSE & ICSE Maths, Physics. Free trial demo.",
    h1: "1-on-1 Online Tuition & Coding Mentorship in Bengaluru",
    intro: "Fueling Silicon Valley of India with top-tier 1-on-1 online tutoring. Master academic subjects and full-stack software development from Sarjapur, Whitefield, and Indiranagar.",
    localOverview: "Bengaluru lives and breathes technology and engineering. Students here grow up in an environment where coding literacy and scientific reasoning are paramount, creating demand for deep, personalized computer science and STEM coaching.",
    boardInsights: "Whether following ICSE, CBSE, or Karnataka SSLC, Bengaluru students benefit immensely from live code pair-programming and visual physics problem-solving sessions that go beyond rote learning.",
    schoolContext: "Our platform supports students from National Public School (NPS), Bishop Cotton's, Greenwood High, and Inverness International, helping them excel in both internal tests and competitive coding competitions.",
    nearbyAreas: ["Whitefield", "Koramangala", "Indiranagar", "HSR Layout", "Sarjapur Road", "Jayanagar"],
    coordinates: { lat: 12.9716, lng: 77.5946 },
    faqs: [
      {
        question: "Are live coding sessions interactive for school students in Bengaluru?",
        answer: "Yes, sessions feature live screen sharing, collaborative coding whiteboards, and step-by-step logic debugging with expert software mentors."
      }
    ]
  },
  {
    slug: "hyderabad",
    name: "Hyderabad",
    state: "Telangana",
    boards: ["CBSE", "ICSE", "Telangana State Board"],
    metaTitle: "1-on-1 Online Tuition in Hyderabad | Maths, Science & Coding | ClearKaro",
    metaDescription: "Top 1-on-1 online tutors in Hyderabad. Specialized CBSE & State Board coaching for Maths, Physics, Chemistry & coding. Book your free demo class.",
    h1: "Personalized 1-on-1 Online Tuition in Hyderabad",
    intro: "Empowering Hyderabad's students with targeted 1-on-1 online mentoring. Achieve peak performance in school board exams and coding fundamentals across HITEC City, Jubilee Hills, and Gachibowli.",
    localOverview: "Hyderabad's education ecosystem is famous for intense academic rigor in Science and Mathematics. Parents in areas like Madhapur and Kukatpally want their children to build strong fundamentals without getting overwhelmed by high-pressure mega-coaching centers.",
    boardInsights: "ClearKaro offers custom-paced 1-on-1 sessions where students can dissect complex Physics concepts, organic chemistry reaction mechanisms, and algebra at their own speed until 100% clarity is reached.",
    schoolContext: "Students from Hyderabad Public School (HPS), Chirec International, DPS Hyderabad, and Jubilee Hills Public School use ClearKaro to boost their grades and conceptual confidence.",
    nearbyAreas: ["HITEC City", "Gachibowli", "Jubilee Hills", "Banjara Hills", "Kukatpally", "Madhapur"],
    coordinates: { lat: 17.3850, lng: 78.4867 },
    faqs: [
      {
        question: "Do you offer doubt-clearing sessions for Hyderabad students?",
        answer: "Yes! Every 1-on-1 plan includes dedicated live doubt solving and 24/7 WhatsApp doubt assistance between classes."
      }
    ]
  },
  {
    slug: "pune",
    name: "Pune",
    state: "Maharashtra",
    boards: ["CBSE", "ICSE", "Maharashtra State Board"],
    metaTitle: "1-on-1 Online Tuition in Pune | CBSE, SSC Board & Coding | ClearKaro",
    metaDescription: "Best 1-on-1 online tutoring in Pune. Verified tutors for CBSE & SSC Board Maths, Physics, Chemistry & Python programming. Free demo available.",
    h1: "Leading 1-on-1 Online Tuition in Pune",
    intro: "Known as the Oxford of the East, Pune demands high educational standards. Give your child 1-on-1 personal mentorship in school subjects and computer science from Kothrud, Baner, and Viman Nagar.",
    localOverview: "Pune has a rich legacy of academic culture and research institutions. Students across Aundh, Hadapsar, and Pimple Saudagar prioritize conceptual depth over surface memorization.",
    boardInsights: "Both Maharashtra SSC/HSC board and CBSE curriculum require clear mathematical step execution and conceptual understanding in Science. ClearKaro tutors tailor every note and practice worksheet to the student's board format.",
    schoolContext: "We guide students from Loyola High School, St. Vincent's, DPS Pune, and Bishop's School to conquer difficult subjects with stress-free home-based live learning.",
    nearbyAreas: ["Kothrud", "Baner", "Viman Nagar", "Aundh", "Wakad", "Pimple Saudagar"],
    coordinates: { lat: 18.5204, lng: 73.8567 },
    faqs: [
      {
        question: "Are class timings flexible for Pune students?",
        answer: "Yes, parents can choose evening or weekend time slots that fit around school hours and extracurricular activities."
      }
    ]
  },
  {
    slug: "mumbai",
    name: "Mumbai",
    state: "Maharashtra",
    boards: ["CBSE", "ICSE", "Maharashtra State Board", "IB"],
    metaTitle: "1-on-1 Online Tuition in Mumbai | ICSE, CBSE & Coding | ClearKaro",
    metaDescription: "Premium 1-on-1 online tuition in Mumbai. Expert tutors for ICSE, CBSE & SSC Maths, Physics & Python coding. Free trial demo class.",
    h1: "Exclusive 1-on-1 Online Tuition in Mumbai",
    intro: "Save travel time in Mumbai's fast-paced environment. Direct 1-on-1 online tutoring for school students in Andheri, Bandra, Powai, and South Mumbai.",
    localOverview: "In Mumbai, commuting to private tuitions after school hours can consume 2-3 hours daily in heavy local traffic. ClearKaro delivers elite 1-on-1 live instruction directly to your living room screen.",
    boardInsights: "Mumbai features a diverse mix of ICSE, IB, CBSE, and State Board schools. ClearKaro matches students with tutors familiar with specific school test series and board marking schemes.",
    schoolContext: "Students from Dhirubhai Ambani International School, Cathedral & John Connon, Bombay Scottish, and Podar International rely on our platform for continuous academic progress.",
    nearbyAreas: ["Andheri", "Bandra", "Powai", "Juhu", "South Mumbai", "Thane", "Navi Mumbai"],
    coordinates: { lat: 19.0760, lng: 72.8777 },
    faqs: [
      {
        question: "Why is online tuition better for Mumbai school students?",
        answer: "Online tuition saves hours lost in Mumbai local train and traffic commutes, giving your child extra time for rest, revision, and self-study."
      }
    ]
  },
  {
    slug: "jaipur",
    name: "Jaipur",
    state: "Rajasthan",
    boards: ["CBSE", "RBSE", "ICSE"],
    metaTitle: "1-on-1 Online Tuition in Jaipur | CBSE & RBSE Board Prep | ClearKaro",
    metaDescription: "Top 1-on-1 online tutors in Jaipur. High-impact academic coaching for CBSE & Rajasthan Board Maths, Physics & Coding. Free demo class.",
    h1: "Personalized 1-on-1 Online Tuition in Jaipur",
    intro: "Bringing world-class 1-on-1 online education to Pink City. Tailored academic guidance for CBSE and Rajasthan Board (RBSE) students across Vaishali Nagar, Malviya Nagar, and Raja Park.",
    localOverview: "Jaipur is a major educational hub in Rajasthan, with students aiming for strong board scores as a launchpad for top higher education careers. Local group coaching can be overwhelming, leaving personal doubts unaddressed.",
    boardInsights: "Rajasthan Board (RBSE) and CBSE curricula require steady numerical problem practice and clear formula applications in Physics and Mathematics. ClearKaro provides structured practice modules for guaranteed concept retention.",
    schoolContext: "We support learners from Maharani Gayatri Devi (MGD), Jayshree Periwal High School, Neerja Modi School, and Xavier's Jaipur.",
    nearbyAreas: ["Vaishali Nagar", "Malviya Nagar", "Raja Park", "Mansarovar", "C-Scheme"],
    coordinates: { lat: 26.9124, lng: 75.7873 },
    faqs: [
      {
        question: "Do you teach Rajasthan Board syllabus in Jaipur?",
        answer: "Yes, our expert tutors cover RBSE syllabus and exam patterns along with CBSE and ICSE formats."
      }
    ]
  },
  {
    slug: "patna",
    name: "Patna",
    state: "Bihar",
    boards: ["CBSE", "BSEB", "ICSE"],
    metaTitle: "1-on-1 Online Tuition in Patna | CBSE & Bihar Board Maths, Science | ClearKaro",
    metaDescription: "Best 1-on-1 online tuition in Patna. Dedicated teachers for CBSE & BSEB Class 5-10 Maths, Physics, Chemistry & Coding. Book free demo.",
    h1: "Dedicated 1-on-1 Online Tuition in Patna",
    intro: "Nurturing Patna's sharp academic talent with personalized 1-on-1 online tuition. Master CBSE and Bihar Board (BSEB) subjects with expert live tutors in Boring Road, Kankarbagh, and Rajendra Nagar.",
    localOverview: "Patna is legendary for producing some of India's most dedicated students in Science and Mathematics. However, quality 1-on-1 attention is often missing in overcrowded local coaching centres across Boring Road.",
    boardInsights: "ClearKaro offers Patna students structured, stress-free 1-on-1 mentoring where every step in algebra, geometry proofs, and physics numericals is explained until complete mastery is achieved.",
    schoolContext: "Students from DPS Patna, St. Michael's High School, Loyola High School, and Notre Dame Academy trust ClearKaro to stay ahead in school exams.",
    nearbyAreas: ["Boring Road", "Kankarbagh", "Rajendra Nagar", "Patliputra Colony", "Bailey Road"],
    coordinates: { lat: 25.5941, lng: 85.1376 },
    faqs: [
      {
        question: "Can Bihar Board students get instruction in Hindi medium or bilingual format?",
        answer: "Yes, our tutors offer bilingual (Hindi + English) explanations so students fully understand complex core concepts."
      }
    ]
  },
  {
    slug: "varanasi",
    name: "Varanasi",
    state: "Uttar Pradesh",
    boards: ["CBSE", "UP Board", "ICSE"],
    metaTitle: "1-on-1 Online Tuition in Varanasi | UP Board & CBSE Tutors | ClearKaro",
    metaDescription: "Top 1-on-1 online tuition in Varanasi. Expert tutors for UP Board & CBSE Class 5-10 Maths, Science, Physics & Coding. Free demo class.",
    h1: "Personalized 1-on-1 Online Tuition in Varanasi",
    intro: "Connecting the cultural capital of UP with modern 1-on-1 digital learning. Master UP Board and CBSE syllabus from Sigra, Lanka, Bhelupur, and Mahmoorganj.",
    localOverview: "Varanasi has a long-standing tradition of academic reverence. Students here seek deep conceptual understanding in Mathematics, Science, and Coding to build successful modern careers.",
    boardInsights: "Navigating UP Board exam expectations alongside CBSE demands clear clarity in core principles. ClearKaro tutors help Varanasi students build speed, accuracy, and confidence.",
    schoolContext: "We mentor students from Sunbeam School, CHS Varanasi, St. John's School, and DPS Varanasi.",
    nearbyAreas: ["Lanka", "Sigra", "Bhelupur", "Mahmoorganj", "Cantt"],
    coordinates: { lat: 25.3176, lng: 82.9739 },
    faqs: [
      {
        question: "How do live online classes work for Varanasi students with standard internet connection?",
        answer: "Our video classroom system is light and optimized to run smoothly even on standard 4G mobile hotspot connections."
      }
    ]
  },
  {
    slug: "prayagraj",
    name: "Prayagraj",
    state: "Uttar Pradesh",
    boards: ["CBSE", "UP Board", "ICSE"],
    metaTitle: "1-on-1 Online Tuition in Prayagraj (Allahabad) | UP Board & CBSE | ClearKaro",
    metaDescription: "Best 1-on-1 online tuition in Prayagraj (Allahabad). Specialized UP Board & CBSE coaching for Class 5-10 Maths, Physics & Coding. Free demo.",
    h1: "1-on-1 Online Tuition in Prayagraj (Allahabad)",
    intro: "Empowering Prayagraj's learners with top-quality 1-on-1 online tuition. Verified tutors for UP Board, CBSE, and ICSE across Civil Lines, Katra, and Tagore Town.",
    localOverview: "Prayagraj (Allahabad) is historically renowned as an educational beacon in India. Students here are driven to achieve high academic ranks in board examinations.",
    boardInsights: "ClearKaro provides Prayagraj students with direct 1-on-1 guidance to master challenging topics in Science, Mathematics, and Computer Science without reliance on overcrowded tuition batches.",
    schoolContext: "Students from St. Joseph's College, Boys' High School (BHS), DPS Prayagraj, and IPEM rely on ClearKaro for personalized academic success.",
    nearbyAreas: ["Civil Lines", "Katra", "Tagore Town", "George Town", "Jhusi"],
    coordinates: { lat: 25.4358, lng: 81.8463 },
    faqs: [
      {
        question: "Are demo classes free for Prayagraj parents?",
        answer: "Yes, you can schedule a 100% free trial demo class to experience our 1-on-1 online teaching format."
      }
    ]
  },
  {
    slug: "ahmedabad",
    name: "Ahmedabad",
    state: "Gujarat",
    boards: ["CBSE", "GSEB", "ICSE"],
    metaTitle: "1-on-1 Online Tuition in Ahmedabad | CBSE, GSEB & Coding | ClearKaro",
    metaDescription: "Top 1-on-1 online tutors in Ahmedabad. High-impact academic coaching for CBSE & Gujarat Board (GSEB) Maths, Physics & Python coding. Book free demo.",
    h1: "Personalized 1-on-1 Online Tuition in Ahmedabad",
    intro: "Bringing elite 1-on-1 online tutoring to Gujarat's major economic and educational hub. Customized learning for CBSE and GSEB students across Satellite, Bodakdev, and Prahlad Nagar.",
    localOverview: "Ahmedabad's educational culture combines strong analytical reasoning with practical problem-solving. Parents prioritize structured learning that prepares students for top engineering and computer science fields.",
    boardInsights: "Whether preparing for GSEB Gujarati/English medium or CBSE board examinations, ClearKaro's 1-on-1 sessions ensure students master every formula, proof, and code snippet.",
    schoolContext: "We support students from Eklavya School, Udgam School for Children, DPS Bopal, and St. Xavier's Loyola Hall.",
    nearbyAreas: ["Satellite", "Bodakdev", "Prahlad Nagar", "Vastrapur", "Navrangpura"],
    coordinates: { lat: 23.0225, lng: 72.5714 },
    faqs: [
      {
        question: "Do you teach GSEB syllabus in Ahmedabad?",
        answer: "Yes, our mentors align with GSEB guidelines as well as CBSE and ICSE board standards."
      }
    ]
  },
  {
    slug: "indore",
    name: "Indore",
    state: "Madhya Pradesh",
    boards: ["CBSE", "MP Board", "ICSE"],
    metaTitle: "1-on-1 Online Tuition in Indore | CBSE, MP Board & Coding | ClearKaro",
    metaDescription: "Best 1-on-1 online tuition in Indore. Top tutors for CBSE & MP Board Class 5-10 Maths, Physics, Chemistry & Python programming. Free demo.",
    h1: "Premier 1-on-1 Online Tuition in Indore",
    intro: "Empowering central India's cleanest and smartest educational hub with 1-on-1 online tutoring. Verified subject specialists for Vijay Nagar, Palasia, and Saket Nagar.",
    localOverview: "Indore is famous for its vibrant educational atmosphere and high student performance in national examinations. Overcrowded batch coaching in coaching hubs often overlooks individual student doubts.",
    boardInsights: "ClearKaro's 1-on-1 format gives Indore students a private interactive space where they can ask unlimited questions until their foundation in Maths, Physics, and Coding is bulletproof.",
    schoolContext: "Students from The Daly College, DPS Indore, Shishukunj International, and Emerald Heights rely on ClearKaro for academic excellence.",
    nearbyAreas: ["Vijay Nagar", "Palasia", "Saket Nagar", "Annapurna", "Bhawarkua"],
    coordinates: { lat: 22.7196, lng: 75.8577 },
    faqs: [
      {
        question: "Can I choose my tutor for my child in Indore?",
        answer: "Yes! After your free demo class, you can confirm your tutor or request alternative subject expert options."
      }
    ]
  }
];

export const getCityData = (slug: string) => cities.find((c) => c.slug === slug);
