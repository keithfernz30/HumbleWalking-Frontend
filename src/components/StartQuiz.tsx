import * as React from "react";
import { motion } from "framer-motion"; // Import framer-motion
import { Button } from "./ui/button_quiz";
import { QuizSummary } from "./QuizSummary";
import Header from "./Header";
import Footer from "./Footer";
import ContactPage from "./ContactPage_quiz";

const PEXELS_API_KEY =
  "SaSmcXK6iEYSeeoObuHt5dPv28U2MPB3YfMhOAxPtMpL0QIZt7aySjn9";
const PEXELS_BASE_URL = "https://api.pexels.com/v1";

const getRandomPexelsImage = async (
  query: string = "university study Abroad"
) => {
  try {
    const response = await fetch(
      `${PEXELS_BASE_URL}/search?query=${query}&per_page=39`,
      {
        headers: {
          Authorization: PEXELS_API_KEY,
        },
      }
    );
    const data = await response.json();
    const photos = data.photos || [];
    if (photos.length > 0) {
      const randomIndex = Math.floor(Math.random() * photos.length);
      return photos[randomIndex]?.src?.original || null;
    }
    return null;
  } catch (error) {
    console.error("Error fetching random Pexels image:", error);
    return null;
  }
};
function SummaryChart({
  questions,
  answers,
}: {
  questions: { question: string; options: string[] }[];
  answers: Record<number, string>;
}) {
  // Count how many questions were answered and skipped
  const total = questions.length;
  const answered = Object.values(answers).filter(
    (a) => a && a.trim() !== ""
  ).length;
  const skipped = Object.values(answers).filter((a) => a === "").length;

  // Show a simple bar and counts
  return (
    <div className="flex flex-col items-center">
      {/* Progress bar: blue for answered, yellow for skipped */}
      <div className="flex w-full max-w-xs h-6 rounded overflow-hidden border border-gray-300">
        <div
          className="bg-blue-500"
          style={{ width: `${(answered / total) * 100}%` }}
          title={`Answered: ${answered}`}
        />
        <div
          className="bg-yellow-400"
          style={{ width: `${(skipped / total) * 100}%` }}
          title={`Skipped: ${skipped}`}
        />
      </div>
      {/* Show numbers below the bar */}
      <div className="flex justify-between w-full max-w-xs mt-2 text-xs">
        <span className="text-blue-600">Answered: {answered}</span>
        <span className="text-yellow-600">Skipped: {skipped}</span>
      </div>
    </div>
  );
}

const questions = [
  {
    question: "What level of education do you want to pursue abroad?",
    options: ["Bachelor's", "Master's", "PhD", "Diploma", "Still deciding"],
  },
  {
    question: "What's your preferred field of study?",
    options: [
      "Engineering/Tech",
      "Business/Management",
      "Health & Medicine",
      "Humanities/Arts",
      "Research/Science",
      "Other",
    ],
  },
  {
    question: "Do you have a preferred intake?",
    options: ["Fall", "Spring", "Not Decided Yet"],
  },
  {
    question: "What's your budget range (INR)?",
    options: ["<10 Lakhs", "10-20 Lakhs", "20+ Lakhs"],
  },
  {
    question: "What stage are you currently at in your academic journey?",
    options: [
      "12th grade",
      "Undergraduate",
      "Recently graduated",
      "Postgraduate",
      "Other",
    ],
  },
  {
    question:
      "Which stream/field are you currently studying or graduated from?",
    options: [
      "Engineering/Tech",
      "Commerce/Management",
      "Science/Research",
      "Arts/Humanities",
      "Other",
    ],
  },
  {
    question: "What is your current rate of academic performance so far?",
    options: [
      "Excellent (Above 80%)",
      "Good (65-80%)",
      "Average (50-65%)",
      "Below average",
    ],
  },
  {
    question: "Are you currently enrolled in any test preparation course?",
    options: [
      "IELTS",
      "TOEFL",
      "GRE/GMAT",
      "Some or All of the Above",
      "Not enrolled yet",
      "Not needed",
    ],
  },
  {
    question: "When are you planning to go abroad for study?",
    options: [
      "Within 6 months",
      "In a year",
      "1-2 years later",
      "No fixed timeline",
    ],
  },
  {
    question: "What's your primary motivation to study abroad?",
    options: [
      "Better education quality",
      "Global exposure",
      "Job opportunities",
      "PR & settlement",
      "Peer/Family influence",
      "Research opportunities",
    ],
  },
  {
    question: "How important is research to your study plans?",
    options: ["Very important", "Somewhat important", "Not important"],
  },
  {
    question: "What is your preferred language of instruction?",
    options: ["English", "French", "German", "Other"],
  },
  {
    question: "How important is cultural diversity in your destination?",
    options: ["Very important", "Somewhat important", "Not important"],
  },
  {
    question: "Do you prefer a Western or Asian cultural environment?",
    options: ["Western", "Asian", "No preference"],
  },
  {
    question: "Are you interested in countries with strong public safety?",
    options: ["Yes", "Somewhat", "No preference"],
  },
];

function StartQuiz() {
  const [currentQuestionIndex, setCurrentQuestionIndex] = React.useState(0);
  const [answers, setAnswers] = React.useState<Record<number, string>>({});
  const [, setImageUrl] = React.useState<string | null>(null);
  const [showSummary, setShowSummary] = React.useState(false);
  const [showContact, setShowContact] = React.useState(false);
  const [contactDetails, setContactDetails] = React.useState<
    { name: string; email: string } | undefined
  >(undefined);

  // Remove the effect that always clears quiz state on mount
  // Instead, restore from localStorage if available
  React.useEffect(() => {
    const savedState = localStorage.getItem("quizState");
    if (savedState) {
      const { currentQuestionIndex, answers, showSummary } =
        JSON.parse(savedState);
      setCurrentQuestionIndex(currentQuestionIndex);
      setAnswers(answers);
      setShowSummary(showSummary);
    }
  }, []);

  // Save quiz state to localStorage whenever it changes (optional, or remove if not needed)
  React.useEffect(() => {
    const quizState = { currentQuestionIndex, answers, showSummary };
    localStorage.setItem("quizState", JSON.stringify(quizState));
  }, [currentQuestionIndex, answers, showSummary]);

  React.useEffect(() => {
    const fetchImage = async () => {
      const query = `university study Abroad`;
      const randomImage = await getRandomPexelsImage(query);
      setImageUrl(randomImage);
    };
    fetchImage();
  }, [currentQuestionIndex]);


  const handleRestart = () => {
    setCurrentQuestionIndex(0);
    setAnswers({});
    setShowSummary(false);
    // Remove localStorage.removeItem('quizState'); // Do not clear quiz state here
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleAnswer = (answer: string) => {
    setAnswers((prev) => ({ ...prev, [currentQuestionIndex]: answer }));
    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex((prev) => prev + 1);
    } else {
      setShowContact(true);
    }
  };

  const questionVariants = {
    initial: { opacity: 0, x: -50 },
    animate: { opacity: 1, x: 0 },
    exit: { opacity: 0, x: 50 },
  };

  if (showContact) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-b from-blue-700 to-purple-600">
        <div className="flex flex-1 items-center justify-center w-full h-full">
          <ContactPage
            onSubmit={(details: {
              firstName: string;
              lastName: string;
              email: string;
            }) => {
              setShowContact(false);
              setShowSummary(true);
              setContactDetails({
                name: details.firstName + " " + details.lastName,
                email: details.email,
              });
            }}
          />
        </div>
      </div>
    );
  }

  if (showSummary) {
    return (
      <div className="flex flex-col h-full min-h-screen bg-gradient-to-b from-blue-700 to-purple-600 items-center justify-center">
        <Header />
        <motion.div
          className="mb-7 w-[90vw] flex items-center justify-center bg-white text-gray-900 bg-opacity-90"
          initial="initial"
          animate="animate"
          exit="exit"
          variants={questionVariants}
          transition={{ duration: 0.5 }}
        >
          <div className="bg-white bg-opacity-95 rounded-xl shadow-lg p-8 max-w-2xl w-full border-2 border-blue-400">
            <div className="mt-6">
              <h3 className="text-lg font-semibold mb-2 text-center">
                Your Answer Overview
              </h3>
              <SummaryChart questions={questions} answers={answers} />
            </div>
            <QuizSummary
              questions={questions}
              answers={answers}
              contactDetails={contactDetails}
              onClose={handleRestart}
              onGoBack={() => {
                setShowSummary(false);
                setCurrentQuestionIndex(questions.length - 1);
              }}
            />
            <div className="flex justify-center gap-4 mt-6">
              <Button
                onClick={handleRestart}
                className="bg-blue-600 text-white px-4 py-2 rounded"
              >
                Restart Quiz
              </Button>
            </div>
          </div>
        </motion.div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-b from-blue-700 to-purple-600">
      <motion.div
        className="w-full max-w-md mx-auto bg-[#19223a] text-white rounded-2xl shadow-2xl flex flex-col justify-between min-h-[420px] p-6 sm:p-8 relative"
        initial="initial"
        animate="animate"
        exit="exit"
        variants={questionVariants}
        transition={{ duration: 0.5 }}
      >
        {/* Question Content */}
        <div className="flex-1 flex flex-col justify-center">
          <h2 className="text-2xl sm:text-3xl font-bold mb-4 text-center">
            {questions[currentQuestionIndex].question}
          </h2>
          <div className="flex flex-col gap-3">
            {questions[currentQuestionIndex].options.map((option, index) => {
              const isSelected = answers[currentQuestionIndex] === option;
              return (
                <Button
                  key={index}
                  onClick={() => handleAnswer(option)}
                  className={`w-full py-3 rounded-xl text-lg font-semibold transition-all duration-200
                    ${isSelected ? "bg-blue-600 text-white" : "bg-[#22305a] text-white hover:bg-blue-700"}
                  `}
                >
                  {option}
                </Button>
              );
            })}
          </div>
        </div>
        {/* Progress Bar & Step Indicator */}
        <div className="absolute left-0 right-0 bottom-0 px-6 pb-4">
          <div className="flex items-center justify-between text-sm text-blue-200 mb-1">
            <span>{`Step ${currentQuestionIndex + 1} of ${questions.length}`}</span>
          </div>
          <div className="w-full h-1 bg-[#22305a] rounded-full overflow-hidden">
            <div
              className="h-1 bg-blue-500 rounded-full transition-all duration-300"
              style={{ width: `${((currentQuestionIndex + 1) / questions.length) * 100}%` }}
            />
          </div>
        </div>
      </motion.div>
    </div>
  );
}

export default StartQuiz;
