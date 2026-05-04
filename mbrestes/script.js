//
const STORAGE_KEY = 'culturalDayRegistrations';

function loadRegistrations() {
  return JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
}

function saveRegistrations(data) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
}

// ── Validation ───────────────────────────────────────────────
function showError(id, msg) {
  document.getElementById(id).textContent = msg;
}

function clearErrors() {
  document.querySelectorAll('.error').forEach(el => el.textContent = '');
}

function validate(fields) {
  const { fullName, email, phone, gender, country, participation, terms } = fields;
  let valid = true;

  if (!fullName.trim()) {
    showError('nameError', 'Full name is required.'); valid = false;
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!email.trim()) {
    showError('emailError', 'Email is required.'); valid = false;
  } else if (!emailRegex.test(email)) {
    showError('emailError', 'Enter a valid email address.'); valid = false;
  }

  const phoneRegex = /^\d{7,15}$/;
  if (!phone.trim()) {
    showError('phoneError', 'Phone number is required.'); valid = false;
  } else if (!phoneRegex.test(phone.replace(/\s+/g, ''))) {
    showError('phoneError', 'Enter a valid phone number (digits only, 7–15 digits).'); valid = false;
  }

  if (!gender) {
    showError('genderError', 'Please select a gender.'); valid = false;
  }

  if (!country.trim()) {
    showError('countryError', 'Country / culture is required.'); valid = false;
  }

  if (!participation) {
    showError('participationError', 'Please select a participation type.'); valid = false;
  }

  if (!terms) {
    showError('termsError', 'You must accept the Terms & Conditions.'); valid = false;
  }

  return valid;
}

// ── Render list ───────────────────────────────────────────────
function renderList() {
  const registrations = loadRegistrations();
  const search = document.getElementById('searchInput').value.toLowerCase();
  const filter = document.getElementById('filterType').value;

  const filtered = registrations.filter(r => {
    const matchSearch = r.fullName.toLowerCase().includes(search);
    const matchFilter = filter ? r.participation === filter : true;
    return matchSearch && matchFilter;
  });

  const container = document.getElementById('participantList');

  if (filtered.length === 0) {
    container.innerHTML = '<p class="empty-msg">No registrations found.</p>';
    return;
  }

  container.innerHTML = filtered.map(r => `
    <div class="participant-card" data-id="${r.id}">
      <div class="card-info">
        <span class="card-name">${r.fullName}</span>
        <span class="card-meta">
          <span class="badge badge-${r.participation}">${r.participation}</span>
          🌍 ${r.country}
        </span>
      </div>
      <button class="btn-delete" onclick="deleteEntry('${r.id}')">🗑 Delete</button>
    </div>
  `).join('');
}

// ── Delete entry ──────────────────────────────────────────────
function deleteEntry(id) {
  const updated = loadRegistrations().filter(r => r.id !== id);
  saveRegistrations(updated);
  renderList();
}

// ── Form submission ───────────────────────────────────────────
document.getElementById('registrationForm').addEventListener('submit', function (e) {
  e.preventDefault();
  clearErrors();

  const fields = {
    fullName:      document.getElementById('fullName').value,
    email:         document.getElementById('email').value,
    phone:         document.getElementById('phone').value,
    gender:        document.querySelector('input[name="gender"]:checked')?.value || '',
    country:       document.getElementById('country').value,
    participation: document.getElementById('participation').value,
    requests:      document.getElementById('requests').value,
    terms:         document.getElementById('terms').checked,
  };

  if (!validate(fields)) return;

  const registration = {
    id: Date.now().toString(),
    fullName:      fields.fullName.trim(),
    email:         fields.email.trim(),
    phone:         fields.phone.trim(),
    gender:        fields.gender,
    country:       fields.country.trim(),
    participation: fields.participation,
    requests:      fields.requests.trim(),
  };

  const registrations = loadRegistrations();
  registrations.push(registration);
  saveRegistrations(registrations);

  // Reset form and show success
  this.reset();
  const msg = document.getElementById('successMsg');
  msg.classList.remove('hidden');
  setTimeout(() => msg.classList.add('hidden'), 3000);

  renderList();
});

// ── Search & Filter ───────────────────────────────────────────
document.getElementById('searchInput').addEventListener('input', renderList);
document.getElementById('filterType').addEventListener('change', renderList);

// ── Init ──────────────────────────────────────────────────────
renderList();
