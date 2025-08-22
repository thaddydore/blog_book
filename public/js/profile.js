document.addEventListener('DOMContentLoaded', function () {
	// DOM Elements
	const editBtn = document.getElementById('editProfileBtn');
	const cancelBtn = document.getElementById('cancelEditBtn');
	const form = document.getElementById('profileForm');
	const inputs = form.querySelectorAll('input:not([type="email"]), textarea');
	const saveButton = document.getElementById('saveChangesBtn');

	// Toggle edit mode
	function toggleEditMode(edit) {
		inputs.forEach(input => {
			input.disabled = !edit;
		});

		// Toggle button visibility
		editBtn.classList.toggle('d-none', edit);
		cancelBtn.classList.toggle('d-none', !edit);
		saveButton.classList.toggle('d-none', !edit);
	}

	// Event Listeners
	editBtn.addEventListener('click', () => toggleEditMode(true));
	cancelBtn.addEventListener('click', () => {
		// Reset form values from data attributes
		inputs.forEach(input => {
			if (input.dataset.originalValue) {
				input.value = input.dataset.originalValue;
			}
		});
		toggleEditMode(false);
	});

	// Save original values when starting to edit
	editBtn.addEventListener('click', () => {
		inputs.forEach(input => {
			input.dataset.originalValue = input.value;
		});
	});

	// Form submission
	form.addEventListener('submit', async e => {
		e.preventDefault();

		// Disable save button and show loading state
		saveButton.disabled = true;
		saveButton.innerHTML =
			'<span class="spinner-border spinner-border-sm" role="status" aria-hidden="true"></span> Saving...';

		try {
			const formData = {
				firstName: form.querySelector('[name="firstName"]').value.trim(),
				lastName: form.querySelector('[name="lastName"]').value.trim(),
				bio: form.querySelector('[name="bio"]').value.trim(),
			};

			const response = await fetch(`/api/v1/user`, {
				method: 'PUT',
				headers: {
					'Content-Type': 'application/json',
				},
				body: JSON.stringify(formData),
			});

			const data = await response.json();

			if (response.ok) {
				// // Update UI with new values
				// inputs.forEach(input => {
				// 	if (input.dataset.originalValue) {
				// 		input.dataset.originalValue = input.value;
				// 	}
				// });

				// Show success message
				showAlert('Profile updated successfully!', 'success');
				toggleEditMode(false);
			} else {
				throw new Error(data.message || 'Failed to update profile');
			}
		} catch (error) {
			console.error('Update error:', error);
			showAlert(error.message || 'An error occurred while updating your profile', 'danger');
		} finally {
			// Re-enable save button
			saveButton.disabled = false;
			saveButton.textContent = 'Save Changes';
		}
	});

	// Helper function to show alerts
	function showAlert(message, type) {
		// Remove any existing alerts
		const existingAlert = document.querySelector('.alert');
		if (existingAlert) {
			existingAlert.remove();
		}

		// Create and show new alert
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
});
