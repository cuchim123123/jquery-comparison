document.addEventListener('DOMContentLoaded', () => {
    // Set version badge
    document.getElementById('version-badge').textContent = 'Vanilla JS Version';

    // Initialize all features
    initAddStudent();
    initSearch();
    initClearAll();
    initToggleStats();
    initDeleteStudent();
    initEditStudent();
    initCodeComparison();
    initCollapsePanels();

    // Add sample students
    addStudent('Wxrdie', 'wxrdie@email.com', 'A');
    addStudent('MCK', 'mck@email.com', 'C');
    addStudent('Tlinh', 'tlinh@email.com', 'B');

    showStatus('Dashboard ready!', 'success');
});

// ============ STUDENT MANAGEMENT ============

function addStudent(name, email, grade) {
    const list = document.getElementById('student-list');
    const li = document.createElement('li');
    li.className = 'grade-' + grade;
    li.setAttribute('data-grade', grade);
    li.innerHTML = `
        <div class="student-info">
            <span class="student-name">${name}</span>
            <span class="student-email">${email}</span>
        </div>
        <span class="student-grade">Grade ${grade}</span>
        <button class="edit-btn">Edit</button>
        <button class="delete-btn">Delete</button>`;
    list.appendChild(li);
    updateStats();
}

function updateStats() {
    const students = document.querySelectorAll('#student-list li');
    const total = students.length;
    const gradeA = document.querySelectorAll('#student-list li[data-grade="A"]').length;
    const gradeB = document.querySelectorAll('#student-list li[data-grade="B"]').length;
    const gradeCD = document.querySelectorAll('#student-list li[data-grade="C"], #student-list li[data-grade="D"]').length;

    document.getElementById('student-count').textContent = `(${total})`;
    document.getElementById('stat-total').textContent = total;
    document.getElementById('stat-a').textContent = gradeA;
    document.getElementById('stat-b').textContent = gradeB;
    document.getElementById('stat-c').textContent = gradeCD;
}

function showStatus(message, type) {
    const status = document.getElementById('status-message');
    status.textContent = message;
    status.className = 'status-message ' + type;
    status.style.display = 'block';
    setTimeout(() => {
        status.style.display = 'none';
    }, 3000);
}

// ============ FEATURE INITIALIZERS ============

function initAddStudent() {
    document.getElementById('add-student-btn').addEventListener('click', () => {
        const nameInput = document.getElementById('student-name');
        const emailInput = document.getElementById('student-email');
        const gradeInput = document.getElementById('student-grade');

        const name = nameInput.value.trim();
        const email = emailInput.value.trim();
        const grade = gradeInput.value;

        // Validation
        if (name.length < 2) {
            showStatus('Name must be at least 2 characters', 'error');
            nameInput.focus();
            return;
        }

        if (name.length > 50) {
            showStatus('Name must be less than 50 characters', 'error');
            nameInput.focus();
            return;
        }

        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            showStatus('Please enter a valid email address', 'error');
            emailInput.focus();
            return;
        }

        if (!grade) {
            showStatus('Please select a grade', 'error');
            gradeInput.focus();
            return;
        }

        addStudent(name, email, grade);
        // Clear form
        nameInput.value = '';
        emailInput.value = '';
        gradeInput.value = '';
        showStatus('Student added!', 'success');
    });
}

function initSearch() {
    const searchInput = document.getElementById('search-input');
    const noResults = document.getElementById('no-results');
    
    // Debounce function - waits 300ms after last keystroke
    const debounce = (fn, delay) => {
        let timeoutId;
        return function(...args) {
            clearTimeout(timeoutId);
            timeoutId = setTimeout(() => fn.apply(this, args), delay);
        };
    };

    const performSearch = function() {
        const query = this.value.toLowerCase();
        const students = document.querySelectorAll('#student-list li');
        let visibleCount = 0;
        
        students.forEach(student => {
            const name = student.querySelector('.student-name').textContent.toLowerCase();
            const isVisible = name.includes(query);
            student.style.display = isVisible ? '' : 'none';
            if (isVisible) visibleCount++;
        });
        
        // Show/hide no results message
        noResults.classList.toggle('hidden', visibleCount > 0 || students.length === 0);
    };

    searchInput.addEventListener('input', debounce(performSearch, 300));
}

function initClearAll() {
    document.getElementById('clear-all-btn').addEventListener('click', () => {
        document.getElementById('student-list').innerHTML = '';
        updateStats();
        showStatus('All students cleared', 'success');
    });
}

function initToggleStats() {
    document.getElementById('toggle-stats-btn').addEventListener('click', function() {
        document.getElementById('stats-panel').classList.toggle('hidden');
    });
}

function initDeleteStudent() {
    // Event delegation for delete buttons
    document.getElementById('student-list').addEventListener('click', (e) => {
        if (e.target.classList.contains('delete-btn')) {
            e.target.parentElement.remove();
            updateStats();
            showStatus('Student deleted', 'success');
        }
    });
}

function initEditStudent() {
    // Event delegation for edit buttons
    document.getElementById('student-list').addEventListener('click', (e) => {
        if (e.target.classList.contains('edit-btn')) {
            const li = e.target.parentElement;
            const nameEl = li.querySelector('.student-name');
            const emailEl = li.querySelector('.student-email');
            const gradeEl = li.querySelector('.student-grade');
            
            const currentName = nameEl.textContent;
            const currentEmail = emailEl.textContent;
            const currentGrade = li.getAttribute('data-grade');
            
            // Replace content with edit form
            li.innerHTML = `
                <div class="edit-form">
                    <input type="text" class="edit-name" value="${currentName}" placeholder="Name">
                    <input type="email" class="edit-email" value="${currentEmail}" placeholder="Email">
                    <select class="edit-grade">
                        <option value="A" ${currentGrade === 'A' ? 'selected' : ''}>Grade A</option>
                        <option value="B" ${currentGrade === 'B' ? 'selected' : ''}>Grade B</option>
                        <option value="C" ${currentGrade === 'C' ? 'selected' : ''}>Grade C</option>
                        <option value="D" ${currentGrade === 'D' ? 'selected' : ''}>Grade D</option>
                    </select>
                    <button class="save-btn">Save</button>
                    <button class="cancel-btn">Cancel</button>
                </div>`;
            
            // Store original values for cancel
            li.setAttribute('data-original-name', currentName);
            li.setAttribute('data-original-email', currentEmail);
            li.setAttribute('data-original-grade', currentGrade);
            li.classList.add('editing');
        }
        
        // Save edited student
        if (e.target.classList.contains('save-btn')) {
            const li = e.target.closest('li');
            const name = li.querySelector('.edit-name').value.trim();
            const email = li.querySelector('.edit-email').value.trim();
            const grade = li.querySelector('.edit-grade').value;
            
            if (name.length < 2) {
                showStatus('Name must be at least 2 characters', 'error');
                return;
            }
            
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(email)) {
                showStatus('Please enter a valid email', 'error');
                return;
            }
            
            // Update the student row
            li.className = 'grade-' + grade;
            li.setAttribute('data-grade', grade);
            li.innerHTML = `
                <div class="student-info">
                    <span class="student-name">${name}</span>
                    <span class="student-email">${email}</span>
                </div>
                <span class="student-grade">Grade ${grade}</span>
                <button class="edit-btn">Edit</button>
                <button class="delete-btn">Delete</button>`;
            
            updateStats();
            showStatus('Student updated!', 'success');
        }
        
        // Cancel editing
        if (e.target.classList.contains('cancel-btn')) {
            const li = e.target.closest('li');
            const name = li.getAttribute('data-original-name');
            const email = li.getAttribute('data-original-email');
            const grade = li.getAttribute('data-original-grade');
            
            li.className = 'grade-' + grade;
            li.setAttribute('data-grade', grade);
            li.innerHTML = `
                <div class="student-info">
                    <span class="student-name">${name}</span>
                    <span class="student-email">${email}</span>
                </div>
                <span class="student-grade">Grade ${grade}</span>
                <button class="edit-btn">Edit</button>
                <button class="delete-btn">Delete</button>`;
            
            li.classList.remove('editing');
            showStatus('Edit cancelled', 'success');
        }
    });
}

// ============ CODE COMPARISON ============

function initCodeComparison() {
    // Feature list click handlers
    document.querySelectorAll('.feature-item').forEach(item => {
        item.addEventListener('click', function() {
            document.querySelectorAll('.feature-item').forEach(i => i.classList.remove('active'));
            this.classList.add('active');
            showCode(this.getAttribute('data-feature'));
        });
    });

    // Fullscreen toggle
    document.getElementById('fullscreen-btn').addEventListener('click', function() {
        const panel = document.getElementById('code-panel');
        const collapseBtn = document.getElementById('code-collapse-btn');
        
        // Remove collapsed state when entering fullscreen
        if (!panel.classList.contains('fullscreen')) {
            panel.classList.remove('collapsed');
            collapseBtn.textContent = 'Collapse';
        }
        
        panel.classList.toggle('fullscreen');
        this.textContent = panel.classList.contains('fullscreen') ? 'Exit' : 'Fullscreen';
    });
}

function showCode(feature) {
    const code = codeExamples[feature];
    if (code) {
        const vanillaEl = document.getElementById('vanilla-code');
        const jqueryEl = document.getElementById('jquery-code');
        
        vanillaEl.textContent = code.vanilla;
        jqueryEl.textContent = code.jquery;
        
        // Re-run Prism syntax highlighting
        Prism.highlightElement(vanillaEl);
        Prism.highlightElement(jqueryEl);
    }
}

// ============ COLLAPSIBLE PANELS ============

function initCollapsePanels() {
    // Dashboard panel collapse
    const dashboardBtn = document.getElementById('dashboard-collapse-btn');
    const dashboardPanel = document.querySelector('.dashboard-panel');
    
    dashboardBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        dashboardPanel.classList.toggle('collapsed');
        dashboardBtn.textContent = dashboardPanel.classList.contains('collapsed') ? 'Expand' : 'Collapse';
    });

    // Code panel collapse
    const codeBtn = document.getElementById('code-collapse-btn');
    const codePanel = document.getElementById('code-panel');
    
    codeBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        codePanel.classList.toggle('collapsed');
        codeBtn.textContent = codePanel.classList.contains('collapsed') ? 'Expand' : 'Collapse';
    });
}
