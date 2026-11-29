// Directory of the twelve civic service categories.
// Every official link below points at a real government domain. Links are
// reviewed periodically; `lastReviewed` is the date of the directory review,
// not a guarantee of the portal's current content.

export const DIRECTORY_REVIEWED = "2026-11-01";

export const serviceCategories = [
  {
    slug: "water",
    name: "Water Supply & Sanitation",
    nameHi: "जल आपूर्ति और स्वच्छता",
    icon: "Droplets",
    accent: "sky",
    summary: "No water, leaking pipelines, dirty drinking water, drainage and sewerage problems.",
    intro:
      "Water and sanitation problems are usually handled by your local municipal body or the state public health engineering department. Which one applies depends on whether you live in a municipal area or a village panchayat.",
    commonProblems: [
      "No water supply for several days",
      "Leaking or broken water pipeline",
      "Contaminated or foul-smelling drinking water",
      "Blocked drains and waterlogging",
      "Overflowing or damaged sewer lines",
    ],
    department: "Municipal Council / Nagar Palika (urban) or Public Health Engineering Department (rural)",
    departmentHi: "नगर पालिका / नगर परिषद या जन स्वास्थ्य अभियांत्रिकी विभाग",
    requiredDocuments: [
      "Your name and full address of the affected location",
      "Ward number or locality name",
      "Dates when the problem started",
      "Photographs of the leakage or contamination, if available",
      "A water bill or connection number, if you have one",
    ],
    eligibility: "Any resident of the affected area can raise a water or sanitation complaint. No fee is normally required.",
    officialServices: [
      "Water connection and new tap connection requests",
      "Water tanker requests during shortages",
      "Sewer and drainage maintenance",
      "Water quality testing requests",
    ],
    complaintChannels: [
      {
        name: "Rajasthan PHED (Public Health Engineering Department)",
        url: "https://phed.rajasthan.gov.in",
        type: "official",
        why: "Handles rural drinking water supply and pipeline works in Rajasthan.",
      },
      {
        name: "Rajasthan Sampark — state grievance portal",
        url: "https://sampark.rajasthan.gov.in",
        type: "official",
        why: "Registers state government grievances and issues a tracking number.",
      },
      {
        name: "CPGRAMS — Centralised Public Grievance Redress System",
        url: "https://pgportal.gov.in",
        type: "official",
        why: "National grievance portal if your complaint concerns a central scheme or department.",
      },
    ],
    procedure: [
      "Note down the exact address, ward and the dates the problem started.",
      "Raise the complaint on your municipal body's portal or the state grievance portal.",
      "If you visit the office, carry a written application and a photocopy for your own record.",
      "Save the complaint reference number you receive.",
      "If nothing changes in the stated timeframe, escalate to the next higher officer in writing, quoting the reference number.",
    ],
    modes: "Online through the municipal or state grievance portal, or offline by a written application at the ward office.",
    instructions: [
      "Never pay cash to anyone promising a faster repair.",
      "For contaminated water, stop using it for drinking and inform the health department as well.",
      "Keep photographs with the date visible — they help during verification.",
    ],
    processingNote:
      "Processing time is set by the local body and is not published uniformly. Ask for the expected timeline when you register, and record it with your reference number.",
    faqs: [
      {
        q: "Who do I contact if I live in a village?",
        a: "In a village, drinking water supply is usually handled by the Gram Panchayat and the state Public Health Engineering Department. Start at the Panchayat office, then escalate to the department's sub-division.",
      },
      {
        q: "Can I complain without a water connection number?",
        a: "Yes. Give your full address and locality instead. A connection number only helps locate the record faster.",
      },
      {
        q: "Is there a charge for a water complaint?",
        a: "Complaints about supply, leakage or quality are normally free. New connections may have a published fee at the office.",
      },
    ],
    keywords: ["water", "pani", "jal", "supply", "leak", "leakage", "drain", "drainage", "sewer", "sewerage", "nal", "tap", "tanker", "gutter", "नल", "पानी", "जल", "नाली", "सीवर", "भरा पानी", "गंदा पानी"],
  },
  {
    slug: "electricity",
    name: "Electricity Services",
    nameHi: "विद्युत सेवाएं",
    icon: "Zap",
    accent: "amber",
    summary: "Power cuts, billing disputes, faulty meters, transformer faults and new connections.",
    intro:
      "Electricity distribution in your area is handled by a state electricity distribution company. Complaints about outages, meters and bills go to that company's local sub-division office or its helpline.",
    commonProblems: [
      "Long power cuts with no information",
      "Electricity bill much higher than usual",
      "Faulty or fast-running meter",
      "Burnt or damaged transformer",
      "New electricity connection not arriving",
      "Low voltage damaging appliances",
    ],
    department: "State Electricity Distribution Company (DISCOM) — local sub-division",
    departmentHi: "राज्य विद्युत वितरण निगम — स्थानीय उपखंड कार्यालय",
    requiredDocuments: [
      "Consumer number or K-number from your bill",
      "Your name and the address of the connection",
      "Bill copy for billing disputes",
      "Meter reading photographs, if the meter is faulty",
      "Dates and duration of the outages",
    ],
    eligibility: "Any consumer or resident can report an outage or fault. Billing disputes normally need the consumer number.",
    officialServices: [
      "New connection and load extension",
      "Meter testing and replacement",
      "Bill correction and instalment requests",
      "Streetlight and transformer fault reporting",
    ],
    complaintChannels: [
      {
        name: "Rajasthan Energy Department",
        url: "https://energy.rajasthan.gov.in",
        type: "official",
        why: "Lists the state's electricity distribution companies and their grievance routes.",
      },
      {
        name: "Rajasthan Sampark — state grievance portal",
        url: "https://sampark.rajasthan.gov.in",
        type: "official",
        why: "Use this when the local office does not resolve an electricity grievance.",
      },
      {
        name: "CPGRAMS — Centralised Public Grievance Redress System",
        url: "https://pgportal.gov.in",
        type: "official",
        why: "For grievances against central power utilities and agencies.",
      },
    ],
    procedure: [
      "Keep your consumer number and last bill ready.",
      "Report an outage on the DISCOM helpline or portal first — most outages are logged there.",
      "For a billing dispute, ask for a meter test in writing and keep the acknowledgement.",
      "If the fault is not fixed, file a written complaint at the sub-division office and take a receipt.",
      "Escalate to the state grievance portal if there is no response in the stated period.",
    ],
    modes: "Online through the DISCOM portal or state grievance portal; offline by written complaint at the sub-division office.",
    instructions: [
      "Never touch a fallen wire. Keep people away and inform the DISCOM immediately.",
      "Do not pay any bill to an unofficial person or app.",
      "Photograph the meter reading when you raise a billing dispute.",
    ],
    processingNote:
      "Outage restoration and meter testing timelines are set by the DISCOM and vary by sub-division. Ask the office for the applicable timeline in writing.",
    faqs: [
      {
        q: "I do not have a consumer number. Can I still complain?",
        a: "Yes for outages and dangerous faults — give the exact location. Billing and meter issues need the consumer number, which is printed on any bill.",
      },
      {
        q: "How do I dispute a very high bill?",
        a: "Apply in writing for a meter test at your sub-division office and keep the acknowledgement. Attach the bill and a photograph of the meter reading.",
      },
      {
        q: "Is there an emergency number for electrical hazards?",
        a: "Call the national emergency number 112 for immediate danger to life, and inform the DISCOM about the hazard.",
      },
    ],
    keywords: ["electricity", "bijli", "power", "light", "outage", "cut", "bill", "meter", "transformer", "voltage", "connection", "बिजली", "मीटर", "बिल", "ट्रांसफार्मर", "लाइट"],
  },
  {
    slug: "roads",
    name: "Roads & Transportation",
    nameHi: "सड़क और परिवहन",
    icon: "Route",
    accent: "slate",
    summary: "Potholes, damaged roads, streetlights, public transport and traffic-related civic issues.",
    intro:
      "Roads are maintained by different agencies depending on their type — municipal roads by the local body, state highways by the public works department, and national highways by the national highways authority. Identifying the road type decides who you write to.",
    commonProblems: [
      "Large potholes causing accidents",
      "Damaged or broken road surface",
      "Streetlights not working",
      "Overflowing or missing road drains",
      "Public bus service or stop complaints",
      "Illegal speed breakers or missing signage",
    ],
    department: "Municipal body (city roads), Public Works Department (state roads) or National Highways Authority",
    departmentHi: "नगर पालिका, लोक निर्माण विभाग या राष्ट्रीय राजमार्ग प्राधिकरण",
    requiredDocuments: [
      "Exact location or landmark of the road stretch",
      "Photographs showing the damage and its scale",
      "Date the problem was first noticed",
      "Any accident or injury details, if relevant",
    ],
    eligibility: "Any citizen can report a road or streetlight defect. No registration or fee is required.",
    officialServices: [
      "Road repair and resurfacing requests",
      "Streetlight installation and repair",
      "Footpath and pedestrian crossing requests",
      "Public transport route complaints",
    ],
    complaintChannels: [
      {
        name: "Rajasthan Sampark — state grievance portal",
        url: "https://sampark.rajasthan.gov.in",
        type: "official",
        why: "Registers road and streetlight grievances for state and local agencies.",
      },
      {
        name: "Rajasthan Transport Department",
        url: "https://transport.rajasthan.gov.in",
        type: "official",
        why: "For public transport, permits and transport-related complaints.",
      },
      {
        name: "Rajasthan Local Self Government Department",
        url: "https://lsg.rajasthan.gov.in",
        type: "official",
        why: "Oversees municipal bodies responsible for city roads and streetlights.",
      },
    ],
    procedure: [
      "Photograph the defect with a landmark visible so the location is clear.",
      "Note whether the road is a city road, state highway or national highway.",
      "Register the complaint with the agency responsible for that road type.",
      "Keep the reference number and the photograph together.",
      "For a dangerous pothole, also inform the local traffic police so they can barricade it.",
    ],
    modes: "Online through the state grievance portal or the municipal body; offline by written application to the ward or PWD office.",
    instructions: [
      "Do not attempt to repair a public road yourself.",
      "If a pothole has caused an accident, record the details and inform the police.",
      "Report streetlight faults with the pole number if it is painted on the pole.",
    ],
    processingNote:
      "Road repair depends on budget allocation and survey. There is no uniform published timeline; ask the office when the stretch is scheduled.",
    faqs: [
      {
        q: "How do I know which agency owns the road?",
        a: "City roads inside municipal limits are usually with the municipal body, state highways with the PWD, and national highways with the national highways authority. If unsure, file with the municipal body and ask them to forward it.",
      },
      {
        q: "Is a streetlight complaint treated as a road complaint?",
        a: "Yes, streetlights are part of the road and public lighting service of the municipal body.",
      },
    ],
    keywords: ["road", "sadak", "pothole", "gaddha", "gaddhe", "streetlight", "street light", "footpath", "transport", "bus", "traffic", "सड़क", "गड्ढा", "गड्ढे", "स्ट्रीट लाइट", "बस"],
  },
  {
    slug: "municipal",
    name: "Municipal & Local Administration",
    nameHi: "नगरपालिका और स्थानीय प्रशासन",
    icon: "Building2",
    accent: "teal",
    summary: "Garbage collection, illegal dumping, cleanliness, encroachment and public property upkeep.",
    intro:
      "Your municipal body (Nagar Palika, Nagar Parishad or Municipal Corporation) is responsible for sanitation, solid waste, public spaces and civic upkeep inside city limits. Village-level issues go to the Gram Panchayat.",
    commonProblems: [
      "Garbage not collected for several days",
      "Illegal dumping in a public place",
      "Unclean public toilet or community hall",
      "Encroachment on a footpath or public land",
      "Dead animals or stray animal nuisance",
      "Broken public park or community property",
    ],
    department: "Municipal Corporation / Nagar Palika — Sanitation and Revenue sections",
    departmentHi: "नगर निगम / नगर पालिका — स्वच्छता और राजस्व विभाग",
    requiredDocuments: [
      "Your name and address or locality",
      "Ward number, if known",
      "Photographs of the garbage or encroachment",
      "Dates when the problem was noticed",
    ],
    eligibility: "Any resident or visitor can report a sanitation issue. No fee is required for complaints.",
    officialServices: [
      "Door-to-door garbage collection",
      "Public toilet maintenance",
      "Street sweeping and drain cleaning",
      "Property tax and birth/death registration counters",
      "Encroachment removal drives",
    ],
    complaintChannels: [
      {
        name: "Rajasthan Local Self Government Department",
        url: "https://lsg.rajasthan.gov.in",
        type: "official",
        why: "The department that oversees all municipal bodies in Rajasthan.",
      },
      {
        name: "Rajasthan Sampark — state grievance portal",
        url: "https://sampark.rajasthan.gov.in",
        type: "official",
        why: "Registers sanitation and municipal grievances with a tracking number.",
      },
      {
        name: "Swachh Bharat Urban",
        url: "https://swachhbharaturban.gov.in",
        type: "official",
        why: "National urban sanitation mission portal for cleanliness-related grievances.",
      },
    ],
    procedure: [
      "Identify your ward number and the exact spot of the problem.",
      "Photograph the garbage pile or encroachment from a distance that shows the location.",
      "Register the complaint with the municipal sanitation inspector or on the state portal.",
      "Take the acknowledgement or reference number.",
      "Follow up at the ward office after the stated period if the spot is still uncleared.",
    ],
    modes: "Online through the state grievance portal; offline at the ward office or the sanitation inspector's desk.",
    instructions: [
      "Do not burn garbage in the open — it is a health hazard and can attract a penalty.",
      "For medical or hazardous waste, mention it clearly in the complaint.",
      "Keep a copy of every written complaint you submit.",
    ],
    processingNote:
      "Municipal sanitation complaints are usually attended to within days, but the exact timeline is set by each body. Confirm it when you register.",
    faqs: [
      {
        q: "Garbage is not collected in my street. Who do I complain to?",
        a: "The municipal sanitation inspector for your ward. Register the complaint on the state portal or in writing at the ward office and keep the reference number.",
      },
      {
        q: "How do I report an encroachment?",
        a: "Write to the municipal body's encroachment or revenue section with photographs and the exact location. Encroachment removal usually follows a survey and notice.",
      },
    ],
    keywords: ["garbage", "kachra", "kooda", "waste", "safai", "cleanliness", "drain", "encroachment", "toilet", "park", "municipal", "nagar", "कचरा", "सफाई", "गंदगी", "अतिक्रमण"],
  },
  {
    slug: "ration",
    name: "Public Distribution & Ration",
    nameHi: "राशन और सार्वजनिक वितरण",
    icon: "Wheat",
    accent: "amber",
    summary: "Ration card issues, ration not received, fair-price shop complaints and corrections.",
    intro:
      "Ration cards and fair-price shops are managed by the state food and civil supplies department. Card corrections and new cards are usually applied for online, and shop-level complaints go to the district supply officer.",
    commonProblems: [
      "Ration not received for one or more months",
      "Ration card not issued or delayed",
      "Wrong family member details on the card",
      "Fair-price shop dealer refusing entitlement",
      "Shop closed during announced hours",
      "Biometric authentication failing at the shop",
    ],
    department: "State Food & Civil Supplies Department — District Supply Officer",
    departmentHi: "खाद्य एवं नागरिक आपूर्ति विभाग — जिला आपूर्ति अधिकारी",
    requiredDocuments: [
      "Ration card number or application number",
      "Aadhaar of the head of family (for identity verification)",
      "Address proof for a new card",
      "Proof of the missed distribution, such as a receipt or shop slip",
    ],
    eligibility:
      "Eligibility for a ration card depends on the category (priority household, Antyodaya etc.) as defined by the state. The fair-price shop cannot decide eligibility on its own.",
    officialServices: [
      "New ration card application",
      "Name, address and member corrections",
      "Card surrender or transfer between districts",
      "Grievance against a fair-price shop dealer",
    ],
    complaintChannels: [
      {
        name: "Rajasthan Food & Civil Supplies Department",
        url: "https://food.rajasthan.gov.in",
        type: "official",
        why: "Manages ration cards and fair-price shops in Rajasthan.",
      },
      {
        name: "Rajasthan Sampark — state grievance portal",
        url: "https://sampark.rajasthan.gov.in",
        type: "official",
        why: "Registers a grievance against a shop or a delayed card with a tracking number.",
      },
      {
        name: "e-Mitra Rajasthan",
        url: "https://emitra.rajasthan.gov.in",
        type: "official",
        why: "Authorised service centres where ration card applications are submitted.",
      },
    ],
    procedure: [
      "Note your ration card number and the month the ration was denied.",
      "Ask the dealer for the reason in writing if entitlement is refused.",
      "Register a complaint with the District Supply Officer or on the state portal.",
      "Attach a copy of the card and any shop slip.",
      "Keep the reference number to follow up.",
    ],
    modes: "Online through the state portal or e-Mitra; offline by written complaint to the District Supply Officer.",
    instructions: [
      "Never share your Aadhaar OTP with a dealer or any person.",
      "Do not hand over your original documents to the dealer — carry photocopies.",
      "Note the shop's name and code before filing a complaint.",
    ],
    processingNote:
      "Card issuance and correction timelines are set by the state and depend on verification. Ask the office for the current timeline for your district.",
    faqs: [
      {
        q: "My fingerprint is not being accepted at the shop. What can I do?",
        a: "Ask the dealer to record the failed authentication and report it to the supply inspector. You can also update your biometrics at the designated centre.",
      },
      {
        q: "Can I add a family member to my ration card?",
        a: "Yes, through a correction application on the state portal or at e-Mitra, with proof of relationship and address.",
      },
    ],
    keywords: ["ration", "rashan", "card", "fair price", "shop", "dealer", "grain", "wheat", "antyodaya", "राशन", "राशन कार्ड", "उचित दर", "दुकान"],
  },
  {
    slug: "identity",
    name: "Identity & Government Documents",
    nameHi: "पहचान और सरकारी दस्तावेज",
    icon: "IdCard",
    accent: "indigo",
    summary: "Aadhaar, PAN, voter ID, birth and death certificates, income, caste and domicile certificates.",
    intro:
      "Identity and certificate services are issued by different authorities: Aadhaar by UIDAI, PAN by the income tax department, voter ID by the election commission, and state certificates through the district or e-District system.",
    commonProblems: [
      "Aadhaar correction or address update",
      "PAN card not received or details wrong",
      "Voter ID correction or new registration",
      "Birth or death certificate not issued",
      "Income, caste or domicile certificate delayed",
      "Name mismatch between documents",
    ],
    department: "UIDAI, Income Tax Department, Election Commission, and the District Collector's office for state certificates",
    departmentHi: "यूआईडीएआई, आयकर विभाग, निर्वाचन आयोग और जिला कलेक्टर कार्यालय",
    requiredDocuments: [
      "Existing document or acknowledgement number",
      "Proof of identity and address accepted by the issuing authority",
      "Passport-size photograph, where required",
      "Supporting affidavit or declaration, for corrections",
    ],
    eligibility:
      "Each document has its own eligibility rules set by the issuing authority. Jan Sahayak does not decide eligibility — the official portal or office does.",
    officialServices: [
      "Aadhaar enrolment and update",
      "PAN application and correction",
      "Voter registration and correction",
      "Birth and death registration",
      "Income, caste and domicile certificates",
    ],
    complaintChannels: [
      {
        name: "UIDAI — Aadhaar",
        url: "https://uidai.gov.in",
        type: "official",
        why: "The only authority for Aadhaar enrolment, updates and grievances.",
      },
      {
        name: "Income Tax Department (PAN services)",
        url: "https://www.incometax.gov.in",
        type: "official",
        why: "Official route for PAN application and correction.",
      },
      {
        name: "Election Commission of India — Voters' Service Portal",
        url: "https://voters.eci.gov.in",
        type: "official",
        why: "Voter registration, correction and electoral roll search.",
      },
      {
        name: "e-District Rajasthan",
        url: "https://edistrict.rajasthan.gov.in",
        type: "official",
        why: "State certificates such as income, caste and domicile in Rajasthan.",
      },
      {
        name: "Civil Registration System",
        url: "https://crsorgi.gov.in",
        type: "official",
        why: "National portal for birth and death registration records.",
      },
    ],
    procedure: [
      "Identify which authority issues the document you need.",
      "Check the accepted proof list on the official portal before visiting an office.",
      "Apply online where the portal allows it, or at the designated counter.",
      "Save the acknowledgement or enrolment number.",
      "Track the application on the same portal using that number.",
    ],
    modes: "Mostly online, with biometric steps for Aadhaar completed in person at an authorised centre.",
    instructions: [
      "Never share an OTP with anyone, including someone claiming to be an official.",
      "Jan Sahayak will never ask for your Aadhaar number, bank details or password.",
      "Use only the official portal of the issuing authority — avoid look-alike sites.",
    ],
    processingNote:
      "Timelines are set by each issuing authority and are published on their own portals. Jan Sahayak does not promise a processing date.",
    faqs: [
      {
        q: "Can Jan Sahayak apply for my Aadhaar on my behalf?",
        a: "No. Aadhaar requires in-person biometric verification at an authorised centre. Jan Sahayak only explains the process and helps you prepare.",
      },
      {
        q: "Where do I get an income certificate in Rajasthan?",
        a: "Through e-District Rajasthan or e-Mitra, with identity, address and income proof as listed on the portal.",
      },
    ],
    keywords: ["aadhaar", "aadhar", "pan", "voter", "birth", "death", "certificate", "income certificate", "caste", "domicile", "document", "आधार", "पैन", "मतदाता", "जन्म", "मृत्यु", "प्रमाण", "आय", "जाति", "निवास"],
  },
  {
    slug: "pension",
    name: "Pension & Social Welfare",
    nameHi: "पेंशन और समाज कल्याण",
    icon: "HandCoins",
    accent: "emerald",
    summary: "Pension problems, delayed benefits, welfare scheme guidance and eligibility information.",
    intro:
      "Social security pensions — old age, widow and disability — are administered by the state social justice department. Scheme eligibility and payment status are confirmed only by that department.",
    commonProblems: [
      "Pension not credited for one or more months",
      "Pension application pending for a long time",
      "Name or bank details wrong in the pension record",
      "Widow or disability pension eligibility question",
      "Scheme benefit not received after approval",
    ],
    department: "State Social Justice & Empowerment Department — district office",
    departmentHi: "समाज कल्याण विभाग — जिला कार्यालय",
    requiredDocuments: [
      "Pension application or sanction number",
      "Aadhaar and bank account details of the beneficiary",
      "Age, income or disability proof as required by the scheme",
      "Bank passbook copy showing the last credit",
    ],
    eligibility:
      "Eligibility depends on the specific scheme's age, income and category rules set by the state. Confirm the current rules with the department before applying.",
    officialServices: [
      "Old age, widow and disability pension",
      "Palak Mata Pita and other child welfare schemes",
      "Assistive device schemes for persons with disabilities",
      "Hostel and scholarship support for eligible students",
    ],
    complaintChannels: [
      {
        name: "Rajasthan Social Justice & Empowerment Department",
        url: "https://sje.rajasthan.gov.in",
        type: "official",
        why: "Administers state pensions and social welfare schemes.",
      },
      {
        name: "Rajasthan Sampark — state grievance portal",
        url: "https://sampark.rajasthan.gov.in",
        type: "official",
        why: "Registers a pension grievance and gives a tracking number.",
      },
      {
        name: "e-Mitra Rajasthan",
        url: "https://emitra.rajasthan.gov.in",
        type: "official",
        why: "Authorised centre for pension applications and status enquiries.",
      },
    ],
    procedure: [
      "Collect your application or sanction number.",
      "Check the last credited date in your bank passbook.",
      "Raise a grievance with the district social welfare office or on the state portal.",
      "Attach the passbook page and identity proof.",
      "Keep the reference number for follow-up.",
    ],
    modes: "Online through the state portal or e-Mitra; offline at the district social welfare office.",
    instructions: [
      "Pension is credited only to the beneficiary's own bank account.",
      "Never pay an agent to 'speed up' a pension — report such demands.",
      "Keep your bank account active; a dormant account stops the credit.",
    ],
    processingNote:
      "Sanction and payment timelines are set by the department and vary by scheme. Ask the district office for the applicable timeline.",
    faqs: [
      {
        q: "My pension stopped suddenly. Why?",
        a: "Common reasons are an inactive bank account, a failed Aadhaar-based verification, or a review of eligibility. Ask the district office for the exact reason in writing.",
      },
      {
        q: "Can I apply for a pension without a bank account?",
        a: "No, pensions are paid into a bank account in the beneficiary's name. Open a basic savings account first.",
      },
    ],
    keywords: ["pension", "penshan", "widow", "old age", "disability", "welfare", "scheme", "benefit", "पेंशन", "वृद्धावस्था", "विधवा", "विकलांग", "योजना"],
  },
  {
    slug: "education",
    name: "Education",
    nameHi: "शिक्षा",
    icon: "GraduationCap",
    accent: "blue",
    summary: "Scholarship issues, school-related complaints, government education services and student welfare.",
    intro:
      "School education, scholarships and student welfare are handled by the state education department and, for national scholarships, by the central scholarship portal.",
    commonProblems: [
      "Scholarship amount not received",
      "Scholarship application rejected without reason",
      "Government school not providing entitled facilities",
      "Mid-day meal quality or regularity complaint",
      "Admission under a scheme refused",
      "Teacher absence or school timing issues",
    ],
    department: "State Education Department — Block Education Officer / District Education Officer",
    departmentHi: "शिक्षा विभाग — खंड शिक्षा अधिकारी / जिला शिक्षा अधिकारी",
    requiredDocuments: [
      "Student's name, class and school",
      "Scholarship application or registration number",
      "Bank account details of the student or guardian",
      "Income or category certificate, if the scheme requires it",
    ],
    eligibility:
      "Scholarship and admission eligibility is defined by each scheme. The school or the official portal confirms eligibility; Jan Sahayak does not.",
    officialServices: [
      "National and state scholarship schemes",
      "Free textbooks and uniforms",
      "Mid-day meal programme",
      "School admission and transfer",
    ],
    complaintChannels: [
      {
        name: "National Scholarship Portal",
        url: "https://scholarships.gov.in",
        type: "official",
        why: "Official portal for central scholarship schemes and their status.",
      },
      {
        name: "Rajasthan Education Department",
        url: "https://education.rajasthan.gov.in",
        type: "official",
        why: "State school education services and district contacts.",
      },
      {
        name: "Rajasthan Sampark — state grievance portal",
        url: "https://sampark.rajasthan.gov.in",
        type: "official",
        why: "Registers a school or scholarship grievance with a tracking number.",
      },
    ],
    procedure: [
      "Note the scholarship application number and the academic year.",
      "Check the status on the official scholarship portal first.",
      "If it is stuck, raise a grievance with the school and then the Block Education Officer.",
      "Attach the application receipt and bank passbook copy.",
      "Keep the reference number.",
    ],
    modes: "Online through the scholarship portal or state grievance portal; offline through the school and block office.",
    instructions: [
      "Apply only through the official scholarship portal — never through a paid agent.",
      "Ensure the bank account is in the student's name where the scheme requires it.",
      "Keep the application receipt until the amount is credited.",
    ],
    processingNote:
      "Scholarship disbursal follows the scheme calendar published on the official portal. Jan Sahayak does not predict payment dates.",
    faqs: [
      {
        q: "My scholarship was rejected. Can it be reviewed?",
        a: "Yes. The portal usually shows a rejection reason. Correct the issue and approach the school's nodal officer for a re-verification request.",
      },
      {
        q: "Who do I complain to about mid-day meal quality?",
        a: "The school head first, then the Block Education Officer. A written complaint with dates is most effective.",
      },
    ],
    keywords: ["school", "education", "scholarship", "student", "teacher", "admission", "mid day meal", "padhai", "स्कूल", "शिक्षा", "छात्रवृत्ति", "मध्याह्न भोजन", "शिक्षक"],
  },
  {
    slug: "healthcare",
    name: "Healthcare",
    nameHi: "स्वास्थ्य सेवा",
    icon: "HeartPulse",
    accent: "rose",
    summary: "Government hospital complaints, health service information, public health grievances and scheme help.",
    intro:
      "Government hospitals and public health programmes are managed by the state health department. Health scheme benefits are administered through the national health authority and the state health agency.",
    commonProblems: [
      "Doctor or staff not available at a government hospital",
      "Medicines not available at the hospital pharmacy",
      "Rude or negligent treatment by hospital staff",
      "Ambulance not reaching in time",
      "Health scheme card not accepted",
      "Dirty wards or lack of basic facilities",
    ],
    department: "State Health Department — Chief Medical & Health Officer of the district",
    departmentHi: "स्वास्थ्य विभाग — जिला मुख्य चिकित्सा एवं स्वास्थ्य अधिकारी",
    requiredDocuments: [
      "Hospital name and department",
      "Date and time of the visit",
      "OPD slip, prescription or discharge summary, if available",
      "Health scheme card number, for scheme issues",
    ],
    eligibility:
      "Anyone can raise a health service grievance. Scheme eligibility is decided by the administering authority, not by the hospital counter.",
    officialServices: [
      "Free treatment and medicines at government facilities",
      "National health insurance scheme benefits",
      "Ambulance services",
      "Maternal and child health programmes",
    ],
    complaintChannels: [
      {
        name: "Rajasthan Health Department",
        url: "https://rajswasthya.nic.in",
        type: "official",
        why: "State health department information and district health contacts.",
      },
      {
        name: "Ayushman Bharat PM-JAY",
        url: "https://pmjay.gov.in",
        type: "official",
        why: "Official portal for the national health insurance scheme and hospital empanelment.",
      },
      {
        name: "National Health Portal",
        url: "https://www.nhp.gov.in",
        type: "official",
        why: "Verified public health information and national health programmes.",
      },
      {
        name: "Rajasthan Sampark — state grievance portal",
        url: "https://sampark.rajasthan.gov.in",
        type: "official",
        why: "Registers a grievance against a government health facility.",
      },
    ],
    procedure: [
      "Note the hospital, department, date and the name of the person you dealt with, if known.",
      "Attach the OPD slip, prescription or discharge summary.",
      "Raise the grievance with the hospital's medical superintendent first.",
      "If unresolved, escalate to the district Chief Medical & Health Officer or the state portal.",
      "Keep the reference number.",
    ],
    modes: "Online through the state grievance portal; offline by written complaint to the hospital superintendent.",
    instructions: [
      "For a medical emergency, call 108 for an ambulance or go to the nearest emergency room — do not wait to file a complaint.",
      "Jan Sahayak never asks for medical reports or identity documents to be uploaded.",
      "Keep original medical papers with you; submit photocopies.",
    ],
    processingNote:
      "Hospital grievance timelines are set by the health department. Ask the superintendent's office for the applicable period.",
    faqs: [
      {
        q: "The hospital did not give free medicines. What can I do?",
        a: "Raise it with the medical superintendent in writing, mentioning the date and the medicine name, then escalate to the district health officer if unresolved.",
      },
      {
        q: "My health scheme card was refused at a hospital. Who do I contact?",
        a: "Contact the scheme's state helpdesk and raise a grievance on the official scheme portal. Keep the hospital name and date.",
      },
    ],
    keywords: ["hospital", "health", "doctor", "medicine", "dawa", "ambulance", "treatment", "ayushman", "swasthya", "अस्पताल", "स्वास्थ्य", "डॉक्टर", "दवा", "इलाज"],
  },
  {
    slug: "police",
    name: "Police & Public Safety",
    nameHi: "पुलिस और सार्वजनिक सुरक्षा",
    icon: "ShieldCheck",
    accent: "slate",
    summary: "Guidance on police complaint channels, cybercrime reporting, public safety and emergency contacts.",
    intro:
      "For a crime in progress or a threat to life, call 112 immediately. For a written complaint, you can file at the police station or, for many offences, online. Jan Sahayak explains the routes — it does not file a police complaint for you.",
    commonProblems: [
      "Police station refusing to register a complaint",
      "Cyber fraud or online money loss",
      "Theft, snatching or lost documents",
      "Harassment or domestic violence",
      "Missing person report",
      "Public nuisance or safety hazard",
    ],
    department: "Local Police Station, Cyber Crime Cell, or the State Police Headquarters",
    departmentHi: "स्थानीय पुलिस थाना, साइबर क्राइम सेल या राज्य पुलिस मुख्यालय",
    requiredDocuments: [
      "Your identity proof, if asked at the station",
      "A written account of what happened, with dates and places",
      "Transaction details, for cyber fraud",
      "Any evidence you already have — screenshots, receipts, photographs",
    ],
    eligibility: "Any person can report a cognizable offence. A written complaint should be acknowledged by the police station.",
    officialServices: [
      "FIR registration and complaint acknowledgement",
      "Cybercrime reporting",
      "Lost document reporting",
      "Police verification requests",
    ],
    complaintChannels: [
      {
        name: "National Cyber Crime Reporting Portal",
        url: "https://cybercrime.gov.in",
        type: "official",
        why: "Official portal for reporting cyber fraud and online crime, with a complaint number.",
      },
      {
        name: "Rajasthan Police",
        url: "https://police.rajasthan.gov.in",
        type: "official",
        why: "State police services, station contacts and online complaint facilities.",
      },
      {
        name: "CPGRAMS — Centralised Public Grievance Redress System",
        url: "https://pgportal.gov.in",
        type: "official",
        why: "For grievances about police inaction on a central subject, after the state route.",
      },
    ],
    procedure: [
      "For danger to life or a crime in progress, call 112 first.",
      "For cyber fraud, report immediately on the national cybercrime portal and inform your bank.",
      "For a station complaint, carry two copies of your written complaint and ask for a receipt on your copy.",
      "Note the FIR or complaint number.",
      "If the station refuses, write to the Superintendent of Police with the details.",
    ],
    modes: "Emergency by phone, online for cybercrime and some complaints, or in person at the police station.",
    instructions: [
      "Never pay money to recover money lost in a cyber fraud — that is a second fraud.",
      "Report cyber fraud within the first hours; quick reporting improves the chance of a transaction freeze.",
      "Keep your complaint receipt safe. It is your proof that you reported.",
    ],
    processingNote:
      "Investigation timelines are decided by the police and the law, not by this platform. Jan Sahayak does not track or predict police action.",
    faqs: [
      {
        q: "The police station refused to register my complaint. What now?",
        a: "Submit a written complaint to the Superintendent of Police of your district, or use the state police online complaint facility. Keep proof of submission.",
      },
      {
        q: "I lost money to an online fraud. Where do I report?",
        a: "Report on the National Cyber Crime Reporting Portal immediately and inform your bank so the transaction can be flagged. Keep the complaint number.",
      },
    ],
    keywords: ["police", "crime", "fir", "cyber", "fraud", "theft", "chori", "safety", "emergency", "112", "पुलिस", "अपराध", "एफआईआर", "साइबर", "धोखा", "चोरी"],
  },
  {
    slug: "land",
    name: "Land & Revenue",
    nameHi: "भूमि और राजस्व",
    icon: "LandPlot",
    accent: "orange",
    summary: "Land record guidance, property services, mutation and registration information, revenue complaints.",
    intro:
      "Land records, mutation and registration are handled by the state revenue department and the registration and stamps department. Records can be viewed online, but corrections usually need a formal application.",
    commonProblems: [
      "Land record showing the wrong owner name",
      "Mutation not updated after a sale or inheritance",
      "Property registration appointment or document issue",
      "Boundary or encroachment dispute",
      "Copies of old revenue records needed",
      "Delay in a revenue court matter",
    ],
    department: "State Revenue Department — Tehsildar / Sub-Divisional Officer, and the Registration & Stamps Department",
    departmentHi: "राजस्व विभाग — तहसीलदार / उपखंड अधिकारी और पंजीकरण विभाग",
    requiredDocuments: [
      "Khasra or plot number and village or ward",
      "Copy of the current land record",
      "Sale deed or inheritance documents, for mutation",
      "Identity proof of the applicant",
    ],
    eligibility:
      "A person with an interest in the land — owner, heir or authorised representative — can apply for mutation or correction. The revenue office decides admissibility.",
    officialServices: [
      "Online land record viewing",
      "Mutation application and status",
      "Property registration appointments",
      "Revenue maps and copies of records",
    ],
    complaintChannels: [
      {
        name: "Apna Khata — Rajasthan land records",
        url: "https://apnakhata.rajasthan.gov.in",
        type: "official",
        why: "Official portal to view Rajasthan land records and mutation status.",
      },
      {
        name: "Rajasthan Revenue Department",
        url: "https://revenue.rajasthan.gov.in",
        type: "official",
        why: "Department information, forms and district revenue contacts.",
      },
      {
        name: "e-District Rajasthan",
        url: "https://edistrict.rajasthan.gov.in",
        type: "official",
        why: "Online applications for many revenue-related certificates and services.",
      },
      {
        name: "Rajasthan Sampark — state grievance portal",
        url: "https://sampark.rajasthan.gov.in",
        type: "official",
        why: "Registers a revenue grievance when the office does not respond.",
      },
    ],
    procedure: [
      "Find your Khasra or plot number and check the current record online.",
      "For a correction or mutation, apply at the Tehsil office with the supporting deed.",
      "Take the acknowledgement and note the case number.",
      "Track the case on the official portal where available.",
      "If there is no movement, escalate in writing to the Sub-Divisional Officer.",
    ],
    modes: "Records can be viewed online; mutation and corrections are filed at the Tehsil office or through e-District.",
    instructions: [
      "Never register a property on the basis of a photocopy alone — verify the original record.",
      "Keep certified copies of every document you submit.",
      "Do not pay any unofficial 'facilitation' charge at a government office.",
    ],
    processingNote:
      "Mutation and registration timelines are governed by revenue law and office workload. Ask the Tehsil office for the applicable period in writing.",
    faqs: [
      {
        q: "How do I check my land record online?",
        a: "Use the state land records portal with your district, tehsil and Khasra number. Jan Sahayak does not store land records.",
      },
      {
        q: "What is mutation and why does it matter?",
        a: "Mutation updates the revenue record after a sale, gift or inheritance. Without it, the record still shows the previous owner even if you hold a registered deed.",
      },
    ],
    keywords: ["land", "zameen", "plot", "khasra", "mutation", "namantaran", "registry", "registration", "revenue", "property", "भूमि", "ज़मीन", "खसरा", "नामांतरण", "रजिस्ट्री", "संपत्ति"],
  },
  {
    slug: "other",
    name: "Other Government Services",
    nameHi: "अन्य सरकारी सेवाएं",
    icon: "LayoutGrid",
    accent: "violet",
    summary: "Employment services, labour complaints, consumer grievances and other public administration issues.",
    intro:
      "Some problems do not fit a single department. This category covers employment, labour, consumer and general administration issues, and points you to the right national or state route.",
    commonProblems: [
      "Employer not paying wages",
      "PF or ESI contribution not deposited",
      "Defective product or service not refunded",
      "Unemployment registration and job search",
      "Passport application stuck",
      "General grievance about a public office",
    ],
    department: "Labour Department, Consumer Affairs, Employment Exchange, or the relevant department",
    departmentHi: "श्रम विभाग, उपभोक्ता मामले, रोजगार कार्यालय या संबंधित विभाग",
    requiredDocuments: [
      "Your written account of the problem",
      "Appointment letter, salary slip or invoice, as applicable",
      "Any correspondence with the other party",
      "Identity proof where the portal requires it",
    ],
    eligibility: "Each service has its own eligibility. Check the official portal of the concerned authority.",
    officialServices: [
      "Wage and labour complaints",
      "Consumer grievance registration",
      "Employment exchange registration",
      "Passport and visa services",
      "Skilling and apprenticeship schemes",
    ],
    complaintChannels: [
      {
        name: "National Consumer Helpline",
        url: "https://consumerhelpline.gov.in",
        type: "official",
        why: "Official consumer grievance platform for defective goods and services.",
      },
      {
        name: "CPGRAMS — Centralised Public Grievance Redress System",
        url: "https://pgportal.gov.in",
        type: "official",
        why: "National grievance portal covering central government departments.",
      },
      {
        name: "eShram — national labour database",
        url: "https://eshram.gov.in",
        type: "official",
        why: "Registration and benefits for unorganised sector workers.",
      },
      {
        name: "National Career Service",
        url: "https://www.ncs.gov.in",
        type: "official",
        why: "Government employment exchange and job search platform.",
      },
      {
        name: "Passport Seva",
        url: "https://www.passportindia.gov.in",
        type: "official",
        why: "Official passport application and appointment portal.",
      },
    ],
    procedure: [
      "Identify which authority covers your issue.",
      "Collect the documents that prove your side of the story.",
      "Register the grievance on the official portal, or write to the concerned office.",
      "Note the complaint or reference number.",
      "Follow up within the stated period, quoting the number.",
    ],
    modes: "Mostly online through national portals; offline at the concerned office for wage and local matters.",
    instructions: [
      "Keep copies of every bill, receipt and message.",
      "For consumer complaints, the invoice is the most important document.",
      "Do not share bank passwords or OTPs with any person or website.",
    ],
    processingNote:
      "Each authority publishes its own timelines. Jan Sahayak does not guarantee any outcome or date.",
    faqs: [
      {
        q: "My employer has not paid my salary. Where do I complain?",
        a: "Approach the labour department of your district with your appointment letter and salary slips. Keep a written record of the dates and amounts due.",
      },
      {
        q: "How do I file a consumer complaint?",
        a: "Register on the National Consumer Helpline portal with the invoice and a short written account. You can also approach the consumer commission for larger claims.",
      },
    ],
    keywords: ["salary", "wages", "labour", "employer", "consumer", "refund", "job", "employment", "passport", "pf", "esic", "वेतन", "मजदूरी", "श्रम", "उपभोक्ता", "नौकरी", "पासपोर्ट"],
  },
];

export function getCategory(slug) {
  return serviceCategories.find((c) => c.slug === slug);
}

// Natural-language matching: score each category against the words a citizen
// actually uses (Hindi, Hinglish and English), so "pani nahi aa raha" lands on
// water and "bijli ka bill" lands on electricity.
export function matchCategories(text, limit = 3) {
  const query = String(text || "").toLowerCase();
  if (!query.trim()) return [];

  const scored = serviceCategories.map((cat) => {
    let score = 0;
    cat.keywords.forEach((kw) => {
      const k = kw.toLowerCase();
      if (query.includes(k)) score += k.length > 4 ? 3 : 2;
    });
    if (query.includes(cat.name.toLowerCase())) score += 5;
    return { category: cat, score };
  });

  return scored
    .filter((s) => s.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, limit);
}

export const emergencyContacts = [
  { label: "National emergency", number: "112" },
  { label: "Police", number: "100" },
  { label: "Fire", number: "101" },
  { label: "Ambulance", number: "108" },
  { label: "Women's helpline", number: "1091" },
  { label: "Cyber fraud", number: "1930" },
];