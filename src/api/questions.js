// Fetch a fresh set of questions and shuffle both question order and answer order.
function shuffle(items) {
  const shuffled = [...items];
  for (let i = shuffled.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
}

function decodeHTML(value) {
  const text = document.createElement("textarea");
  text.innerHTML = value;
  return text.value;
}

export const fetchQuestions = async (category = 9) => {
  const response = await fetch(`https://opentdb.com/api.php?amount=20&category=${category}&difficulty=easy&type=multiple`);
  if (!response.ok) throw new Error("Failed to fetch questions. Please try again.");

  const data = await response.json();
  if (data.response_code !== 0 || !Array.isArray(data.results) || data.results.length === 0) {
    throw new Error("No questions are available for this category right now. Please try another category.");
  }

  const questions = data.results.map((item) => ({
    question: decodeHTML(item.question),
    options: shuffle([...item.incorrect_answers, item.correct_answer].map(decodeHTML)),
    answer: decodeHTML(item.correct_answer),
  }));

  return shuffle(questions);
};