<<<<<<< HEAD
let input = document.getElementById('habitInput');
let button = document.getElementById('addBtn');
let list = document.getElementById('habitList');

let habits = JSON.parse(localStorage.getItem('habits')) || [];

showHabits();

button.addEventListener('click', function() {

    let habitText = input.value;

    if (habitText === '') return;

    habits.push({
        text: habitText,
        completed: false
    });

    updateStreak();

    saveHabits();
    showHabits();

    input.value = '';
});

function showHabits() {
    list.innerHTML = '';

    habits.forEach(function(habit, index) {

        let li = document.createElement('li');

        let checkbox = document.createElement('input');
        checkbox.type = 'checkbox';
        checkbox.checked = habit.completed;

        checkbox.addEventListener('change', function() {
            habits[index].completed = checkbox.checked;
            saveHabits();
            updateStreak();
        });

        let span = document.createElement('span');
        span.textContent = habit.text;

        let deleteBtn = document.createElement('button');
        deleteBtn.textContent = 'delete';

        deleteBtn.addEventListener('click', function() {
            habits.splice(index, 1);
            saveHabits();
            showHabits();
        });

        li.appendChild(checkbox);
        li.appendChild(span);
        li.appendChild(deleteBtn);

        list.appendChild(li);
    });

    updateStreak();
}

function saveHabits() {
    localStorage.setItem('habits', JSON.stringify(habits));
}

function updateStreak() {
    let completedCount = habits.filter(function(habit) {
        return habit.completed === true;
    }).length;

    document.getElementById('streak').textContent =
        "Completed today: " + completedCount;
}

let darkBtn = document.getElementById('darkToggle');

if (localStorage.getItem('darkMode') === 'on') {
    document.body.classList.add('dark');
}

darkBtn.addEventListener('click', function() {
    document.body.classList.toggle('dark');

    if (document.body.classList.contains('dark')) {
        localStorage.setItem('darkMode', 'on');
    } else {
        localStorage.setItem('darkMode', 'off');
    }
});

function showPage(pageId) {
  document.querySelectorAll('.page').forEach(page => {
    page.style.display = 'none';
  });

  document.getElementById(pageId).style.display = 'block';
}

async function getQuote() {
  try {
    let res = await fetch('https://zenquotes.io/api/random');
    let data = await res.json();

    document.getElementById('quote').textContent =
      `"${data[0].q}" — ${data[0].a}`;
  } catch (error) {
    document.getElementById('quote').textContent =
      "Stay consistent. Small progress every day. 💪";
  }
}

getQuote();

document.getElementById('contactForm').addEventListener('submit', function(e) {
  e.preventDefault();

  let name = document.getElementById('name').value;
  let email = document.getElementById('email').value;
  let message = document.getElementById('message').value;

  if (!name || !email || !message) {
    document.getElementById('formStatus').textContent = "Please fill all fields";
    return;
  }

  document.getElementById('formStatus').textContent =
    "Message sent successfully! ✅";

  this.reset();
=======
let input = document.getElementById('habitInput');
let button = document.getElementById('addBtn');
let list = document.getElementById('habitList');

let habits = JSON.parse(localStorage.getItem('habits')) || [];

showHabits();

button.addEventListener('click', function() {

    let habitText = input.value;

    if (habitText === '') return;

    habits.push({
        text: habitText,
        completed: false
    });

    updateStreak();

    saveHabits();
    showHabits();

    input.value = '';
});

function showHabits() {
    list.innerHTML = '';

    habits.forEach(function(habit, index) {

        let li = document.createElement('li');

        let checkbox = document.createElement('input');
        checkbox.type = 'checkbox';
        checkbox.checked = habit.completed;

        checkbox.addEventListener('change', function() {
            habits[index].completed = checkbox.checked;
            saveHabits();
            updateStreak();
        });

        let span = document.createElement('span');
        span.textContent = habit.text;

        let deleteBtn = document.createElement('button');
        deleteBtn.textContent = 'delete';

        deleteBtn.addEventListener('click', function() {
            habits.splice(index, 1);
            saveHabits();
            showHabits();
        });

        li.appendChild(checkbox);
        li.appendChild(span);
        li.appendChild(deleteBtn);

        list.appendChild(li);
    });

    updateStreak();
}

function saveHabits() {
    localStorage.setItem('habits', JSON.stringify(habits));
}

function updateStreak() {
    let completedCount = habits.filter(function(habit) {
        return habit.completed === true;
    }).length;

    document.getElementById('streak').textContent =
        "Completed today: " + completedCount;
}

let darkBtn = document.getElementById('darkToggle');

if (localStorage.getItem('darkMode') === 'on') {
    document.body.classList.add('dark');
}

darkBtn.addEventListener('click', function() {
    document.body.classList.toggle('dark');

    if (document.body.classList.contains('dark')) {
        localStorage.setItem('darkMode', 'on');
    } else {
        localStorage.setItem('darkMode', 'off');
    }
>>>>>>> f32d37a4ecc3fe4902cbc382e0525e0a6dd198ef
});