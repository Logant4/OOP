const theoryContent = {
  classes: {
    title: 'Classes',
    definition: 'A class is a blueprint or template used to create objects. It defines the attributes each object should store and the methods each object can use.',
    why: 'Classes help programmers organise related data and behaviour in one place. Instead of writing separate variables and functions for every item in a program, a class lets you create many objects that share the same structure. This reduces repetition and makes larger programs easier to maintain.',
    analogy: 'A class is like a cookie cutter or a house plan. The plan is not the finished house, but it describes how each house should be built.',
    code: `class Student:\n    def __init__(self, name, year_group):\n        self.name = name\n        self.year_group = year_group\n\n    def revise(self):\n        print(self.name + " is revising")`,
    tip: 'OCR wording: a class defines the attributes and methods that its objects will have. Use words such as blueprint, attributes, methods and objects.',
    misconception: 'A class is not a specific item of data. It describes the structure that objects will follow. The object is the actual instance created from the class.',
    checklist: ['Defines attributes', 'Defines methods', 'Used to create objects', 'Helps organise related data and behaviour']
  },
  objects: {
    title: 'Objects',
    definition: 'An object is an instance of a class. When a class is used to create a real item in memory, that item is called an object.',
    why: 'Objects allow a program to model real-world things. Each object can have its own attribute values while still using the same methods defined by the class.',
    analogy: 'If Student is the class, then student1 and student2 are two actual students created from that blueprint. They may have different names or year groups, but they follow the same structure.',
    code: `student1 = Student("Aisha", 12)\nstudent2 = Student("Ben", 12)\n\nstudent1.revise()`,
    tip: 'Students should be able to identify when an object has been instantiated from a class and explain that different objects can store different attribute values.',
    misconception: 'Do not describe an object as the blueprint. The class is the blueprint; the object is the instance.',
    checklist: ['Instance of a class', 'Created from a constructor call', 'Stores its own attribute values', 'Can call methods from its class']
  },
  attributes: {
    title: 'Attributes',
    definition: 'Attributes are data values stored inside an object. They describe the state or properties of that object.',
    why: 'Attributes let each object keep track of its own data. For example, two BankAccount objects can both have a balance attribute, but the values can be different.',
    analogy: 'A student object might have attributes such as name, target_grade and attendance. These are facts about that particular student.',
    code: `class Student:\n    def __init__(self, name, target_grade):\n        self.name = name\n        self.target_grade = target_grade\n\nstudent1 = Student("Aisha", "A")`,
    tip: 'Attributes describe the state of an object. In Python-style code, attributes are often written using self, such as self.name.',
    misconception: 'A parameter passed into a method is not automatically an attribute unless it is stored in the object, usually using self.attribute_name.',
    checklist: ['Stores data', 'Belongs to an object', 'Represents state', 'Can have different values for different objects']
  },
  methods: {
    title: 'Methods',
    definition: 'Methods are procedures or functions that belong to a class. They describe behaviours that an object can perform.',
    why: 'Methods keep behaviour close to the data it uses. This makes programs easier to understand because the actions linked to an object are defined inside the object\'s class.',
    analogy: 'A BankAccount object might have methods such as deposit(), withdraw() and get_balance(). These are actions the account can perform.',
    code: `class BankAccount:\n    def __init__(self):\n        self.balance = 0\n\n    def deposit(self, amount):\n        self.balance += amount`,
    tip: 'Methods usually describe behaviours. In exams, be clear that a method belongs to a class, unlike a standalone function.',
    misconception: 'A method is not just any function. It belongs to a class and is normally called using an object, such as account.deposit(20).',
    checklist: ['Belongs to a class', 'Performs behaviour', 'May use or change attributes', 'Often called on an object']
  },
  constructors: {
    title: 'Constructors',
    definition: 'A constructor is a special method that runs when an object is created. It is commonly used to initialise the object\'s attributes.',
    why: 'Constructors make sure every new object starts with the data it needs. Without a constructor, objects might be created without important starting values.',
    analogy: 'A constructor is like filling in a form when a new student joins a school. The student record is created and given starting details such as name, year group and tutor group.',
    code: `class Student:\n    def __init__(self, name, year_group):\n        self.name = name\n        self.year_group = year_group\n\nstudent1 = Student("Aisha", 12)`,
    tip: 'In Python, the constructor method is __init__(). OCR pseudocode may use different notation, but the purpose is the same: initialise a new object.',
    misconception: 'The constructor does not need to return the object. It sets up the initial state when the object is created.',
    checklist: ['Runs when an object is created', 'Initialises attributes', 'Often receives parameters', 'In Python, written as __init__']
  },
  encapsulation: {
    title: 'Encapsulation',
    definition: 'Encapsulation combines data and the methods that operate on that data within a class. It also involves controlling access to data, often by making attributes private and using public methods.',
    why: 'Encapsulation protects data from accidental or invalid modification. It improves maintainability because other parts of the program interact with an object through clear methods rather than directly changing its internal data.',
    analogy: 'Think of a cash machine. You can deposit, withdraw and check your balance using controlled options. You cannot directly reach into the bank database and edit your balance.',
    code: `class BankAccount:\n    def __init__(self, balance):\n        self.__balance = balance\n\n    def deposit(self, amount):\n        if amount > 0:\n            self.__balance += amount\n\n    def get_balance(self):\n        return self.__balance`,
    tip: 'Good exam answers mention private data, public methods, controlled access, validation, maintainability or preventing accidental modification.',
    misconception: 'Encapsulation is not just putting code in a class. The important exam idea is controlling access to data.',
    checklist: ['Data and methods kept together', 'Access to data is controlled', 'Private attributes may be used', 'Public methods provide safe access']
  },
  inheritance: {
    title: 'Inheritance',
    definition: 'Inheritance allows a subclass to inherit attributes and methods from a superclass. The subclass can reuse existing code and add or override behaviour.',
    why: 'Inheritance reduces duplication. Common behaviour can be written once in the superclass, then reused by multiple subclasses. This makes programs easier to extend and maintain.',
    analogy: 'A Vehicle class might contain common features such as speed and move(). A Car class and a Bicycle class can inherit those features but add their own specialist behaviour.',
    code: `class Vehicle:\n    def __init__(self, speed):\n        self.speed = speed\n\n    def move(self):\n        print("Moving")\n\nclass Car(Vehicle):\n    def open_boot(self):\n        print("Boot opened")`,
    tip: 'OCR often rewards references to superclass, subclass, inherits, code reuse, reduced duplication and extending existing classes.',
    misconception: 'Inheritance is not the same as creating an object. It is a relationship between classes.',
    checklist: ['Superclass / parent class', 'Subclass / child class', 'Inherited attributes and methods', 'Code reuse and easier maintenance']
  },
  polymorphism: {
    title: 'Polymorphism',
    definition: 'Polymorphism allows the same method call to produce different behaviour depending on the object that receives the call.',
    why: 'Polymorphism lets code work with different object types in a consistent way. A program can call the same method name without needing to know the exact subclass in advance.',
    analogy: 'Different animals can all respond to make_sound(), but a Dog may bark, a Cat may meow and a Cow may moo. The same message leads to different behaviour.',
    code: `class Dog:\n    def speak(self):\n        print("Woof")\n\nclass Cat:\n    def speak(self):\n        print("Meow")\n\nanimals = [Dog(), Cat()]\n\nfor animal in animals:\n    animal.speak()`,
    tip: 'Useful OCR phrases: same interface, different implementation; same method call, different behaviour; method overriding in subclasses.',
    misconception: 'Polymorphism is not just having many methods. The same method call should work with different object types.',
    checklist: ['Same method name', 'Different object types', 'Different behaviour', 'Often linked to overriding']
  },

  oopProcedural: {
    title: 'OOP vs Procedural Programming'
  },
  compare: {
    title: 'Compare Concepts'
  },
  summary: {
    title: 'Quick Summary'
  }
};

const summaryRows = [
  ['Class', 'Blueprint used to create objects', 'Defines attributes and methods'],
  ['Object', 'Instance of a class', 'Created from the blueprint'],
  ['Attribute', 'Data stored inside an object', 'Represents state'],
  ['Method', 'Function or procedure belonging to a class', 'Represents behaviour'],
  ['Constructor', 'Runs when an object is created', 'Initialises attributes'],
  ['Encapsulation', 'Controlled access to data inside a class', 'Private data and public methods'],
  ['Inheritance', 'Subclass reuses features of a superclass', 'Reduces duplication'],
  ['Polymorphism', 'Same method call, different behaviour', 'Same interface, different implementation']
];

const compareRows = [
  ['Class vs Object', 'A class is the blueprint. An object is an instance created from that blueprint.', 'Calling Student the object, instead of recognising Student as the class.'],
  ['Attribute vs Method', 'An attribute stores data. A method performs an action or behaviour.', 'Putting actions such as calculate_total in the attributes list.'],
  ['Constructor vs Method', 'A constructor runs automatically when the object is created. Other methods run when called.', 'Thinking __init__ must be called manually like a normal method.'],
  ['Encapsulation vs Inheritance', 'Encapsulation controls access to data. Inheritance reuses code between related classes.', 'Writing about parent and child classes when the question asks about private data.'],
  ['Inheritance vs Polymorphism', 'Inheritance is about subclasses gaining features. Polymorphism is about the same method call behaving differently.', 'Saying polymorphism simply means one class inherits from another.']
];



const oopProceduralRows = [
  ['Main idea', 'Program is organised around objects created from classes.', 'Program is organised as a sequence of instructions and separate functions/procedures.'],
  ['Data', 'Data is stored inside objects as attributes.', 'Data is often stored in variables, lists, records or dictionaries and passed into functions.'],
  ['Behaviour', 'Behaviour is written as methods inside a class.', 'Behaviour is written as standalone functions or procedures.'],
  ['Example style', 'student1.revise() — the object performs the action.', 'revise(student1) — the function is given the data to work on.'],
  ['Best for', 'Larger programs with related entities, such as students, accounts, vehicles, enemies or products.', 'Smaller scripts, algorithms, calculations and step-by-step problem solving.'],
  ['Maintainability', 'Can be easier to maintain because related data and behaviour are kept together.', 'Can become harder to maintain if lots of functions share and modify the same data.'],
  ['OCR link', 'Uses classes, objects, attributes, methods, encapsulation, inheritance and polymorphism.', 'Uses sequence, selection, iteration, functions/procedures and data structures.']
];

const tabContent = document.querySelector('#tab-content');
const tabButtons = document.querySelectorAll('.tab-button');

function checklistHTML(items) {
  return `<ul class="checklist">${items.map(item => `<li>${item}</li>`).join('')}</ul>`;
}

function renderTab(tabName) {
  const content = theoryContent[tabName];

  if (tabName === 'summary') {
    tabContent.innerHTML = `
      <h2>${content.title}</h2>
      <p>Use this table for fast revision before attempting the games or exam questions.</p>
      <table class="summary-table">
        <thead><tr><th>Concept</th><th>One-line definition</th><th>Key OCR phrase</th></tr></thead>
        <tbody>${summaryRows.map(row => `<tr><td>${row[0]}</td><td>${row[1]}</td><td>${row[2]}</td></tr>`).join('')}</tbody>
      </table>
    `;
    return;
  }


  if (tabName === 'oopProcedural') {
    tabContent.innerHTML = `
      <h2>${content.title}</h2>
      <p>Most students start by writing procedural programs: variables at the top, functions underneath, then a main program that calls those functions. OOP is a different way of organising the same kind of logic by grouping related data and behaviour into classes and objects.</p>

      <table class="summary-table">
        <thead><tr><th>Feature</th><th>OOP approach</th><th>Procedural approach</th></tr></thead>
        <tbody>${oopProceduralRows.map(row => `<tr><td>${row[0]}</td><td>${row[1]}</td><td>${row[2]}</td></tr>`).join('')}</tbody>
      </table>

      <h3>Same idea written both ways</h3>
      <div class="two-code-columns">
        <div>
          <h4>Procedural style</h4>
          <pre class="code-block"><code>student_name = "Aisha"
student_points = 0

def add_points(points, amount):
    return points + amount

student_points = add_points(student_points, 10)</code></pre>
        </div>
        <div>
          <h4>Object-oriented style</h4>
          <pre class="code-block"><code>class Student:
    def __init__(self, name):
        self.name = name
        self.points = 0

    def add_points(self, amount):
        self.points += amount

student1 = Student("Aisha")
student1.add_points(10)</code></pre>
        </div>
      </div>

      <div class="tip-box"><strong>OCR exam tip:</strong> Do not say OOP is always better. A stronger answer says OOP is useful when a program has many related entities that each need their own data and behaviours.</div>
      <div class="mistake-box"><strong>Common mistake:</strong> Students sometimes think OOP changes what the algorithm does. Often it does the same task, but the code is organised differently.</div>
    `;
    return;
  }

  if (tabName === 'compare') {
    tabContent.innerHTML = `
      <h2>${content.title}</h2>
      <p>These are the pairs students most often mix up in exam answers.</p>
      <table class="summary-table">
        <thead><tr><th>Pair</th><th>Difference</th><th>Common mistake</th></tr></thead>
        <tbody>${compareRows.map(row => `<tr><td>${row[0]}</td><td>${row[1]}</td><td>${row[2]}</td></tr>`).join('')}</tbody>
      </table>
    `;
    return;
  }

  tabContent.innerHTML = `
    <h2>${content.title}</h2>
    <div class="theory-grid">
      <section>
        <h3>Definition</h3>
        <p>${content.definition}</p>

        <h3>Why it is used</h3>
        <p>${content.why}</p>

        <h3>Real-world analogy</h3>
        <p>${content.analogy}</p>
      </section>

      <aside class="mini-card">
        <h3>Revision checklist</h3>
        ${checklistHTML(content.checklist)}
      </aside>
    </div>

    <h3>Example</h3>
    <pre class="code-block"><code>${content.code}</code></pre>

    <div class="tip-box"><strong>OCR exam tip:</strong> ${content.tip}</div>
    <div class="mistake-box"><strong>Common mistake:</strong> ${content.misconception}</div>
  `;
}

tabButtons.forEach(button => {
  button.addEventListener('click', () => {
    tabButtons.forEach(btn => btn.classList.remove('active'));
    button.classList.add('active');
    renderTab(button.dataset.tab);
  });
});

renderTab('classes');
