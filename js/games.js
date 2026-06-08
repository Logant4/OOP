const gameArea = document.querySelector('#game-area');
const completedCounter = document.querySelector('#games-completed');
const totalCorrectCounter = document.querySelector('#total-correct');
const streakCounter = document.querySelector('#current-streak');
const resetButton = document.querySelector('#reset-games');

const terms = ['Class', 'Object', 'Attribute', 'Method', 'Constructor', 'Encapsulation', 'Inheritance', 'Polymorphism'];

const terminologyScenarios = [
  { prompt: 'A blueprint that defines the attributes and methods shared by a group of objects.', answer: 'Class', explanation: 'A class is a template or blueprint used to create objects.' },
  { prompt: 'An instance created from a class, such as student1 being created from Student.', answer: 'Object', explanation: 'An object is one specific instance of a class.' },
  { prompt: 'Data stored inside an object, such as health, name, balance, or speed.', answer: 'Attribute', explanation: 'Attributes store the state/data of an object.' },
  { prompt: 'A procedure or function that belongs to a class and describes object behaviour.', answer: 'Method', explanation: 'Methods are behaviours/actions belonging to a class.' },
  { prompt: 'A special method that runs when an object is created and sets initial values.', answer: 'Constructor', explanation: 'Constructors initialise new objects.' },
  { prompt: 'Keeping data and related methods together while controlling access to private data.', answer: 'Encapsulation', explanation: 'Encapsulation combines data and methods and restricts direct access where needed.' },
  { prompt: 'A subclass reusing attributes and methods from a superclass.', answer: 'Inheritance', explanation: 'Inheritance lets a child/subclass reuse and extend a parent/superclass.' },
  { prompt: 'The same method call causing different behaviour depending on the object type.', answer: 'Polymorphism', explanation: 'Polymorphism means one interface can produce different behaviours.' },
  { prompt: 'A Cat class and Dog class both have makeSound(), but each outputs something different.', answer: 'Polymorphism', explanation: 'The same method name is implemented differently by different classes.' },
  { prompt: 'SavingsAccount extends BankAccount and automatically gains deposit() and withdraw().', answer: 'Inheritance', explanation: 'SavingsAccount inherits features from BankAccount.' },
  { prompt: 'The value __balance is changed only through deposit() and withdraw().', answer: 'Encapsulation', explanation: 'Private data is protected and accessed through public methods.' },
  { prompt: 'Player("Asha", 100) creates a new player with name and health already set.', answer: 'Constructor', explanation: 'A constructor receives values when the object is instantiated.' },
  { prompt: 'car1 = Car("Tesla") creates one specific car from the Car template.', answer: 'Object', explanation: 'car1 is a particular object/instance.' },
  { prompt: 'speed = 30 stores information about the state of a Vehicle object.', answer: 'Attribute', explanation: 'speed is data stored by the object.' },
  { prompt: 'accelerate() changes the speed of a Vehicle object.', answer: 'Method', explanation: 'accelerate() is an action/behaviour.' },
  { prompt: 'The Student design says every student will have name, yearGroup and calculateGrade().', answer: 'Class', explanation: 'The class defines what all Student objects contain and can do.' }
];

const builderScenarios = [
  { title: 'Player', context: 'A game needs a Player class.', items: { name: 'attribute', health: 'attribute', takeDamage: 'method', heal: 'method', score: 'attribute', screenSize: 'irrelevant' } },
  { title: 'BankAccount', context: 'A banking app needs a BankAccount class.', items: { accountNumber: 'attribute', balance: 'attribute', deposit: 'method', withdraw: 'method', sortAccounts: 'irrelevant', ownerName: 'attribute' } },
  { title: 'Student', context: 'A school system needs a Student class.', items: { studentId: 'attribute', name: 'attribute', attendance: 'attribute', updateAttendance: 'method', calculateAverageGrade: 'method', printAllStudents: 'irrelevant' } },
  { title: 'Car', context: 'A vehicle simulation needs a Car class.', items: { registration: 'attribute', speed: 'attribute', fuelLevel: 'attribute', accelerate: 'method', brake: 'method', roadMap: 'irrelevant' } },
  { title: 'LibraryBook', context: 'A library system tracks books.', items: { title: 'attribute', author: 'attribute', isOnLoan: 'attribute', borrowBook: 'method', returnBook: 'method', libraryOpeningTimes: 'irrelevant' } },
  { title: 'Enemy', context: 'A platform game needs enemies.', items: { enemyType: 'attribute', health: 'attribute', damage: 'attribute', attack: 'method', move: 'method', playerUsername: 'irrelevant' } },
  { title: 'Ticket', context: 'A cinema booking system needs tickets.', items: { seatNumber: 'attribute', filmTitle: 'attribute', price: 'attribute', applyDiscount: 'method', printTicket: 'method', projectorSettings: 'irrelevant' } },
  { title: 'SmartLight', context: 'A smart home app controls lights.', items: { brightness: 'attribute', colour: 'attribute', isOn: 'attribute', turnOn: 'method', dim: 'method', housePostcode: 'irrelevant' } },
  { title: 'Pet', context: 'A vet system stores pets.', items: { petName: 'attribute', species: 'attribute', age: 'attribute', updateWeight: 'method', bookAppointment: 'method', vetSalary: 'irrelevant' } },
  { title: 'Order', context: 'An online shop tracks orders.', items: { orderId: 'attribute', totalCost: 'attribute', status: 'attribute', dispatch: 'method', cancel: 'method', warehouseList: 'irrelevant' } },
  { title: 'QuizQuestion', context: 'A revision app stores questions.', items: { questionText: 'attribute', correctAnswer: 'attribute', topic: 'attribute', checkAnswer: 'method', awardMark: 'method', allUsers: 'irrelevant' } },
  { title: 'Train', context: 'A transport app tracks trains.', items: { trainId: 'attribute', currentSpeed: 'attribute', destination: 'attribute', updateLocation: 'method', calculateDelay: 'method', nationalTimetable: 'irrelevant' } }
];

const predictionScenarios = [
  { code: 'class Counter:\n    def __init__(self):\n        self.value = 0\n\n    def increase(self):\n        self.value += 1\n\nc = Counter()\nc.increase()\nc.increase()\nprint(c.value)', options: ['0', '1', '2', 'Error'], answer: '2', explanation: 'increase() runs twice, so value changes from 0 to 2.' },
  { code: 'class Dog:\n    def __init__(self, name):\n        self.name = name\n\n    def speak(self):\n        return self.name + " says woof"\n\nd = Dog("Milo")\nprint(d.speak())', options: ['Dog says woof', 'Milo says woof', 'name says woof', 'Error'], answer: 'Milo says woof', explanation: 'The constructor stores Milo in self.name.' },
  { code: 'class BankAccount:\n    def __init__(self, balance):\n        self.balance = balance\n\n    def deposit(self, amount):\n        self.balance += amount\n\naccount = BankAccount(50)\naccount.deposit(25)\nprint(account.balance)', options: ['25', '50', '75', 'Error'], answer: '75', explanation: 'The account starts with 50 and deposit adds 25.' },
  { code: 'class Animal:\n    def speak(self):\n        return "sound"\n\nclass Cat(Animal):\n    def speak(self):\n        return "meow"\n\npet = Cat()\nprint(pet.speak())', options: ['sound', 'meow', 'Animal', 'Error'], answer: 'meow', explanation: 'Cat overrides speak(), so its version runs.' },
  { code: 'class Student:\n    def __init__(self, name, mark):\n        self.name = name\n        self.mark = mark\n\ns = Student("Leah", 82)\nprint(s.name)', options: ['Student', 'Leah', '82', 'Error'], answer: 'Leah', explanation: 's.name stores the first constructor argument.' },
  { code: 'class Rectangle:\n    def __init__(self, width, height):\n        self.width = width\n        self.height = height\n\n    def area(self):\n        return self.width * self.height\n\nr = Rectangle(4, 5)\nprint(r.area())', options: ['9', '20', '45', 'Error'], answer: '20', explanation: 'area() returns 4 multiplied by 5.' },
  { code: 'class Vehicle:\n    def move(self):\n        return "moving"\n\nclass Bike(Vehicle):\n    pass\n\nb = Bike()\nprint(b.move())', options: ['moving', 'Bike', 'pass', 'Error'], answer: 'moving', explanation: 'Bike inherits move() from Vehicle.' },
  { code: 'class Score:\n    def __init__(self):\n        self.points = 10\n\n    def double(self):\n        self.points = self.points * 2\n\ns = Score()\ns.double()\nprint(s.points)', options: ['10', '12', '20', 'Error'], answer: '20', explanation: 'double() multiplies the points by 2.' },
  { code: 'class Light:\n    def __init__(self):\n        self.on = False\n\n    def switchOn(self):\n        self.on = True\n\nl = Light()\nl.switchOn()\nprint(l.on)', options: ['False', 'True', 'switchOn', 'Error'], answer: 'True', explanation: 'switchOn() changes the attribute from False to True.' },
  { code: 'class User:\n    def __init__(self, username):\n        self.username = username\n\nu1 = User("sam")\nu2 = User("kai")\nprint(u2.username)', options: ['sam', 'kai', 'username', 'Error'], answer: 'kai', explanation: 'u2 is a separate object with its own username.' },
  { code: 'class Product:\n    def __init__(self, price):\n        self.price = price\n\n    def reduce(self):\n        self.price -= 5\n\np = Product(30)\np.reduce()\np.reduce()\nprint(p.price)', options: ['20', '25', '30', 'Error'], answer: '20', explanation: 'The price is reduced by 5 twice.' },
  { code: 'class Parent:\n    def message(self):\n        return "parent"\n\nclass Child(Parent):\n    def message(self):\n        return "child"\n\nobj = Child()\nprint(obj.message())', options: ['parent', 'child', 'ParentChild', 'Error'], answer: 'child', explanation: 'The child class overrides the parent method.' }
];

const dragScenarios = [
  { title: 'Bank account refactor', procedural: ['balance', 'account_holder', 'deposit(amount)', 'withdraw(amount)', 'interest_rate', 'format_currency(value)', 'sort_all_accounts()'], answers: { attributes: ['balance', 'account_holder', 'interest_rate'], methods: ['deposit(amount)', 'withdraw(amount)'], constructor: ['balance', 'account_holder'], outside: ['format_currency(value)', 'sort_all_accounts()'] } },
  { title: 'Player refactor', procedural: ['player_name', 'health', 'score', 'take_damage(amount)', 'heal(amount)', 'load_level_data()', 'draw_background()'], answers: { attributes: ['player_name', 'health', 'score'], methods: ['take_damage(amount)', 'heal(amount)'], constructor: ['player_name', 'health'], outside: ['load_level_data()', 'draw_background()'] } },
  { title: 'Student refactor', procedural: ['student_id', 'student_name', 'marks', 'add_mark(mark)', 'calculate_average()', 'print_school_report()', 'school_name'], answers: { attributes: ['student_id', 'student_name', 'marks'], methods: ['add_mark(mark)', 'calculate_average()'], constructor: ['student_id', 'student_name'], outside: ['print_school_report()', 'school_name'] } },
  { title: 'Car refactor', procedural: ['registration', 'speed', 'fuel', 'accelerate()', 'brake()', 'calculate_route()', 'traffic_data'], answers: { attributes: ['registration', 'speed', 'fuel'], methods: ['accelerate()', 'brake()'], constructor: ['registration', 'fuel'], outside: ['calculate_route()', 'traffic_data'] } },
  { title: 'Library book refactor', procedural: ['title', 'author', 'is_on_loan', 'borrow()', 'return_book()', 'print_library_map()', 'library_address'], answers: { attributes: ['title', 'author', 'is_on_loan'], methods: ['borrow()', 'return_book()'], constructor: ['title', 'author'], outside: ['print_library_map()', 'library_address'] } },
  { title: 'Smart thermostat refactor', procedural: ['target_temperature', 'current_temperature', 'is_heating', 'set_temperature(value)', 'turn_off()', 'weather_forecast', 'connect_to_wifi()'], answers: { attributes: ['target_temperature', 'current_temperature', 'is_heating'], methods: ['set_temperature(value)', 'turn_off()'], constructor: ['target_temperature'], outside: ['weather_forecast', 'connect_to_wifi()'] } },
  { title: 'Quiz question refactor', procedural: ['question_text', 'correct_answer', 'topic', 'check_answer(response)', 'show_hint()', 'save_all_scores()', 'user_database'], answers: { attributes: ['question_text', 'correct_answer', 'topic'], methods: ['check_answer(response)', 'show_hint()'], constructor: ['question_text', 'correct_answer'], outside: ['save_all_scores()', 'user_database'] } },
  { title: 'Order refactor', procedural: ['order_id', 'items', 'status', 'calculate_total()', 'cancel_order()', 'company_tax_rate', 'print_daily_sales()'], answers: { attributes: ['order_id', 'items', 'status'], methods: ['calculate_total()', 'cancel_order()'], constructor: ['order_id', 'items'], outside: ['company_tax_rate', 'print_daily_sales()'] } },
  { title: 'Pet refactor', procedural: ['pet_name', 'species', 'weight', 'update_weight(value)', 'book_vet_visit()', 'vet_opening_hours', 'email_all_customers()'], answers: { attributes: ['pet_name', 'species', 'weight'], methods: ['update_weight(value)', 'book_vet_visit()'], constructor: ['pet_name', 'species'], outside: ['vet_opening_hours', 'email_all_customers()'] } },
  { title: 'Enemy refactor', procedural: ['enemy_type', 'health', 'damage', 'attack()', 'move()', 'load_sprite_sheet()', 'music_volume'], answers: { attributes: ['enemy_type', 'health', 'damage'], methods: ['attack()', 'move()'], constructor: ['enemy_type', 'health'], outside: ['load_sprite_sheet()', 'music_volume'] } },
  { title: 'Flight refactor', procedural: ['flight_number', 'destination', 'departure_time', 'delay(minutes)', 'update_gate(gate)', 'airport_map', 'list_all_flights()'], answers: { attributes: ['flight_number', 'destination', 'departure_time'], methods: ['delay(minutes)', 'update_gate(gate)'], constructor: ['flight_number', 'destination'], outside: ['airport_map', 'list_all_flights()'] } },
  { title: 'Streaming episode refactor', procedural: ['title', 'duration', 'watch_progress', 'play()', 'pause()', 'platform_subscription_fee', 'recommend_next_show()'], answers: { attributes: ['title', 'duration', 'watch_progress'], methods: ['play()', 'pause()'], constructor: ['title', 'duration'], outside: ['platform_subscription_fee', 'recommend_next_show()'] } }
];

const state = JSON.parse(localStorage.getItem('oopGameState') || '{}');
state.completedGames ||= [];
state.totalCorrect ||= 0;
state.streak ||= 0;
state.seen ||= {};

function saveState() { localStorage.setItem('oopGameState', JSON.stringify(state)); }
function updateProgress() {
  completedCounter.textContent = state.completedGames.length;
  totalCorrectCounter.textContent = state.totalCorrect;
  streakCounter.textContent = state.streak;
  saveState();
}
function markComplete(gameName) {
  if (!state.completedGames.includes(gameName)) state.completedGames.push(gameName);
  state.totalCorrect += 1;
  state.streak += 1;
  updateProgress();
}
function markMiss() { state.streak = 0; updateProgress(); }
function resetProgress() { localStorage.removeItem('oopGameState'); location.reload(); }
function shuffle(array) { return [...array].sort(() => Math.random() - 0.5); }
function escapeHtml(text) {
  return String(text).replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;').replaceAll("'", '&#039;');
}
function getScenario(gameName, pool) {
  state.seen[gameName] ||= [];
  if (state.seen[gameName].length >= pool.length) state.seen[gameName] = [];
  const available = pool.map((_, index) => index).filter(index => !state.seen[gameName].includes(index));
  const chosenIndex = available[Math.floor(Math.random() * available.length)];
  state.seen[gameName].push(chosenIndex);
  saveState();
  return { ...pool[chosenIndex], roundNumber: state.seen[gameName].length, totalRounds: pool.length };
}
function showGame(title, html) {
  gameArea.classList.remove('hidden');
  gameArea.innerHTML = `<div class="game-title-row"><h2>${title}</h2><button class="secondary-button" id="new-round">New random round</button></div>${html}`;
  gameArea.scrollIntoView({ behavior: 'smooth', block: 'start' });
}
function optionsHtml(options, name) {
  return options.map(option => `<label class="option-label"><input type="radio" name="${name}" value="${escapeHtml(option)}"> ${escapeHtml(option)}</label>`).join('');
}
function feedback(score, total, explanation, completeName) {
  const box = document.querySelector('#game-feedback');
  box.classList.remove('hidden');
  box.innerHTML = `<p><strong>Score:</strong> ${score} / ${total}</p><p>${explanation}</p>`;
  if (score === total) {
    box.innerHTML += '<p class="correct">Round cleared. Streak increased.</p>';
    markComplete(completeName);
  } else {
    box.innerHTML += '<p class="incorrect">Not quite. Streak reset, but you can try another round.</p>';
    markMiss();
  }
}

function startTerminology() {
  const scenario = getScenario('terminology', terminologyScenarios);
  const opts = shuffle(terms);
  showGame('Terminology Quest', `
    <p class="round-label">Round ${scenario.roundNumber} / ${scenario.totalRounds} before this game pool resets.</p>
    <div class="question-card"><p><strong>Which concept is being described?</strong></p><p>${escapeHtml(scenario.prompt)}</p></div>
    ${optionsHtml(opts, 'term')}
    <button class="primary-button" id="check-term">Check answer</button>
    <div id="game-feedback" class="feedback-box hidden"></div>
  `);
  document.querySelector('#new-round').addEventListener('click', startTerminology);
  document.querySelector('#check-term').addEventListener('click', () => {
    const selected = gameArea.querySelector('input[name="term"]:checked');
    const score = selected && selected.value === scenario.answer ? 1 : 0;
    feedback(score, 1, scenario.explanation, 'terminology');
  });
}

function startClassBuilder() {
  const scenario = getScenario('class-builder', builderScenarios);
  const categories = ['attribute', 'method', 'irrelevant'];
  const items = shuffle(Object.keys(scenario.items));
  showGame('Build a Class', `
    <p class="round-label">Round ${scenario.roundNumber} / ${scenario.totalRounds} before this game pool resets.</p>
    <p>${escapeHtml(scenario.context)}</p>
    <p>For each item, choose the best category.</p>
    ${items.map(item => `<div class="question-card"><p><strong>${escapeHtml(item)}</strong></p>${categories.map(cat => `<label class="option-label"><input type="radio" name="${escapeHtml(item)}" value="${cat}"> ${cat}</label>`).join('')}</div>`).join('')}
    <button class="primary-button" id="check-builder">Check answers</button>
    <div id="game-feedback" class="feedback-box hidden"></div>
  `);
  document.querySelector('#new-round').addEventListener('click', startClassBuilder);
  document.querySelector('#check-builder').addEventListener('click', () => {
    let score = 0;
    Object.entries(scenario.items).forEach(([item, answer]) => {
      const selected = gameArea.querySelector(`input[name="${CSS.escape(item)}"]:checked`);
      if (selected && selected.value === answer) score++;
    });
    feedback(score, Object.keys(scenario.items).length, 'Attributes are data stored by the object. Methods are behaviours. Irrelevant items may belong elsewhere in the wider program.', 'class-builder');
  });
}

function startPrediction() {
  const scenario = getScenario('prediction', predictionScenarios);
  showGame('Code Prediction', `
    <p class="round-label">Round ${scenario.roundNumber} / ${scenario.totalRounds} before this game pool resets.</p>
    <pre class="code-block"><code>${escapeHtml(scenario.code)}</code></pre>
    ${optionsHtml(shuffle(scenario.options), 'prediction')}
    <button class="primary-button" id="check-prediction">Check answer</button>
    <div id="game-feedback" class="feedback-box hidden"></div>
  `);
  document.querySelector('#new-round').addEventListener('click', startPrediction);
  document.querySelector('#check-prediction').addEventListener('click', () => {
    const selected = gameArea.querySelector('input[name="prediction"]:checked');
    const score = selected && selected.value === scenario.answer ? 1 : 0;
    feedback(score, 1, scenario.explanation, 'prediction');
  });
}

function createDropZone(key, title) {
  return `<div class="drop-zone" data-zone="${key}"><h4>${title}</h4><p class="drop-hint">Drop cards here</p></div>`;
}
function startDragRefactor() {
  const scenario = getScenario('drag-refactor', dragScenarios);
  showGame('Refactor Sorter', `
    <p class="round-label">Round ${scenario.roundNumber} / ${scenario.totalRounds} before this game pool resets.</p>
    <p><strong>${escapeHtml(scenario.title)}</strong></p>
    <p>Drag each procedural item into the best OOP design area. Some constructor items will also be attributes, but put them in <strong>Constructor data</strong> if they should be supplied when the object is first created.</p>
    <div class="drag-layout">
      <div class="drag-bank" aria-label="Cards to sort">
        <h4>Procedural code items</h4>
        ${shuffle(scenario.procedural).map(item => `<div class="drag-card" draggable="true" data-item="${escapeHtml(item)}">${escapeHtml(item)}</div>`).join('')}
      </div>
      <div class="drop-grid">
        ${createDropZone('constructor', 'Constructor data')}
        ${createDropZone('attributes', 'Attributes')}
        ${createDropZone('methods', 'Methods')}
        ${createDropZone('outside', 'Outside this class')}
      </div>
    </div>
    <button class="primary-button" id="check-drag">Check design</button>
    <div id="game-feedback" class="feedback-box hidden"></div>
  `);
  document.querySelector('#new-round').addEventListener('click', startDragRefactor);

  let dragged = null;
  gameArea.querySelectorAll('.drag-card').forEach(card => {
    card.addEventListener('dragstart', () => { dragged = card; card.classList.add('dragging'); });
    card.addEventListener('dragend', () => { dragged = null; card.classList.remove('dragging'); });
  });
  gameArea.querySelectorAll('.drop-zone, .drag-bank').forEach(zone => {
    zone.addEventListener('dragover', event => event.preventDefault());
    zone.addEventListener('drop', event => {
      event.preventDefault();
      if (dragged) zone.appendChild(dragged);
    });
  });

  document.querySelector('#check-drag').addEventListener('click', () => {
    let score = 0;
    let total = 0;
    Object.entries(scenario.answers).forEach(([zone, correctItems]) => {
      total += correctItems.length;
      const dropped = [...gameArea.querySelectorAll(`[data-zone="${zone}"] .drag-card`)].map(card => card.dataset.item);
      correctItems.forEach(item => { if (dropped.includes(item)) score++; });
    });
    feedback(score, total, 'This activity is constrained so it can be marked, but in real refactoring there may be more than one reasonable OOP design.', 'drag-refactor');
  });
}

document.querySelectorAll('[data-game]').forEach(button => {
  button.addEventListener('click', () => {
    const game = button.dataset.game;
    if (game === 'terminology') startTerminology();
    if (game === 'class-builder') startClassBuilder();
    if (game === 'prediction') startPrediction();
    if (game === 'drag-refactor') startDragRefactor();
  });
});
resetButton.addEventListener('click', resetProgress);
updateProgress();
