const subMitButton = document.querySelector('#submitBtn');
const form = document.querySelector('#signinForm');

form.addEventListener('submit', async event => {
	event.preventDefault();
});

subMitButton.addEventListener('click', async () => {
	const emailField = document.getElementById('email');
	const passwordField = document.getElementById('password');
	subMitButton.disabled = true;
	subMitButton.textContent = 'Signing in...';

	try {
		const response = await fetch('/api/v1/user/login', {
			method: 'POST',
			headers: {
				'Content-Type': 'application/json',
			},
			body: JSON.stringify({ email: emailField.value, password: passwordField.value }),
		});

		const data = await response.json();

		if (data.succeeded) {
			emailField.value = '';
			passwordField.value = '';
			window.location.href = `/profile/`;
		} else {
			throw new Error(data.message);
		}
	} catch (error) {
		console.error('Signup error:', error);
		const errorMessage = error.message || 'Something went wrong. Please try again.';
		alert(errorMessage);
	}
	subMitButton.disabled = false;
	subMitButton.textContent = 'Sign In';
});
