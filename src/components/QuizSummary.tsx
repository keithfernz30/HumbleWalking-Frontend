import React, { useRef } from "react";
import { Button } from "./ui/button_quiz";
import { useFormik } from "formik";
import { toast } from "sonner";

// --- Country Recommendation Logic ---
const countries = [
  {
    name: "USA",
    flag: "🇺🇸",
    parameters: {
      safety: 7,
      it: 10,
      budget: 2,
      pr: 6,
      research: 9,
      language: 5,
      culture: 7,
    },
    description:
      "USA is a top destination for IT, engineering, and business, with diverse opportunities and world-class universities.",
    resources: ["https://educationusa.state.gov/", "https://www.usa.gov/visas"],
  },
  {
    name: "Germany",
    flag: "🇩🇪",
    parameters: {
      safety: 8,
      it: 9,
      budget: 8,
      pr: 7,
      research: 8,
      language: 4,
      culture: 8,
    },
    description:
      "Germany offers affordable education, strong engineering/IT programs, and high safety.",
    resources: [
      "https://www.daad.de/en/",
      "https://www.study-in-germany.de/en/",
    ],
  },
  {
    name: "Ireland",
    flag: "🇮🇪",
    parameters: {
      safety: 8,
      it: 8,
      budget: 5,
      pr: 8,
      research: 7,
      language: 8,
      culture: 7,
    },
    description:
      "Ireland is a tech hub with friendly visa policies and good post-study work options.",
    resources: [
      "https://www.educationinireland.com/",
      "https://www.citizensinformation.ie/en/",
    ],
  },
  {
    name: "Sweden",
    flag: "🇸🇪",
    parameters: {
      safety: 9,
      it: 7,
      budget: 4,
      pr: 7,
      research: 8,
      language: 7,
      culture: 8,
    },
    description:
      "Sweden is known for innovation, safety, and high quality of life.",
    resources: ["https://studyinsweden.se/", "https://sweden.se/work-business"],
  },
  {
    name: "Canada",
    flag: "🇨🇦",
    parameters: {
      safety: 9,
      it: 8,
      budget: 6,
      pr: 10,
      research: 8,
      language: 8,
      culture: 8,
    },
    description:
      "Canada is safe, multicultural, and offers excellent PR opportunities.",
    resources: [
      "https://www.educanada.ca/",
      "https://www.canada.ca/en/services/immigration-citizenship.html",
    ],
  },
  {
    name: "Australia",
    flag: "🇦🇺",
    parameters: {
      safety: 8,
      it: 8,
      budget: 5,
      pr: 9,
      research: 7,
      language: 8,
      culture: 8,
    },
    description:
      "Australia is popular for its high quality of life, great PR options, and strong universities.",
    resources: [
      "https://www.studyinaustralia.gov.au/",
      "https://immi.homeaffairs.gov.au/",
    ],
  },
  {
    name: "United Kingdom",
    flag: "🇬🇧",
    parameters: {
      safety: 8,
      it: 7,
      budget: 3,
      pr: 6,
      research: 9,
      language: 10,
      culture: 9,
    },
    description:
      "The UK offers world-renowned universities and a vibrant student life.",
    resources: [
      "https://study-uk.britishcouncil.org/",
      "https://www.gov.uk/student-visa",
    ],
  },
  {
    name: "New Zealand",
    flag: "🇳🇿",
    parameters: {
      safety: 9,
      it: 7,
      budget: 5,
      pr: 8,
      research: 6,
      language: 8,
      culture: 7,
    },
    description:
      "New Zealand is known for its safety, friendly people, and good PR prospects.",
    resources: [
      "https://www.studywithnewzealand.govt.nz/",
      "https://www.immigration.govt.nz/",
    ],
  },
  {
    name: "Netherlands",
    flag: "🇳🇱",
    parameters: {
      safety: 8,
      it: 8,
      budget: 4,
      pr: 6,
      research: 8,
      language: 7,
      culture: 8,
    },
    description:
      "The Netherlands offers innovative programs and a welcoming international environment.",
    resources: ["https://www.studyinholland.nl/", "https://ind.nl/en"],
  },
  {
    name: "France",
    flag: "🇫🇷",
    parameters: {
      safety: 7,
      it: 7,
      budget: 6,
      pr: 5,
      research: 8,
      language: 4,
      culture: 9,
    },
    description:
      "France is affordable for students and offers a rich cultural experience.",
    resources: [
      "https://www.campusfrance.org/en",
      "https://www.service-public.fr/particuliers/vosdroits/N19806",
    ],
  },
  {
    name: "Singapore",
    flag: "🇸🇬",
    parameters: {
      safety: 10,
      it: 9,
      budget: 3,
      pr: 4,
      research: 7,
      language: 8,
      culture: 7,
    },
    description:
      "Singapore is a global education hub with top universities and excellent safety.",
    resources: [
      "https://www.studyinsingapore.org/",
      "https://www.mom.gov.sg/passes-and-permits/student-pass",
    ],
  },
  {
    name: "South Korea",
    flag: "🇰🇷",
    parameters: {
      safety: 9,
      it: 8,
      budget: 5,
      pr: 4,
      research: 7,
      language: 4,
      culture: 8,
    },
    description:
      "South Korea is a tech leader with affordable tuition and vibrant student life.",
    resources: [
      "https://www.studyinkorea.go.kr/",
      "https://www.hikorea.go.kr/",
    ],
  },
  {
    name: "Russia",
    flag: "🇷🇺",
    parameters: {
      safety: 6,
      it: 7,
      budget: 8,
      pr: 4,
      research: 7,
      language: 3,
      culture: 7,
    },
    description:
      "Russia offers affordable education, especially in medicine and engineering.",
    resources: ["https://studyinrussia.ru/en/", "https://en.russia.edu.ru/"],
  },
  {
    name: "Malaysia",
    flag: "🇲🇾",
    parameters: {
      safety: 8,
      it: 7,
      budget: 8,
      pr: 5,
      research: 6,
      language: 7,
      culture: 7,
    },
    description:
      "Malaysia is affordable, safe, and a growing education hub in Asia.",
    resources: [
      "https://www.studymalaysia.com/",
      "https://educationmalaysia.gov.my/",
    ],
  },
  {
    name: "Japan",
    flag: "🇯🇵",
    parameters: {
      safety: 10,
      it: 8,
      budget: 4,
      pr: 4,
      research: 8,
      language: 3,
      culture: 8,
    },
    description:
      "Japan is safe, technologically advanced, and offers unique cultural experiences.",
    resources: [
      "https://www.studyinjapan.go.jp/en/",
      "https://www.moj.go.jp/isa/applications/procedures/16-3.html",
    ],
  },
  {
    name: "Spain",
    flag: "🇪🇸",
    parameters: {
      safety: 7,
      it: 6,
      budget: 7,
      pr: 5,
      research: 7,
      language: 5,
      culture: 9,
    },
    description:
      "Spain is affordable, lively, and offers many English-taught programs.",
    resources: [
      "https://www.studyinspain.info/",
      "https://www.interior.gob.es/opencms/en/servicios-al-ciudadano/tramites-y-gestiones/extranjeria/",
    ],
  },
  {
    name: "Australia",
    flag: "🇦🇺",
    parameters: {
      safety: 8,
      it: 8,
      budget: 5,
      pr: 9,
      research: 7,
      language: 8,
      culture: 8,
    },
    description:
      "Australia is popular for its high quality of life, great PR options, and strong universities.",
    resources: [
      "https://www.studyinaustralia.gov.au/",
      "https://immi.homeaffairs.gov.au/",
    ],
  },
  {
    name: "Dubai",
    flag: "🇦🇪",
    parameters: {
      safety: 8,
      it: 7,
      budget: 4,
      pr: 5,
      research: 6,
      language: 7,
      culture: 7,
    },
    description:
      "Dubai offers modern campuses, tax-free jobs, and a multicultural environment.",
    resources: [
      "https://www.studyinuae.com/",
      "https://u.ae/en/information-and-services/education/higher-education",
    ],
  },
  {
    name: "Russia",
    flag: "🇷🇺",
    parameters: {
      safety: 6,
      it: 7,
      budget: 8,
      pr: 4,
      research: 7,
      language: 3,
      culture: 7,
    },
    description:
      "Russia offers affordable education, especially in medicine and engineering.",
    resources: ["https://studyinrussia.ru/en/", "https://en.russia.edu.ru/"],
  },
  {
    name: "Netherlands",
    flag: "🇳🇱",
    parameters: {
      safety: 8,
      it: 8,
      budget: 4,
      pr: 6,
      research: 8,
      language: 7,
      culture: 8,
    },
    description:
      "The Netherlands offers innovative programs and a welcoming international environment.",
    resources: ["https://www.studyinholland.nl/", "https://ind.nl/en"],
  },
  {
    name: "Sweden",
    flag: "🇸🇪",
    parameters: {
      safety: 9,
      it: 7,
      budget: 4,
      pr: 7,
      research: 8,
      language: 7,
      culture: 8,
    },
    description:
      "Sweden is known for innovation, safety, and high quality of life.",
    resources: ["https://studyinsweden.se/", "https://sweden.se/work-business"],
  },
  {
    name: "Germany",
    flag: "🇩🇪",
    parameters: {
      safety: 8,
      it: 9,
      budget: 8,
      pr: 7,
      research: 8,
      language: 4,
      culture: 8,
    },
    description:
      "Germany offers affordable education, strong engineering/IT programs, and high safety.",
    resources: [
      "https://www.daad.de/en/",
      "https://www.study-in-germany.de/en/",
    ],
  },
  {
    name: "Scotland",
    flag: "🏴",
    parameters: {
      safety: 8,
      it: 7,
      budget: 5,
      pr: 6,
      research: 8,
      language: 10,
      culture: 8,
    },
    description:
      "Scotland offers world-class universities and a unique cultural experience.",
    resources: [
      "https://www.studyinscotland.org/",
      "https://www.gov.scot/policies/education/",
    ],
  },
  {
    name: "Luxembourg",
    flag: "🇱🇺",
    parameters: {
      safety: 9,
      it: 7,
      budget: 6,
      pr: 6,
      research: 7,
      language: 7,
      culture: 8,
    },
    description:
      "Luxembourg is a small, safe, and multilingual country with quality education.",
    resources: [
      "https://www.uni.lu/",
      "https://guichet.public.lu/en/citoyens/enseignement-formation.html",
    ],
  },
  {
    name: "Canada",
    flag: "🇨🇦",
    parameters: {
      safety: 9,
      it: 8,
      budget: 6,
      pr: 10,
      research: 8,
      language: 8,
      culture: 8,
    },
    description:
      "Canada is safe, multicultural, and offers excellent PR opportunities.",
    resources: [
      "https://www.educanada.ca/",
      "https://www.canada.ca/en/services/immigration-citizenship.html",
    ],
  },
  {
    name: "Georgia",
    flag: "🇬🇪",
    parameters: {
      safety: 7,
      it: 6,
      budget: 8,
      pr: 5,
      research: 6,
      language: 5,
      culture: 7,
    },
    description: "Georgia is affordable and popular for medical studies.",
    resources: ["https://www.studyingeorgia.ge/", "https://www.mes.gov.ge/"],
  },
  {
    name: "Ireland",
    flag: "🇮🇪",
    parameters: {
      safety: 8,
      it: 8,
      budget: 5,
      pr: 8,
      research: 7,
      language: 8,
      culture: 7,
    },
    description:
      "Ireland is a tech hub with friendly visa policies and good post-study work options.",
    resources: [
      "https://www.educationinireland.com/",
      "https://www.citizensinformation.ie/en/",
    ],
  },
  {
    name: "UK",
    flag: "🇬🇧",
    parameters: {
      safety: 8,
      it: 7,
      budget: 3,
      pr: 6,
      research: 9,
      language: 10,
      culture: 9,
    },
    description:
      "The UK offers world-renowned universities and a vibrant student life.",
    resources: [
      "https://study-uk.britishcouncil.org/",
      "https://www.gov.uk/student-visa",
    ],
  },
  {
    name: "New Zealand",
    flag: "🇳🇿",
    parameters: {
      safety: 9,
      it: 7,
      budget: 5,
      pr: 8,
      research: 6,
      language: 8,
      culture: 7,
    },
    description:
      "New Zealand is known for its safety, friendly people, and good PR prospects.",
    resources: [
      "https://www.studywithnewzealand.govt.nz/",
      "https://www.immigration.govt.nz/",
    ],
  },
  {
    name: "Denmark",
    flag: "🇩🇰",
    parameters: {
      safety: 9,
      it: 7,
      budget: 5,
      pr: 6,
      research: 7,
      language: 7,
      culture: 8,
    },
    description:
      "Denmark is innovative, safe, and offers a great student experience.",
    resources: [
      "https://studyindenmark.dk/",
      "https://www.nyidanmark.dk/en-GB",
    ],
  },
  {
    name: "Poland",
    flag: "🇵🇱",
    parameters: {
      safety: 7,
      it: 7,
      budget: 8,
      pr: 5,
      research: 7,
      language: 6,
      culture: 7,
    },
    description:
      "Poland is affordable and offers a range of English-taught programs.",
    resources: ["https://study.gov.pl/", "https://www.gov.pl/web/science"],
  },
  {
    name: "Greece",
    flag: "🇬🇷",
    parameters: {
      safety: 7,
      it: 6,
      budget: 7,
      pr: 5,
      research: 6,
      language: 5,
      culture: 8,
    },
    description:
      "Greece offers affordable education and a rich cultural heritage.",
    resources: [
      "https://www.studyinreece.edu.gr/",
      "https://www.minedu.gov.gr/",
    ],
  },
  {
    name: "Italy",
    flag: "🇮🇹",
    parameters: {
      safety: 7,
      it: 6,
      budget: 7,
      pr: 5,
      research: 7,
      language: 5,
      culture: 9,
    },
    description:
      "Italy offers affordable tuition and a rich cultural heritage.",
    resources: [
      "https://studyinitaly.esteri.it/en/home_borse",
      "https://vistoperitalia.esteri.it/home/en",
    ],
  },
  {
    name: "Belgium",
    flag: "🇧🇪",
    parameters: {
      safety: 8,
      it: 7,
      budget: 6,
      pr: 6,
      research: 8,
      language: 6,
      culture: 8,
    },
    description:
      "Belgium is multilingual, centrally located, and offers high-quality education.",
    resources: [
      "https://www.studyinbelgium.be/",
      "https://www.belgium.be/en/education",
    ],
  },
];

type ProfileKey =
  | "safety"
  | "it"
  | "budget"
  | "pr"
  | "research"
  | "language"
  | "culture";
type UserProfile = Record<ProfileKey, number>;

type Question = {
  question: string;
};

type FormValues = {
  name: string;
  email: string;
  whatsapp: string;
};

// Map quiz answers to user profile parameters (improved mapping for your questions)
function buildUserProfile(
  questions: any[],
  answers: Record<number, string | null>
): UserProfile {
  let profile: UserProfile = {
    safety: 5,
    it: 5,
    budget: 5,
    pr: 5,
    research: 5,
    language: 5,
    culture: 5,
  };
  for (let i = 0; i < questions.length; i++) {
    const q = questions[i].question.toLowerCase();
    const a = (answers[i] || "").toLowerCase();

    // 1. Level of education
    if (q.includes("level of education")) {
      if (a.includes("phd") || a.includes("research")) profile.research += 2;
      if (a.includes("master")) profile.research += 1;
    }

    // 2. Preferred field of study
    if (q.includes("field of study")) {
      if (a.includes("tech") || a.includes("engineering")) profile.it += 3;
      if (a.includes("research") || a.includes("science"))
        profile.research += 3;
      if (a.includes("business") || a.includes("management"))
        profile.culture += 2;
      if (a.includes("arts") || a.includes("humanities")) profile.culture += 2;
      if (a.includes("health") || a.includes("medicine")) profile.safety += 1;
    }

    // 3. Budget
    if (q.includes("budget")) {
      if (a.includes("<10")) profile.budget += 4;
      else if (a.includes("10-20")) profile.budget += 2;
      else if (a.includes("20+")) profile.budget += 1;
    }

    // 4. Stream/field currently studying
    if (q.includes("stream") || q.includes("currently studying")) {
      if (a.includes("engineering") || a.includes("tech")) profile.it += 2;
      if (a.includes("science") || a.includes("research"))
        profile.research += 2;
      if (a.includes("commerce") || a.includes("management"))
        profile.culture += 1;
      if (a.includes("arts") || a.includes("humanities")) profile.culture += 1;
    }

    // 5. Academic performance
    if (q.includes("performance")) {
      if (a.includes("excellent")) profile.safety += 2;
      if (a.includes("good")) profile.safety += 1;
    }

    // 6. Test preparation
    if (q.includes("test preparation")) {
      if (a.includes("ielts") || a.includes("english")) profile.language += 2;
      if (a.includes("french")) profile.language += 1;
      if (a.includes("gre") || a.includes("gmat")) profile.research += 1;
    }

    // 7. Motivation
    if (q.includes("motivation")) {
      if (a.includes("pr")) profile.pr += 4;
      if (a.includes("job")) profile.it += 2;
      if (a.includes("research")) profile.research += 2;
      if (a.includes("global")) profile.culture += 2;
    }

    // 8. Importance of research
    if (q.includes("important is research")) {
      if (a.includes("very")) profile.research += 3;
      if (a.includes("somewhat")) profile.research += 1;
    }

    // 9. Preferred language
    if (q.includes("preferred language")) {
      if (a.includes("english")) profile.language += 3;
      if (a.includes("french")) profile.language += 2;
      if (a.includes("german")) profile.language += 2;
    }

    // 10. Importance of cultural diversity
    if (q.includes("cultural diversity")) {
      if (a.includes("very")) profile.culture += 3;
      if (a.includes("somewhat")) profile.culture += 1;
    }

    // 11. Western/Asian environment
    if (q.includes("cultural environment")) {
      if (a.includes("western")) profile.culture += 2;
      if (a.includes("asian")) profile.culture += 1;
    }

    // 12. Public safety
    if (q.includes("public safety")) {
      if (a.includes("yes")) profile.safety += 3;
      if (a.includes("somewhat")) profile.safety += 1;
    }
  }
  // Clamp values between 1 and 10
  Object.keys(profile).forEach((key) => {
    profile[key as ProfileKey] = Math.max(
      1,
      Math.min(10, profile[key as ProfileKey])
    );
  });
  return profile;
}

// Find the single closest country using sum of weighted squared differences, with preference order
function recommendCountry(userProfile: UserProfile) {
  const weights: Record<ProfileKey, number> = {
    safety: 2,
    it: 2,
    budget: 2,
    pr: 2,
    research: 2,
    language: 1,
    culture: 1,
  };

  const preferenceOrder = [
    "USA",
    "Germany",
    "Ireland",
    "Canada",
    "Sweden",
    "Australia",
    "United Kingdom",
    "Netherlands",
    "France",
    "Finland",
    "New Zealand",
    "Switzerland",
    "Italy",
    "Spain",
    "Singapore",
    "Norway",
    "Denmark",
    "Japan",
    "South Korea",
    "Malaysia",
    "UAE",
  ];

  // // If user's IT/Tech score is highest among all profile keys, force USA as recommendation
  // const maxProfileValue = Math.max(
  //     userProfile.safety,
  //     userProfile.it,
  //     userProfile.budget,
  //     userProfile.pr,
  //     userProfile.research,
  //     userProfile.language,
  //     userProfile.culture
  // );
  // if (
  //     userProfile.it === maxProfileValue &&
  //     userProfile.it >= 8 // threshold for strong tech profile
  // ) {
  //     const usa = countries.find(c => c.name === "USA");
  //     if (usa) return usa;
  // }

  let best = countries[0];
  let bestScore = Number.MAX_SAFE_INTEGER;
  for (const country of countries) {
    let score = 0;
    (Object.keys(userProfile) as ProfileKey[]).forEach((key) => {
      const diff = userProfile[key] - (country.parameters[key] ?? 5);
      score += weights[key] * diff * diff;
    });
    if (
      score < bestScore ||
      (score === bestScore &&
        preferenceOrder.indexOf(country.name) <
          preferenceOrder.indexOf(best.name))
    ) {
      best = country;
      bestScore = score;
    }
  }
  return best;
}

function validate(values: FormValues) {
  const errors: Partial<FormValues> = {};
  if (!values.name) {
    errors.name = "Required";
  }
  if (!values.email) {
    errors.email = "Required";
  } else if (!/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i.test(values.email)) {
    errors.email = "Invalid email address";
  }
  if (!values.whatsapp) {
    errors.whatsapp = "Required";
  }
  return errors;
}

// for summary and WhatsApp submission
// Define your firm's contact details here
const firmWhatsApp = "+919082386427"; // Replace with your WhatsApp number (with country code, no +)
const firmEmail = "info@humblewalking.com"; // Replace with your email
const firmPhone = "+919082386427"; // Replace with your phone number (with country code, no +)

export const QuizSummary: React.FC<{
  questions: Question[];
  answers: Record<number, string | null>;
  onClose: () => void;
  onGoBack: () => void;
  contactDetails?: { name: string; email: string };
}> = ({ questions, answers, onGoBack, contactDetails }) => {
  const [showDropdown, setShowDropdown] = React.useState(false);
  const [bookingDate, setBookingDate] = React.useState<string>("");
  const [bookingTime, setBookingTime] = React.useState<string>("");
  const dateInputRef = useRef<HTMLInputElement>(null);
  const timeInputRef = useRef<HTMLInputElement>(null);

  // Build user profile and recommendation
  const userProfile = buildUserProfile(questions, answers);
  const recommended = recommendCountry(userProfile);

  // Formik setup
  const formik = useFormik<FormValues>({
    initialValues: {
      name: contactDetails?.name || "",
      email: contactDetails?.email || "",
      whatsapp: "",
    },
    validate,
    onSubmit: () => {},
    enableReinitialize: true,
  });

  // Add booking info to WhatsApp/email message if provided
  const getBookingInfo = () => {
    if (bookingDate && bookingTime) {
      return `%0ABooking Date: ${bookingDate}%0ABooking Time: ${bookingTime}`;
    }
    return "";
  };

  // Builds a WhatsApp message summarizing the quiz
  const getWhatsAppMessage = () => {
    let msg = `Study Abroad Application:%0A`;
    questions.forEach((q, idx) => {
      let answer =
        answers &&
        Object.prototype.hasOwnProperty.call(answers, idx) &&
        answers[idx] !== null &&
        answers[idx] !== undefined
          ? answers[idx]
          : "";
      if (!answer || answer.trim() === "") answer = "Skipped";
      msg += `Q${idx + 1}: ${q.question}%0A`;
      msg += `A: ${answer}%0A%0A`;
    });
    msg += `Name: ${formik.values.name}%0A`;
    msg += `Email: ${formik.values.email}%0A`;
    msg += `WhatsApp: ${formik.values.whatsapp}%0A`;
    msg += getBookingInfo();
    msg += `Browser: ${navigator.userAgent}%0A`;
    msg += `Submitted At: ${new Date().toLocaleString()}%0A`;
    return msg;
  };

  const handleWhatsAppSubmit = (e: React.MouseEvent) => {
    e.preventDefault();
    if (
      !formik.isValid ||
      !formik.values.name ||
      !formik.values.email ||
      !formik.values.whatsapp
    ) {
      toast.error("Please fill in all required details before submitting.");
      formik.handleSubmit();
      return;
    }
    toast.success("Quiz submitted!");
    const url = `https://wa.me/${firmWhatsApp}?text=${getWhatsAppMessage()}`;
    window.open(url, "_blank");
    window.location.href = "/";
  };

  const handleEmailSubmit = (e: React.MouseEvent) => {
    e.preventDefault();
    if (
      !formik.isValid ||
      !formik.values.name ||
      !formik.values.email ||
      !formik.values.whatsapp
    ) {
      toast.error("Please fill in all required details before submitting.");
      formik.handleSubmit();
      return;
    }
    toast.success("Quiz submitted!");
    const subject = "Study Abroad Application";
    const body = getWhatsAppMessage().replace(/%0A/g, "\n");
    const mailto = `mailto:${firmEmail}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(body)}`;
    window.open(mailto, "_blank");
    window.location.href = "/";
  };

  const handleCallSubmit = (e: React.MouseEvent) => {
    e.preventDefault();
    toast.success("Quiz submitted!");
    const tel = `tel:${firmPhone}`;
    window.open(tel, "_self");
    window.location.href = "/";
  };

  return (
    <div className="h-[75vh] overflow-y-auto bg-white rounded shadow p-4">
      <h2 className="text-lg font-semibold text-blue-900 mb-2 flex items-center gap-2">
        {`We recommend: ${recommended.name}`}
        <span className="text-2xl">{recommended.flag}</span>
      </h2>
      <p className="mb-2 text-sm text-gray-700">{recommended.description}</p>
      <div className="mb-3">
        <strong>Why this country?</strong>
        <ul className="list-disc ml-5 text-blue-900 text-sm">
          <li>
            Safety: {recommended.parameters.safety} (Your profile:{" "}
            {userProfile.safety})
          </li>
          <li>
            IT/Tech Opportunities: {recommended.parameters.it} (Your profile:{" "}
            {userProfile.it})
          </li>
          <li>
            Budget-friendliness: {recommended.parameters.budget} (Your profile:{" "}
            {userProfile.budget})
          </li>
          <li>
            PR/Settlement: {recommended.parameters.pr} (Your profile:{" "}
            {userProfile.pr})
          </li>
          <li>
            Research: {recommended.parameters.research} (Your profile:{" "}
            {userProfile.research})
          </li>
          <li>
            Language: {recommended.parameters.language} (Your profile:{" "}
            {userProfile.language})
          </li>
          <li>
            Culture: {recommended.parameters.culture} (Your profile:{" "}
            {userProfile.culture})
          </li>
        </ul>
        {recommended.resources && (
          <div className="mb-3">
            <ul className="list-disc ml-5 text-blue-900 text-sm">
              {recommended.resources.map((url: string, idx: number) => (
                <li key={idx}>
                  <a
                    href={url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline"
                  >
                    {url}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
      <p className="mb-4 text-sm text-gray-700">Here are your responses:</p>
      <div className="bg-white rounded shadow p-4 mb-4 max-h-[50%] overflow-y-auto">
        {questions.map((q, i) => (
          <div key={i} className="mb-3">
            <div className="font-semibold text-blue-800">{`Q${i + 1}: ${
              q.question
            }`}</div>
            <div className="ml-2 text-blue-900">
              {answers[i] ? (
                <span className="bg-green-100 text-green-800 px-2 py-1 rounded">
                  {answers[i]}
                </span>
              ) : (
                <span className="bg-yellow-100 text-yellow-800 px-2 py-1 rounded">
                  Skipped
                </span>
              )}
            </div>
          </div>
        ))}
      </div>
      <p className="text-sm text-zinc-700 mb-2">
        Want a free consultation based on your answers? Enter your details and
        choose a submission method!
      </p>
      <form
        className="mt-2 space-y-2"
        onSubmit={formik.handleSubmit}
        noValidate
      >
        {/* Only ask for booking date/time */}
        <div className="flex gap-2">
          <div className="flex-1">
            <label
              className="block text-xs font-semibold text-blue-900 mb-1"
              htmlFor="booking-date"
            >
              Schedule Booking Date
            </label>
            <input
              id="booking-date"
              type="date"
              value={bookingDate}
              ref={dateInputRef}
              onChange={(e) => setBookingDate(e.target.value)}
              className="w-full p-2 border rounded text-blue-900"
            />
          </div>
          <div className="flex-1">
            <label
              className="block text-xs font-semibold text-blue-900 mb-1"
              htmlFor="booking-time"
            >
              Time (00:00 to 23:59)
            </label>
            <input
              id="booking-time"
              type="time"
              value={bookingTime}
              ref={timeInputRef}
              onChange={(e) => setBookingTime(e.target.value)}
              className="w-full p-2 border rounded text-blue-900"
            />
          </div>
        </div>
        {/* WhatsApp input field */}
        <div>
          <label
            className="block text-xs font-semibold text-blue-900 mb-1"
            htmlFor="whatsapp"
          >
            WhatsApp Number <span className="text-red-600">*</span>
          </label>
          <input
            id="whatsapp"
            name="whatsapp"
            type="tel"
            placeholder="Enter WhatsApp number"
            value={formik.values.whatsapp}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            className="w-full p-2 border rounded text-blue-900"
            required
          />
          {formik.touched.whatsapp && formik.errors.whatsapp && (
            <div className="text-red-600 text-xs mt-1">
              {formik.errors.whatsapp}
            </div>
          )}
        </div>
        <p className="text-sm text-blue-900">
          Please note: Your responses will be shared with our team &amp; used
          for consultation purposes.
        </p>
        <div className="relative">
          <Button
            type="button"
            className="w-full bg-blue-500 text-white hover:bg-blue-400"
            onClick={() => setShowDropdown(!showDropdown)}
            disabled={
              !formik.isValid ||
              !formik.values.name ||
              !formik.values.email ||
              !formik.values.whatsapp
            }
          >
            Choose Submission Method
          </Button>
          {showDropdown && (
            <div className="absolute w-full bg-white border rounded shadow mt-2 z-10">
              <button
                className="w-full text-left px-4 py-2 hover:bg-gray-300 text-blue-900 rounded"
                onClick={handleWhatsAppSubmit}
                disabled={
                  !formik.isValid ||
                  !formik.values.name ||
                  !formik.values.email ||
                  !formik.values.whatsapp
                }
              >
                Submit via WhatsApp
              </button>
              <button
                className="w-full text-left px-4 py-2 hover:bg-gray-300 text-blue-900 rounded"
                onClick={handleEmailSubmit}
                disabled={
                  !formik.isValid ||
                  !formik.values.name ||
                  !formik.values.email ||
                  !formik.values.whatsapp
                }
              >
                Submit via Email
              </button>
              <button
                className="w-full text-left px-4 py-2 hover:bg-gray-300 text-blue-900 rounded"
                onClick={handleCallSubmit}
              >
                Submit via Call
              </button>
            </div>
          )}
        </div>
      </form>
      <Button
        type="button"
        className="mt-4 w-full bg-gray-300 text-gray-700 hover:bg-gray-400"
        onClick={onGoBack}
      >
        Go Back to Edit
      </Button>
    </div>
  );
};
