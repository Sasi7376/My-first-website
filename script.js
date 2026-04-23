document.getElementById('contactForm').addEventListener('submit', function(event) {
    // Prevent the actual form submission (no backend required)
    event.preventDefault();

    // Get the form and feedback elements
    const form = event.target;
    const feedback = document.getElementById('formFeedback');

    // In a real scenario, you would gather data here:
    // const formData = new FormData(form);

    // Hide the form and show the success message
    form.style.display = 'none';
    feedback.classList.remove('hidden');

    // Log the interaction for debugging
    console.log("Form submitted successfully!");
});