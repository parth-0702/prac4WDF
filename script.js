// Static JSON data for FAQs
const faqs = [
  {
    question: "What is JavaScript?",
    answer: "JavaScript is a scripting language used for web development."
  },
  {
    question: "What is DOM?",
    answer: "DOM stands for Document Object Model, allowing interaction with HTML elements."
  },
  {
    question: "What is an event listener?",
    answer: "An event listener waits for an event to occur, like a click."
  }
];

// Load FAQs dynamically
const faqContainer = document.getElementById('faqContainer');

faqs.forEach(faq => {
  const item = document.createElement('div');
  item.className = 'faq-item';

  const question = document.createElement('div');
  question.className = 'faq-question';
  question.textContent = faq.question;

  const answer = document.createElement('div');
  answer.className = 'faq-answer';
  answer.textContent = faq.answer;

  question.addEventListener('click', () => {
    answer.classList.toggle('active');
  });

  item.appendChild(question);
  item.appendChild(answer);
  faqContainer.appendChild(item);
});

// Theme switcher
const themeToggle = document.getElementById('themeToggle');
themeToggle.addEventListener('click', () => {
  document.body.classList.toggle('dark-theme');
});

// Popup Notification
const popup = document.getElementById('popup');
const closeBtn = document.getElementById('closeBtn');

// Show popup after 1 second
setTimeout(() => {
  popup.classList.remove('hidden');
}, 1000);

// Close popup
closeBtn.addEventListener('click', () => {
  popup.classList.add('hidden');
});
