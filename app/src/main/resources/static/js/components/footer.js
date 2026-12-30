
function renderFooter() {
    const footer = document.getElementById("footer");

    if (!footer) {
        return;
    }

    footer.innerHTML = `
        <footer class="footer">

            <div class="footer-brand">
                <h3>Clinic Management System</h3>
                <p>
                    Providing accessible and organized healthcare
                    management services.
                </p>
                <p>&copy; Copyright ${new Date().getFullYear()} Clinic Management System.</p>
            </div>

            <div class="footer-links">

                <div class="footer-column">
                    <h4>Company</h4>
                    <a href="#">About</a>
                    <a href="#">Careers</a>
                    <a href="#">Press</a>
                </div>

                <div class="footer-column">
                    <h4>Support</h4>
                    <a href="#">Account</a>
                    <a href="#">Help Center</a>
                    <a href="#">Contact</a>
                </div>

                <div class="footer-column">
                    <h4>Legals</h4>
                    <a href="#">Terms</a>
                    <a href="#">Privacy Policy</a>
                    <a href="#">Licensing</a>
                </div>

            </div>

        </footer>
    `;
}

// Render footer when the file loads
renderFooter();
