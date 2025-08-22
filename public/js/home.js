const logoutBtn = document.getElementById('logoutBtn');

logoutBtn.addEventListener('click', () => {
	fetch('/api/v1/user/logout', {
		method: 'POST',
	})
		.then(() => {
			window.location.href = '/';
		})
		.catch(error => {
			console.error('Logout error:', error);
		});
});
