// Generate random user data
export const generateMockUserData = (user) => {
  const admissionCategories = ['KCET', 'COMEDK', 'Management'];
  
  return {
    name: user?.name || "Student Name",
    email: user?.email || "student@example.com",
    usn: user?.usn || "2BA23IS083",
    admissionId: Math.floor(10000 + Math.random() * 90000).toString(),
    academicYear: Math.floor(Math.random() * 4) + 1,
    sem: Math.floor(Math.random() * 8) + 1,
    isVerified: Math.random() > 0.3,
    registeredAt: new Date(Date.now() - Math.random() * 5 * 365 * 24 * 60 * 60 * 1000).toISOString(),
    lastLogin: new Date(Date.now() - Math.random() * 7 * 24 * 60 * 60 * 1000).toISOString(),
    admissionCategory: admissionCategories[Math.floor(Math.random() * admissionCategories.length)],
  };
};

// Fee breakdown data
const commonCollegeFees = [
  { name: "Association Fees", amount: 50 },
  { name: "VTU Career Guidance Fee", amount: 50 },
  { name: "VTU Cultural Activities", amount: 100 },
  { name: "VTU e-Resource Consortium", amount: 1000 },
  { name: "Gymkhana Fee", amount: 50 },
  { name: "Hand Book", amount: 50 },
  { name: "News Paper Magazine Fee", amount: 25 },
  { name: "Medical Examination Fee", amount: 20 },
  { name: "Sports Fee", amount: 400 },
  { name: "Reading Room Fee", amount: 50 },
  { name: "Indian Red Cross Membership", amount: 50 },
  { name: "Sports Development Fees", amount: 200 },
  { name: "VTU Sports Development", amount: 250 },
  { name: "Teachers Development Fee", amount: 25 },
  { name: "Student Welfare Fund", amount: 192 },
  { name: "University Development Fund", amount: 1500 },
  { name: "VTU Registration Renewal", amount: 50 },
  { name: "VTU Womens Cell", amount: 20 },
  { name: "University e-Learning Fee", amount: 1000 },
  { name: "College Development Fund", amount: 6250 },
  { name: "Skill Development Fee", amount: 1000 },
];

const developmentFees = [
  { name: "Accreditation & Affiliation", amount: 1200 },
  { name: "BVV Sangha Ground Development", amount: 500 },
  { name: "BVV Sangha Sanjeevani Fee", amount: 500 },
  { name: "e-Journals Fee", amount: 1600 },
  { name: "Equipment/Lab Maintenance", amount: 1500 },
  { name: "Extra Curricular Activities", amount: 600 },
  { name: "Gymkhana and Sports Development", amount: 2800 },
  { name: "Library Fee", amount: 750 },
  { name: "Magazine Fee", amount: 250 },
  { name: "Placement Facility", amount: 200 },
  { name: "Stationary Fee", amount: 100 },
  { name: "Syllabus Book", amount: 200 },
  { name: "BEC Development Fee", amount: 100 },
  { name: "Development Fee", amount: 3200 },
  { name: "General Amenities", amount: 1200 },
  { name: "General Insurance", amount: 100 },
  { name: "Internet Fee", amount: 500 },
  { name: "Registration (RFID) Fee", amount: 300 },
  { name: "Placement Training", amount: 3000 },
  { name: "High Speed Wi-Fi", amount: 1600 },
];

const examFees = [
  { name: "CIE and Semester End Exam", amount: 4200 },
];

// Generate fee types
export const generateFeeTypes = () => {
  const admissionCategories = {
    'KCET': { tuition: 97668, total: 110000 },
    'COMEDK': { tuition: 150000, total: 162332 },
    'Management': { tuition: 227078, total: 239410 },
  };

  const randomCategory = Object.keys(admissionCategories)[
    Math.floor(Math.random() * 3)
  ];
  const categoryData = admissionCategories[randomCategory];

  const hostelTypes = [
    { name: "N-Block", amount: 59000 },
    { name: "V-Block", amount: 64000 },
    { name: "PG", amount: 67000 },
  ];
  const randomHostel = hostelTypes[Math.floor(Math.random() * hostelTypes.length)];

  return [
    {
      id: "college-fees",
      title: "College Fees",
      breakdown: [
        ...commonCollegeFees,
        { name: `Tuition Fee (${randomCategory})`, amount: categoryData.tuition },
      ],
      total: categoryData.total,
    },
    {
      id: "development-fees",
      title: "Development Fees",
      breakdown: developmentFees,
      total: 20000,
    },
    {
      id: "exam-fees",
      title: "Examination Fees",
      breakdown: examFees,
      total: 4200,
    },
    {
      id: "hostel-fees",
      title: `Hostel Fees (${randomHostel.name})`,
      breakdown: [
        { name: `${randomHostel.name} Annual Fee`, amount: randomHostel.amount },
      ],
      total: randomHostel.amount,
    },
  ];
};