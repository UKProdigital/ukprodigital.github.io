(function () {
  'use strict';

  var form = document.getElementById('signup-form');
  var button = document.getElementById('submit-btn');
  var serverError = document.getElementById('form-status');
  var consent = document.getElementById('consent');
  var nameInput = document.getElementById('first-name');
  var emailInput = document.getElementById('email');
  if (!form || !button || !serverError || !consent || !nameInput || !emailInput) return;

  function hideError() {
    serverError.textContent = '';
    serverError.style.display = 'none';
  }

  function showError(message) {
    serverError.textContent = message;
    serverError.style.display = 'block';
    serverError.style.color = '#8f2f1e';
  }

  function validationMessage() {
    if (!nameInput.value.trim()) return 'Please enter your first name.';
    if (!emailInput.value.trim() || !emailInput.checkValidity()) return 'Please enter a valid email address.';
    if (!consent.checked) return 'Please tick the consent box so we can email your checklist.';
    return '';
  }

  function mailerliteReady() {
    return !!(window.ml_jQuery && window.ml_jQuery._data && window.ml_jQuery._data(button, 'events'));
  }

  button.addEventListener('click', function (e) {
    if (form.checkValidity()) {
      hideError();
      return;
    }
    e.preventDefault();
    e.stopPropagation();
    form.reportValidity();
    showError(validationMessage() || 'Please check the form and try again.');
  }, true);

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    if (!form.checkValidity()) {
      form.reportValidity();
      showError(validationMessage() || 'Please check the form and try again.');
      return;
    }
    if (mailerliteReady()) {
      button.click();
    } else {
      showError('The form is still loading. Please try again in a moment.');
    }
  });
})();
