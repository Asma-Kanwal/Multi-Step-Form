const steps = document.querySelectorAll('.step-section');
const progressFill = document.getElementById('progressFill');
const progressLabel = document.getElementById('progressLabel');
const summary = document.getElementById('summary');
let current = 0;

updateStep();

function updateStep() {
  steps.forEach((step, i) => step.classList.toggle('active', i === current));
  const progress = (current / (steps.length - 1)) * 100;
  progressFill.style.width = `${progress}%`;
  progressLabel.textContent = `${Math.round(progress)}%`;
}

// Buttons
document.querySelectorAll('.btn-next').forEach(btn => btn.addEventListener('click', nextStep));
document.querySelectorAll('.btn-prev').forEach(btn => btn.addEventListener('click', prevStep));

function nextStep() {
  if (!validateStep(current)) return;
  if (current < steps.length - 1) current++;
  if (current === steps.length - 1) updateSummary();
  updateStep();
}
function prevStep() {
  if (current > 0) current--;
  updateStep();
}

// 🔍 Enhanced Validation + Popup Alerts
function validateStep(i) {
  const inputs = steps[i].querySelectorAll('input[required]');
  for (let inp of inputs) {
    const val = inp.value.trim();
    let valid = true;
    let msg = "";

    if (!val) {
      valid = false;
      msg = "Please fill out this field.";
    } else {
      if (inp.type === 'email') {
        valid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val);
        if (!valid) msg = "Please enter a valid email address (e.g. name@email.com).";
      } else if (inp.id === 'phone') {
        valid = /^[0-9]{10,15}$/.test(val);
        if (!valid) msg = "Phone number must contain 10–15 digits.";
      } else if (inp.id === 'name') {
        valid = /^[A-Za-z\s]+$/.test(val);
        if (!valid) msg = "Name must contain only letters and spaces.";
      } else if (inp.id === 'username') {
        valid = /^[A-Za-z0-9_]{4,15}$/.test(val);
        if (!valid) msg = "Username must be 4–15 characters (letters, numbers, underscores only).";
      } else if (inp.id === 'password') {
        valid = /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{6,}$/.test(val);
        if (!valid) msg = "Password must be at least 6 characters with at least one number.";
      }
    }

    if (!valid) {
      inp.focus();
      inp.style.borderColor = 'red';
      inp.style.boxShadow = '0 0 6px rgba(255,0,0,0.3)';
      alert(msg); // 🚨 Popup Error Window
      return false;
    } else {
      inp.style.borderColor = '#ccc';
      inp.style.boxShadow = 'none';
    }
  }
  return true;
}

function updateSummary() {
  const name = document.getElementById('name').value || '—';
  const email = document.getElementById('email').value || '—';
  const phone = document.getElementById('phone').value || '—';
  const address = document.getElementById('address').value || '—';
  const username = document.getElementById('username').value || '—';

  summary.innerHTML = `
    <p><i class="fa-solid fa-user"></i> <strong>Name:</strong> ${name}</p>
    <p><i class="fa-solid fa-envelope"></i> <strong>Email:</strong> ${email}</p>
    <p><i class="fa-solid fa-phone"></i> <strong>Phone:</strong> ${phone}</p>
    <p><i class="fa-solid fa-location-dot"></i> <strong>Address:</strong> ${address}</p>
    <p><i class="fa-solid fa-user-circle"></i> <strong>Username:</strong> ${username}</p>
  `;
}

document.getElementById('mainForm').addEventListener('submit', e => {
  e.preventDefault();
  alert('✅ Form submitted successfully!');
  location.reload();
});
