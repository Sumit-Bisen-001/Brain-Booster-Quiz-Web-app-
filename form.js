
        // Elements
        const forms = document.getElementById('forms');
        const btnSignIn = document.getElementById('btnSignIn');
        const btnSignUp = document.getElementById('btnSignUp');
        const signinForm = document.getElementById('signinForm');
        const signupForm = document.getElementById('signupForm');

        // Switch view helpers
        function showSignIn() {
            forms.style.transform = 'translateX(0%)';
            btnSignIn.classList.add('active');
            btnSignUp.classList.remove('active');
            btnSignIn.setAttribute('aria-selected', 'true');
            btnSignUp.setAttribute('aria-selected', 'false');
            // focus first input for convenience
            setTimeout(() => document.getElementById('si-email').focus(), 220);
        }
        function showSignUp() {
            forms.style.transform = 'translateX(-50%)';
            btnSignUp.classList.add('active');
            btnSignIn.classList.remove('active');
            btnSignUp.setAttribute('aria-selected', 'true');
            btnSignIn.setAttribute('aria-selected', 'false');
            setTimeout(() => document.getElementById('su-name').focus(), 220);
        }

        // Attach events to toggle buttons
        btnSignIn.addEventListener('click', (e) => {
            e.preventDefault();
            showSignIn();
        });
        btnSignUp.addEventListener('click', (e) => {
            e.preventDefault();
            showSignUp();
        });

        // Demo submit handlers (prevent actual reload) + simple validation + demo feedback
        signinForm.addEventListener('submit', function (e) {
            e.preventDefault();
            const email = document.getElementById('si-email').value.trim();
            const pass = document.getElementById('si-pass').value;
            if (!email || pass.length < 6) {
                alert('Please enter a valid email and password (min 6 chars).');
                return;
            }
            // Demo success
            alert(`Signed in (demo):\nEmail: ${email}`);
            signinForm.reset();
        });

        signupForm.addEventListener('submit', function (e) {
            e.preventDefault();
            const name = document.getElementById('su-name').value.trim();
            const email = document.getElementById('su-email').value.trim();
            const pass = document.getElementById('su-pass').value;
            if (!name || !email || pass.length < 6) {
                alert('Please fill all required fields. Password must be at least 6 characters.');
                return;
            }
            // Demo success
            alert(`Account created (demo):\nName: ${name}\nEmail: ${email}`);
            signupForm.reset();
            // automatically show sign-in after sign up for convenience
            showSignIn();
        });

        // keyboard: allow Esc to reset to sign in
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') showSignIn();
        });

        // initial focus
        setTimeout(() => document.getElementById('si-email').focus(), 200);
    