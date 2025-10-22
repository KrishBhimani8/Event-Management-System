import React, { useState } from "react";

const EventCommentBox = ({ eventTitle, questionsWithReplies, setQuestionsWithReplies, onClose }) => {
    const [tempReplies, setTempReplies] = useState({});

    const handleReply = (index) => {
    const updated = { ...questionsWithReplies };
    updated[eventTitle][index].reply = tempReplies[index] || "";
    setQuestionsWithReplies(updated);
    localStorage.setItem("eventQuestionsWithReplies", JSON.stringify(updated));

    setTempReplies({ ...tempReplies, [index]: "" }); // Clear input
    };

    return (
        <div className="fixed top-0 right-0 h-full w-96 bg-white shadow-lg border-l border-gray-300 p-4 z-50 overflow-y-auto">
        <div className="flex justify-between items-center mb-4">
        <h2 className="text-lg font-bold">Comments – {eventTitle}</h2>
        <button
            onClick={onClose}
            className="text-red-500 font-bold text-xl"
        >💬
        </button>
        </div>

        <div className="space-y-4">
            {(questionsWithReplies[eventTitle] || []).map((qa, index) => (
            <div key={index} className="bg-gray-100 p-3 rounded">
            <p className="text-gray-800 font-medium">Q: {qa.question}</p>
            {qa.reply ? (
                <p className="text-green-600 mt-1">A: {qa.reply}</p>
                ) : (
                <div className="mt-2 flex gap-2">
                <input
                    type="text"
                    placeholder="Reply here..."
                    className="flex-1 border px-2 py-1 rounded"
                    value={tempReplies[index] || ""}
                    onChange={(e) =>
                    setTempReplies({ ...tempReplies, [index]: e.target.value })
                }
                />
                <button
                    onClick={() => handleReply(index)}
                    className="bg-blue-500 text-white px-3 py-1 rounded"
                >
                    Reply
                </button>
                </div>
            )}
            </div>
        ))}
        </div>
    </div>
    );
};

export default EventCommentBox;
