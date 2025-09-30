document.addEventListener("DOMContentLoaded", function () {
    const alerts = document.querySelectorAll(".alert-dismissible");
    alerts.forEach((alert) => {
        setTimeout(() => {
            const bsAlert = new bootstrap.Alert(alert);
            bsAlert.close();
        }, 5000);
    });

    const categorySelect = document.querySelector("select[onchange]");
    if (categorySelect) {
        categorySelect.addEventListener("change", function () {
            if (this.value && this.value !== "Choose...") {
                window.location.href =
                    "/category/" + encodeURIComponent(this.value);
            }
        });
    }

    const searchForms = document.querySelectorAll('form[action="/search"]');
    searchForms.forEach((form) => {
        form.addEventListener("submit", function (e) {
            const input = this.querySelector('input[name="searchQuery"]');
            if (!input.value.trim()) {
                e.preventDefault();
                alert("Please enter a cocktail name to search");
            }
        });
    });
});
