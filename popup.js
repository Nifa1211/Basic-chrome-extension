document.addEventListener('DOMContentLoaded', function () {
  const input = document.getElementById('nameInput');
  const greet = document.getElementById('greet');

  input.addEventListener('input', function () {
    greet.textContent = 'Hello, ' + input.value + '!';
  });
});
