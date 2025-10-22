import React from "react";

const Feedback = ({ onClose, onSubmit, feedbackData, setFeedbackData }) => {

    return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-white bg-opacity-50">
    <div className="bg-white rounded-lg shadow-lg w-full max-w-md max-h-[90vh] overflow-y-auto p-6">
      <h2 className="text-lg text-black font-semibold mb-4">Event Feedback Form</h2>

      <label className="block mb-2 text-sm text-black font-medium">Rate the event:</label>
      <select
        className="w-full mb-4 border border-gray-300 text-black rounded px-3 py-2 bg-white"
        value={feedbackData.rating}
        onChange={(e) => setFeedbackData({ ...feedbackData, rating: e.target.value })}
      >
        {[1, 2, 3, 4, 5].map((n) => (
          <option key={n} value={n}>{n}</option>
        ))}
      </select>

      <label className="block mb-2 text-sm text-black font-medium">What did you like the most about the event?</label>
      <select
        className="w-full mb-4 border border-gray-300 text-black rounded px-3 py-2 bg-white"
        value={feedbackData.likedMost}
        onChange={(e) => setFeedbackData({ ...feedbackData, likedMost: e.target.value })}
      >
        <option value="--Select--">--Select--</option>
        <option value="Co-operative Flow">Co-operative Flow</option>
        <option value="Speaker">Speaker</option>
        <option value="Content">Content</option>
        <option value="Interaction">Interaction</option>
      </select>

      <label className="block mb-2 text-sm text-black font-medium">What could be improved?</label>
      <select
        className="w-full mb-4 border border-gray-300 text-black rounded px-3 py-2 bg-white"
        value={feedbackData.improvement}
        onChange={(e) => setFeedbackData({ ...feedbackData, improvement: e.target.value })}
      >
        <option value="--Select--">--Select--</option>
        <option value="Practicality">Practicality</option>
        <option value="Timing">Timing</option>
        <option value="Engagement">Engagement</option>
        <option value="Content Depth">Content Depth</option>
      </select>

      <label className="block mb-2 text-sm text-black font-medium">How likely are you to recommend this event to others?</label>
      <select
        className="w-full mb-4 border border-gray-300 text-black rounded px-3 py-2 bg-white"
        value={feedbackData.recommend}
        onChange={(e) => setFeedbackData({ ...feedbackData, recommend: e.target.value })}
      >
        <option value="--Select--">--Select--</option>
        <option value="Likely">Likely</option>
        <option value="Very Likely">Very Likely</option>
        <option value="Maybe">Maybe</option>
        <option value="Not Likely">Not Likely</option>
      </select>

      <label className="block mb-2 text-sm text-black font-medium">
      Any Suggestions about this event
      </label>

      <textarea
        placeholder="Suggest anything about the event..."
        className="w-full h-28 rounded px-3 py-2 border border-gray-300 bg-white text-black"
        value={feedbackData.suggestion}
        onChange={(e) =>
          setFeedbackData({ ...feedbackData, suggestion: e.target.value })
        }
      />

      <div className="flex justify-end space-x-2">
          <button onClick={onClose} className="px-4 py-2 bg-blue-300 text-white rounded">Cancel</button>
          <button onClick={onSubmit} className="px-4 py-2 bg-blue-600 text-white rounded">Submit</button>
        </div>
    </div>
  </div>
    );
};

export default Feedback;