/* ========== Scroll Reveal Animation ========== */
const revealElements = document.querySelectorAll('.slide-up');

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

revealElements.forEach((el) => revealObserver.observe(el));

/* ========== Navbar Scroll Effect ========== */
const navbar = document.getElementById('navbar');
function updateNavbar() {
  if (window.scrollY > 50) {
    navbar.classList.add('nav-scrolled');
  } else {
    navbar.classList.remove('nav-scrolled');
  }
}
window.addEventListener('scroll', updateNavbar);

/* ========== Mobile Menu Toggle ========== */
const menuToggle = document.getElementById('menuToggle');
const navMenu = document.getElementById('nav-menu');
const navLinks = document.querySelectorAll('.nav-link');

menuToggle.addEventListener('click', () => {
  menuToggle.classList.toggle('active');
  navMenu.classList.toggle('active');
});

navLinks.forEach((link) => {
  link.addEventListener('click', () => {
    menuToggle.classList.remove('active');
    navMenu.classList.remove('active');
  });
});

/* ========== Active Nav Link on Scroll ========== */
const sections = document.querySelectorAll('section[id]');

function updateActiveLink() {
  const scrollY = window.scrollY;
  sections.forEach((section) => {
    const sectionHeight = section.offsetHeight;
    const sectionTop = section.offsetTop - 100;
    const sectionId = section.getAttribute('id');
    const link = document.querySelector(`.nav-link[href="#${sectionId}"]`);

    if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
      navLinks.forEach((l) => l.classList.remove('active'));
      if (link) link.classList.add('active');
    }
  });
}
window.addEventListener('scroll', updateActiveLink);

/* ========== CONTACT FORM VALIDATION ========== */
(function initContactForm() {
  const form = document.getElementById('contactForm');
  if (!form) return;

  const nameInput = document.getElementById('name');
  const emailInput = document.getElementById('email');
  const phoneInput = document.getElementById('phone');
  const subjectInput = document.getElementById('subject');
  const messageInput = document.getElementById('message');
  const successMessage = document.getElementById('successMessage');

  const patterns = {
    email: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
    phone: /^[\d\s\-\+\(\)]{10,}$/,
    name: /^[a-zA-Z\s]{2,50}$/
  };

  const errorMessages = {
    name: {
      required: 'Full name is required',
      invalid: 'Please enter a valid name (letters only, 2-50 characters)'
    },
    email: {
      required: 'Email address is required',
      invalid: 'Please enter a valid email address'
    },
    phone: {
      invalid: 'Please enter a valid phone number (at least 10 digits)'
    },
    subject: {
      required: 'Please select a subject'
    },
    message: {
      required: 'Message is required',
      minLength: 'Message must be at least 10 characters long'
    }
  };

  function showError(input, errorId, message) {
    const errorElement = document.getElementById(errorId);
    input.classList.add('error');
    input.classList.remove('valid');
    errorElement.textContent = message;
    errorElement.classList.add('show');
  }

  function showSuccess(input, errorId) {
    const errorElement = document.getElementById(errorId);
    input.classList.remove('error');
    input.classList.add('valid');
    errorElement.classList.remove('show');
  }

  function validateName() {
    const value = nameInput.value.trim();
    if (value === '') {
      showError(nameInput, 'nameError', errorMessages.name.required);
      return false;
    } else if (!patterns.name.test(value)) {
      showError(nameInput, 'nameError', errorMessages.name.invalid);
      return false;
    } else {
      showSuccess(nameInput, 'nameError');
      return true;
    }
  }

  function validateEmail() {
    const value = emailInput.value.trim();
    if (value === '') {
      showError(emailInput, 'emailError', errorMessages.email.required);
      return false;
    } else if (!patterns.email.test(value)) {
      showError(emailInput, 'emailError', errorMessages.email.invalid);
      return false;
    } else {
      showSuccess(emailInput, 'emailError');
      return true;
    }
  }

  function validatePhone() {
    const value = phoneInput.value.trim();
    if (value === '') {
      showSuccess(phoneInput, 'phoneError');
      return true;
    } else if (!patterns.phone.test(value)) {
      showError(phoneInput, 'phoneError', errorMessages.phone.invalid);
      return false;
    } else {
      showSuccess(phoneInput, 'phoneError');
      return true;
    }
  }

  function validateSubject() {
    const value = subjectInput.value;
    if (value === '') {
      showError(subjectInput, 'subjectError', errorMessages.subject.required);
      return false;
    } else {
      showSuccess(subjectInput, 'subjectError');
      return true;
    }
  }

  function validateMessage() {
    const value = messageInput.value.trim();
    if (value === '') {
      showError(messageInput, 'messageError', errorMessages.message.required);
      return false;
    } else if (value.length < 10) {
      showError(messageInput, 'messageError', errorMessages.message.minLength);
      return false;
    } else {
      showSuccess(messageInput, 'messageError');
      return true;
    }
  }

  nameInput.addEventListener('blur', validateName);
  nameInput.addEventListener('input', function () {
    if (nameInput.classList.contains('error')) validateName();
  });

  emailInput.addEventListener('blur', validateEmail);
  emailInput.addEventListener('input', function () {
    if (emailInput.classList.contains('error')) validateEmail();
  });

  phoneInput.addEventListener('blur', validatePhone);
  phoneInput.addEventListener('input', function () {
    if (phoneInput.classList.contains('error')) validatePhone();
  });

  subjectInput.addEventListener('change', validateSubject);

  messageInput.addEventListener('blur', validateMessage);
  messageInput.addEventListener('input', function () {
    if (messageInput.classList.contains('error')) validateMessage();
  });

  form.addEventListener('submit', function (event) {
    event.preventDefault();
    const isNameValid = validateName();
    const isEmailValid = validateEmail();
    const isPhoneValid = validatePhone();
    const isSubjectValid = validateSubject();
    const isMessageValid = validateMessage();

    if (isNameValid && isEmailValid && isPhoneValid && isSubjectValid && isMessageValid) {
      successMessage.textContent = 'Thank you! Your message has been sent successfully. We will get back to you soon.';
      successMessage.classList.add('show');

      setTimeout(function () {
        form.reset();
        successMessage.classList.remove('show');
        const inputs = form.querySelectorAll('input, select, textarea');
        inputs.forEach((input) => input.classList.remove('valid'));
      }, 4000);
    } else {
      successMessage.classList.remove('show');
    }
  });
})();

/* ========== TO-DO LIST APPLICATION ========== */
(function initTodoList() {
  const taskInput = document.getElementById('taskInput');
  const prioritySelect = document.getElementById('prioritySelect');
  const addTaskBtn = document.getElementById('addTaskBtn');
  const todoList = document.getElementById('todoList');
  const emptyState = document.getElementById('emptyState');
  const currentDate = document.getElementById('currentDate');
  const totalTasksSpan = document.getElementById('totalTasks');
  const completedTasksSpan = document.getElementById('completedTasks');
  const pendingTasksSpan = document.getElementById('pendingTasks');
  const filterBtns = document.querySelectorAll('.filter-btn');
  const clearCompletedBtn = document.getElementById('clearCompletedBtn');
  const clearAllBtn = document.getElementById('clearAllBtn');

  if (!taskInput) return;

  let tasks = JSON.parse(localStorage.getItem('todoTasks')) || [];
  let currentFilter = 'all';

  function displayCurrentDate() {
    const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
    if (currentDate) currentDate.textContent = new Date().toLocaleDateString('en-US', options);
  }

  function addTask() {
    const taskText = taskInput.value.trim();
    if (taskText === '') {
      showInputError();
      return;
    }

    const newTask = {
      id: Date.now(),
      text: taskText,
      priority: prioritySelect.value,
      completed: false,
      createdAt: new Date().toISOString()
    };

    tasks.unshift(newTask);
    saveTasks();
    renderTasks();
    updateStats();
    clearInput();
  }

  function showInputError() {
    taskInput.classList.add('error');
    taskInput.placeholder = 'Please enter a task!';
    setTimeout(() => {
      taskInput.classList.remove('error');
      taskInput.placeholder = 'What needs to be done?';
    }, 2000);
  }

  function clearInput() {
    taskInput.value = '';
    taskInput.focus();
  }

  function toggleTask(id) {
    const task = tasks.find((t) => t.id === id);
    if (task) {
      task.completed = !task.completed;
      saveTasks();
      renderTasks();
      updateStats();
    }
  }

  function deleteTask(id) {
    const taskElement = document.querySelector(`[data-id="${id}"]`);
    if (taskElement) {
      taskElement.style.transform = 'translateX(100%)';
      taskElement.style.opacity = '0';
      setTimeout(() => {
        tasks = tasks.filter((t) => t.id !== id);
        saveTasks();
        renderTasks();
        updateStats();
      }, 300);
    }
  }

  function editTask(id) {
    const task = tasks.find((t) => t.id === id);
    if (!task) return;

    const taskElement = document.querySelector(`[data-id="${id}"]`);
    const textSpan = taskElement.querySelector('.task-text');

    const editInput = document.createElement('input');
    editInput.type = 'text';
    editInput.value = task.text;
    editInput.className = 'edit-input';

    textSpan.replaceWith(editInput);
    editInput.focus();
    editInput.select();

    function saveEdit() {
      const newText = editInput.value.trim();
      if (newText !== '') {
        task.text = newText;
        saveTasks();
      }
      renderTasks();
    }

    editInput.addEventListener('blur', saveEdit);
    editInput.addEventListener('keypress', function (e) {
      if (e.key === 'Enter') saveEdit();
    });
  }

  function clearCompleted() {
    const completedCount = tasks.filter((t) => t.completed).length;
    if (completedCount === 0) return;
    if (confirm(`Remove ${completedCount} completed task(s)?`)) {
      tasks = tasks.filter((t) => !t.completed);
      saveTasks();
      renderTasks();
      updateStats();
    }
  }

  function clearAll() {
    if (tasks.length === 0) return;
    if (confirm('Delete all tasks? This cannot be undone.')) {
      tasks = [];
      saveTasks();
      renderTasks();
      updateStats();
    }
  }

  function getPriorityColor(priority) {
    const colors = { low: '#22c55e', medium: '#f59e0b', high: '#ef4444' };
    return colors[priority] || colors.medium;
  }

  function getPriorityLabel(priority) {
    return priority.charAt(0).toUpperCase() + priority.slice(1);
  }

  function renderTasks() {
    todoList.innerHTML = '';

    let filteredTasks = tasks;
    if (currentFilter === 'active') filteredTasks = tasks.filter((t) => !t.completed);
    else if (currentFilter === 'completed') filteredTasks = tasks.filter((t) => t.completed);

    if (filteredTasks.length === 0) {
      emptyState.style.display = 'block';
      todoList.style.display = 'none';
    } else {
      emptyState.style.display = 'none';
      todoList.style.display = 'block';
    }

    filteredTasks.forEach((task) => {
      const li = document.createElement('li');
      li.className = `todo-item ${task.completed ? 'completed' : ''}`;
      li.dataset.id = task.id;

      const priorityColor = getPriorityColor(task.priority);

      li.innerHTML = `
        <div class="task-content">
          <input type="checkbox" class="task-checkbox" ${task.completed ? 'checked' : ''}>
          <span class="task-text">${escapeHtml(task.text)}</span>
          <span class="priority-badge" style="background-color: ${priorityColor}">${getPriorityLabel(task.priority)}</span>
        </div>
        <div class="task-actions">
          <button class="edit-btn" title="Edit task">&#9998;</button>
          <button class="delete-btn" title="Delete task">&#10007;</button>
        </div>
      `;

      const checkbox = li.querySelector('.task-checkbox');
      checkbox.addEventListener('change', () => toggleTask(task.id));

      const editBtn = li.querySelector('.edit-btn');
      editBtn.addEventListener('click', () => editTask(task.id));

      const deleteBtn = li.querySelector('.delete-btn');
      deleteBtn.addEventListener('click', () => deleteTask(task.id));

      todoList.appendChild(li);
    });
  }

  function updateStats() {
    const total = tasks.length;
    const completed = tasks.filter((t) => t.completed).length;
    const pending = total - completed;

    totalTasksSpan.textContent = `Total: ${total}`;
    completedTasksSpan.textContent = `Completed: ${completed}`;
    pendingTasksSpan.textContent = `Pending: ${pending}`;
  }

  function saveTasks() {
    localStorage.setItem('todoTasks', JSON.stringify(tasks));
  }

  function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
  }

  addTaskBtn.addEventListener('click', addTask);
  taskInput.addEventListener('keypress', function (e) {
    if (e.key === 'Enter') addTask();
  });

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', function () {
      filterBtns.forEach((b) => b.classList.remove('active'));
      this.classList.add('active');
      currentFilter = this.dataset.filter;
      renderTasks();
    });
  });

  clearCompletedBtn.addEventListener('click', clearCompleted);
  clearAllBtn.addEventListener('click', clearAll);

  displayCurrentDate();
  renderTasks();
  updateStats();
})();

/* ========== GALLERY FILTERING ========== */
(function initGallery() {
  const galleryFilters = document.querySelectorAll('.gallery-filter');
  const galleryItems = document.querySelectorAll('.gallery-item');

  if (galleryFilters.length === 0) return;

  galleryFilters.forEach((filter) => {
    filter.addEventListener('click', function () {
      galleryFilters.forEach((f) => f.classList.remove('active'));
      this.classList.add('active');

      const category = this.dataset.category;

      galleryItems.forEach((item) => {
        if (category === 'all' || item.dataset.category === category) {
          item.classList.remove('hidden');
        } else {
          item.classList.add('hidden');
        }
      });
    });
  });
})();

