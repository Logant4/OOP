const mcqs = [
  {
    question: 'What is an object?',
    options: ['A blueprint for creating instances', 'An instance of a class', 'A method belonging to a class', 'A private attribute'],
    answer: 'An instance of a class'
  },
  {
    question: 'Which Python method is commonly used as a constructor?',
    options: ['create()', 'new()', '__init__()', 'start()'],
    answer: '__init__()'
  },
  {
    question: 'Which OOP concept allows a subclass to reuse methods from a superclass?',
    options: ['Selection', 'Iteration', 'Inheritance', 'Validation'],
    answer: 'Inheritance'
  },
  {
    question: 'Which best describes encapsulation?',
    options: ['Repeating code many times', 'Keeping data and related methods together while controlling access', 'Converting code into binary', 'Using only global variables'],
    answer: 'Keeping data and related methods together while controlling access'
  },
  {
    question: 'What is polymorphism?',
    options: ['Same method call, different behaviour depending on object', 'One class only having one method', 'A class with no attributes', 'A variable that changes type every line'],
    answer: 'Same method call, different behaviour depending on object'
  }
];

const writtenQuestions = [
  {
    question: 'Explain what is meant by inheritance. [2]',
    scheme: ['1 mark: A subclass/child class inherits from a superclass/parent class.', '1 mark: It can reuse attributes and/or methods from the superclass.']
  },
  {
    question: 'Explain two advantages of encapsulation. [4]',
    scheme: ['1 mark for each valid advantage, such as data hiding, controlled access, improved maintainability, reduced accidental modification.', '1 further mark for each explanation linked to the advantage.']
  },
  {
    question: 'A school uses a Student class. Describe how classes, objects and attributes could be used in this system. [6]',
    scheme: ['Level 3: Accurate use of classes, objects and attributes with clear school-based examples.', 'Level 2: Some correct explanation but may lack detail or examples.', 'Level 1: Basic statements showing limited understanding.']
  }
];

const mcqArea = document.querySelector('#mcq-area');
const feedback = document.querySelector('#mcq-feedback');

function renderMcqs() {
  mcqArea.innerHTML = mcqs.map((mcq, index) => `
    <div class="question-card">
      <h3>Question ${index + 1}</h3>
      <p>${mcq.question}</p>
      ${mcq.options.map(option => `
        <label class="option-label">
          <input type="radio" name="mcq-${index}" value="${option}"> ${option}
        </label>
      `).join('')}
    </div>
  `).join('');
}

function markMcqs() {
  let score = 0;
  const review = mcqs.map((mcq, index) => {
    const selected = document.querySelector(`input[name="mcq-${index}"]:checked`);
    const chosen = selected ? selected.value : 'No answer';
    const correct = chosen === mcq.answer;
    if (correct) score++;
    return `<li><strong>Q${index + 1}:</strong> <span class="${correct ? 'correct' : 'incorrect'}">${correct ? 'Correct' : 'Incorrect'}</span> — correct answer: ${mcq.answer}</li>`;
  }).join('');

  feedback.classList.remove('hidden');
  feedback.innerHTML = `
    <h3>Score: ${score} / ${mcqs.length}</h3>
    <ul>${review}</ul>
  `;
}

function renderWrittenQuestions() {
  const writtenArea = document.querySelector('#written-area');
  writtenArea.innerHTML = writtenQuestions.map((item, index) => `
    <article class="question-card">
      <h3>Written Question ${index + 1}</h3>
      <p>${item.question}</p>
      <textarea placeholder="Write your answer here before revealing the mark scheme..."></textarea>
      <button class="secondary-button reveal-scheme" data-index="${index}">Show Mark Scheme</button>
      <div class="mark-scheme hidden" id="scheme-${index}">
        <h4>Mark scheme / indicative content</h4>
        <ul>${item.scheme.map(point => `<li>${point}</li>`).join('')}</ul>
        <label>Self-assessed mark: <input type="number" min="0" max="6" value="0"></label>
      </div>
    </article>
  `).join('');

  document.querySelectorAll('.reveal-scheme').forEach(button => {
    button.addEventListener('click', () => {
      document.querySelector(`#scheme-${button.dataset.index}`).classList.toggle('hidden');
    });
  });
}

document.querySelector('#submit-mcqs').addEventListener('click', markMcqs);

renderMcqs();
renderWrittenQuestions();
