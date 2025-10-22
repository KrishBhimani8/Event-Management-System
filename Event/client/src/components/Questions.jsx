
const Questions = ({ questionInput, setQuestionInput, onSubmit }) => {
  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(); // calls `handleQuestionSubmit` from parent
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="w-full mt-4 items-center flex w-full max-w-4xl"
    >
      <input
        type="text"
        className="w-full p-2 border rounded bg-white text-black"
        placeholder="Ask your questions here..."
        value={questionInput}
        onChange={(e) => setQuestionInput(e.target.value)}
      />
      <button
        type="submit"
        className="ml-2 p-1 text-blue-500 text-xl bg-white"
      >
        🚀
      </button>
    </form>
  );
};

export default Questions;
