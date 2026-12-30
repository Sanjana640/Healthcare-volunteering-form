const form = document.getElementById('volunteerForm');

function showError(id, message) {
  document.getElementById(id).textContent = message;
}

form.addEventListener('submit', function (event) {
  event.preventDefault();

  // Clear previous validation messages.
  document.querySelectorAll('.error').forEach((item) => item.textContent = '');
  const success = document.getElementById('successMessage');
  success.classList.remove('show');

  const name = document.getElementById('fullName').value.trim();
  const email = document.getElementById('email').value.trim();
  const phone = document.getElementById('phone').value.trim();
  const age = Number(document.getElementById('age').value);
  const city = document.getElementById('city').value.trim();
  const area = document.getElementById('area').value;
  const availability = document.getElementById('availability').value;
  const consent = document.getElementById('consent').checked;

  let valid = true;

  if (name.length < 2) {
    showError('nameError', 'Please enter your full name.');
    valid = false;
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    showError('emailError', 'Please enter a valid email address.');
    valid = false;
  }
  if (!/^\d{10}$/.test(phone)) {
    showError('phoneError', 'Enter a valid 10-digit phone number.');
    valid = false;
  }
  if (!Number.isInteger(age) || age < 13 || age > 100) {
    showError('ageError', 'Please enter an age between 13 and 100.');
    valid = false;
  }
  if (!city) {
    showError('cityError', 'Please enter your city or location.');
    valid = false;
  }
  if (!area) {
    showError('areaError', 'Please select a volunteering area.');
    valid = false;
  }
  if (!availability) {
    showError('availabilityError', 'Please select your availability.');
    valid = false;
  }
  if (!consent) {
    showError('consentError', 'Please confirm before submitting.');
    valid = false;
  }

  if (!valid) return;

  const volunteerName = name;
  success.textContent = `Thank you, ${volunteerName}! Your demo registration has been completed successfully.`;
  success.classList.add('show');
  form.reset();
});
