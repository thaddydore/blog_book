document.addEventListener('DOMContentLoaded', function () {
	const form = document.getElementById('articleForm');
	const submitBtn = document.getElementById('submitBtn');
	const btnText = submitBtn.querySelector('.btn-text');
	const btnLoading = submitBtn.querySelector('.btn-loading');
	const titleInput = document.getElementById('title');
	const contentInput = document.getElementById('content');
	const titleCounter = document.getElementById('titleCounter');
	const contentCounter = document.getElementById('contentCounter');

	// Character counters
	function updateCounters() {
		const titleLength = titleInput.value.length;
		const contentLength = contentInput.value.length;

		titleCounter.textContent = `${titleLength}/100`;
		contentCounter.textContent = `${contentLength} characters (minimum 50)`;

		// Update counter colors based on limits
		titleCounter.style.color = titleLength > 100 ? 'red' : '#666';
		contentCounter.style.color = contentLength < 50 ? 'red' : '#666';
	}

	// Add event listeners for input changes
	titleInput.addEventListener('input', updateCounters);
	contentInput.addEventListener('input', updateCounters);

	// Form submission
	form.addEventListener('submit', async function (e) {
		e.preventDefault();

		// Disable form and show loading state
		submitBtn.disabled = true;
		btnText.style.display = 'none';
		btnLoading.style.display = 'inline-block';

		try {
			const formData = {
				title: titleInput.value.trim(),
				content: contentInput.value.trim(),
				// Add any additional fields like tags, categories, etc. here
			};

			// Client-side validation
			if (formData.title.length === 0 || formData.content.length === 0) {
				throw new Error('Please fill in all required fields');
			}

			if (formData.title.length > 100) {
				throw new Error('Title must be 100 characters or less');
			}

			if (formData.content.length < 50) {
				throw new Error('Content must be at least 50 characters long');
			}

			const response = await fetch('/api/v1/article', {
				method: 'POST',
				headers: {
					'Content-Type': 'application/json',
				},
				body: JSON.stringify(formData),
			});

			const data = await response.json();

			if (!response.ok) {
				throw new Error(data.message || 'Failed to create article');
			}

			// Show success message and redirect
			showAlert('Article created successfully!', 'success');

			// Redirect to the new article or home page after a short delay
			setTimeout(() => {
				window.location.href = data.articleId ? `/article/${data.articleId}` : '/';
			}, 1500);
		} catch (error) {
			console.error('Error creating article:', error);
			showAlert(error.message || 'An error occurred while creating the article', 'danger');
		} finally {
			// Re-enable form and reset button state
			submitBtn.disabled = false;
			btnText.style.display = 'inline-block';
			btnLoading.style.display = 'none';
		}
	});

	// Helper function to show alerts
	function showAlert(message, type) {
		// Remove any existing alerts
		const existingAlert = document.querySelector('.alert');
		if (existingAlert) {
			existingAlert.remove();
		}

		// Create alert element
		const alertDiv = document.createElement('div');
		alertDiv.className = `alert alert-${type} alert-dismissible fade show mt-3`;
		alertDiv.role = 'alert';
		alertDiv.innerHTML = `
            ${message}
            <button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Close"></button>
        `;

		// Insert alert before the form
		form.parentNode.insertBefore(alertDiv, form);

		// Auto-remove alert after 5 seconds
		setTimeout(() => {
			alertDiv.remove();
		}, 5000);
	}

	// Initialize counters on page load
	updateCounters();
});
