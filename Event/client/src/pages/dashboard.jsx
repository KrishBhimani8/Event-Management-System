import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import FeedbackForm from "../components/Feedback";
import Questions from "../components/Questions";
import EventCommentBox from "../components/EventCommentBox";


const events = [
  {
    title: "AI and ML",
    class:"Seminar hall",
    date: "2024-03-22",
    location: "VP, Mumbai",
    tags: ["AI", "ML", "FUN-EVENT"],
    description: "Learn AI - ML with Fun. Get goodies for everyone attending the event.",
    image: "https://cdn-icons-png.flaticon.com/128/18337/18337835.png",
  },
  {
    title: "Github  Workshop",
    class:"V201",
    date: "2024-04-05",
    location: "VP, MUMBAI",
    tags: ["git"],
    description: "Learn basics to intermediate level of Github",
    image: "https://cdn-icons-png.flaticon.com/128/2111/2111432.png",
  },
];

const Dashboard = () => {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    const user = localStorage.getItem("userInfo");
    if (!user) {
      navigate("/log-in");
    }
  }, [navigate]);

  const logoutHandler = () => {
    localStorage.clear();
    alert("Logged out successfully");
    navigate("/log-in");
  };

  const filteredEvents = events.filter((event) =>
    event.title.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const [questionInput, setQuestionInput] = useState("");
  const [showFeedback, setShowFeedback] = useState(false);
  const [feedbackData, setFeedbackData, eventFeedback ] = useState({
    rating: "",
    liked: "",
    improvement: "",
    suggestion:"",
    recommend:"",
  });
  
const handleFeedbackSubmit = () => {
    console.log("Feedback submitted:", feedbackData);
    const existingFeedback = JSON.parse(localStorage.getItem(eventFeedback)) || []
    const updatedFeedback = [...existingFeedback,feedbackData]
    localStorage.setItem("eventFeedback" , JSON.stringify(updatedFeedback));
    setShowFeedback(false);
    alert("Feedback submitted successfully");
  };

const handleQuestionSubmit = () => {
    if (!questionInput.trim()) {
      alert("Please enter a question before submitting.");
      return;
    }
const existingQuestions = JSON.parse(localStorage.getItem("eventQuestions")) || [];
    const updatedQuestions = [...existingQuestions,{ question: questionInput, timestamp: new Date().toISOString() },];
    localStorage.setItem("eventQuestions", JSON.stringify(updatedQuestions));
    setQuestionInput("");
    alert("Question sent successfully!");
  };

  const [registeredEvents, setregisteredEvents, eventTitle] = useState(() => {
    return JSON.parse(localStorage.getItem("registeredEvents")) || [];
  });

  const handleRegister = (eventTitle) => {
    if(registeredEvents.includes(eventTitle)) return;

    const updatedregisteredEvents = [...registeredEvents,eventTitle];
    setregisteredEvents(updatedregisteredEvents);
    localStorage.setItem("registeredEvents",JSON.stringify(updatedregisteredEvents));
    alert("Registration successful");
  };

  const [activeEventTitle, setActiveEventTitle] = useState(null);
  const [questionsWithReplies, setQuestionsWithReplies] = useState(() => {
  return JSON.parse(localStorage.getItem("eventQuestionsWithReplies")) || {};
});

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col">
      {/* Top Navbar */}
      <nav className="w-full bg-white shadow-md px-6 py-4 flex items-center justify-between left-0 top-0 z-50">
        <h1 className="text-2xl font-bold text-blue-700">Dashboard</h1>
        <button
          onClick={logoutHandler}
          className="px-4 py-2 bg-red-500 text-white rounded-full hover:bg-red-600 transition"
        >
          Logout
        </button>
      </nav>

      {/* Search Bar */}
      <div className="w-full flex justify-center px-6 mt-6">
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Search events..."
          className="w-full max-w-8xl px-4 py-3 text-gray-800 bg-white border border-gray-300 rounded-full shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>

      {/* Events Section */}
      <div className="w-full max-w-8xl px-6 mt-10 flex flex-col gap-5 items-center">
        {filteredEvents.length > 0 ? (
          filteredEvents.map((event, idx) => (
            <div
              key={idx}
              className="bg-white w-full max-w-8xl p-6 rounded-2xl shadow-md flex flex-col sm:flex-row gap-8 items-start"
            >

              {/* Event Image */}
              <img
                src={event.image}
                alt={event.title}
                className="w-40 h-45 rounded-full object-cover"
              />

              {/* Event Content */}
              <div className="flex-1">
                <h2 className="text-2xl font-semibold text-gray-900">{event.title}</h2>
                <p className="text-sm text-gray-500 mt-1">
                  {event.date}- {event.location} - {event.class}
                  {/* {new Date(event.date).toISOString()} - {event.location} - {event.class} */}
                </p>

                {/* Tags */}
                <div className="flex flex-wrap gap-2 mt-2">
                  {event.tags.map((tag, i) => (
                    <span
                      key={i}
                      className="bg-gray-200 text-gray-800 px-3 py-1 rounded-full text-sm"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Description */}
                <p className="text-gray-800 mt-2">{event.description}</p>

                {/* Feedback and Query */}
                <div className="flex items-center gap-4 mt-4">
                <button
                className={`px-4 py-2 rounded ${
                  registeredEvents.includes(event.title)
                    ? "bg-gray-400 cursor-not-allowed"
                    : "bg-green-500 hover:bg-green-600"
                } text-white`}
                disabled={registeredEvents.includes(event.title)}
                onClick={() => handleRegister(event.title)}
              >
                {registeredEvents.includes(event.title) ? "Registered" : "Register"}
              </button>

                  <button
                  className="px-4 py-2 bg-blue-500 text-white rounded"
                  onClick={() => {
                    setFeedbackData({
                      rating: "",
                      liked: "",
                      improvement: "",
                      suggestion: "",
                      recommend: "",
                    });
                    setShowFeedback(true);
                  }}
                >
                  Feedback Form
                </button>
      {showFeedback && (
        <FeedbackForm
          onClose={() => setShowFeedback(false)}
          onSubmit={handleFeedbackSubmit}
          feedbackData={feedbackData}
          setFeedbackData={setFeedbackData}
        />
      )}
                </div>
                <button
                onClick={() => setActiveEventTitle(event.title)}
                className="flex items-center gap-2 text-blue-600 hover:underline"
                >
                View Comments
                </button>
                {activeEventTitle && (
                <EventCommentBox
                eventTitle={activeEventTitle}
                questionsWithReplies={questionsWithReplies}
                setQuestionsWithReplies={setQuestionsWithReplies}
                onClose={() => setActiveEventTitle(null)}
                />
                )}

                {/* Ask a question */}
            <div className="mt-4 w-full max-w-4xl">
            <Questions
              questionInput={questionInput}
              setQuestionInput={setQuestionInput}
              onSubmit={handleQuestionSubmit}
            />
          </div>
              </div>
            </div>
          ))
        ) : (
          <p className="text-gray-500 text-center">No events found.</p>
        )}
      </div>
    </div>
  );
};
export default Dashboard;
