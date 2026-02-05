/**
 * JQUERY - Main App
 * Student Admin Dashboard
 */

$(document).ready(() => {
    // Set version badge
    $('#version-badge').text('jQuery Version');

    // Initialize all features
    initAddStudent();
    initSearch();
    initClearAll();
    initToggleStats();
    initDeleteStudent();
    initCodeComparison();
    initCollapsePanels();

    // Add sample students
    addStudent('John Doe', 'john@email.com', 'A');
    addStudent('Jane Smith', 'jane@email.com', 'B');
    addStudent('Bob Wilson', 'bob@email.com', 'A');

    showStatus('Dashboard ready!', 'success');
});

// ============ STUDENT MANAGEMENT ============

function addStudent(name, email, grade) {
    const $li = $('<li>', {
        class: 'grade-' + grade,
        'data-grade': grade
    }).html(`
        <div class="student-info">
            <span class="student-name">${name}</span>
            <span class="student-email">${email}</span>
        </div>
        <span class="student-grade">Grade ${grade}</span>
        <button class="delete-btn">Delete</button>`);
    $('#student-list').append($li);
    updateStats();
}

function updateStats() {
    const total = $('#student-list li').length;
    const gradeA = $('#student-list li[data-grade="A"]').length;
    const gradeB = $('#student-list li[data-grade="B"]').length;
    const gradeCD = $('#student-list li[data-grade="C"], #student-list li[data-grade="D"]').length;

    $('#student-count').text(`(${total})`);
    $('#stat-total').text(total);
    $('#stat-a').text(gradeA);
    $('#stat-b').text(gradeB);
    $('#stat-c').text(gradeCD);
}

function showStatus(message, type) {
    const $status = $('#status-message');
    $status.text(message)
        .removeClass()
        .addClass('status-message ' + type)
        .show();
    setTimeout(() => $status.hide(), 3000);
}

// ============ FEATURE INITIALIZERS ============

function initAddStudent() {
    $('#add-student-btn').click(() => {
        const $nameInput = $('#student-name');
        const $emailInput = $('#student-email');
        const $gradeInput = $('#student-grade');

        const name = $nameInput.val().trim();
        const email = $emailInput.val().trim();
        const grade = $gradeInput.val();

        // Validation
        if (name.length < 2) {
            showStatus('Name must be at least 2 characters', 'error');
            $nameInput.focus();
            return;
        }

        if (name.length > 50) {
            showStatus('Name must be less than 50 characters', 'error');
            $nameInput.focus();
            return;
        }

        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            showStatus('Please enter a valid email address', 'error');
            $emailInput.focus();
            return;
        }

        if (!grade) {
            showStatus('Please select a grade', 'error');
            $gradeInput.focus();
            return;
        }

        addStudent(name, email, grade);
        // Clear form
        $nameInput.val('');
        $emailInput.val('');
        $gradeInput.val('');
        showStatus('Student added!', 'success');
    });
}

function initSearch() {
    const $noResults = $('#no-results');
    
    // Debounce function - waits 300ms after last keystroke
    const debounce = (fn, delay) => {
        let timeoutId;
        return function(...args) {
            clearTimeout(timeoutId);
            timeoutId = setTimeout(() => fn.apply(this, args), delay);
        };
    };

    const performSearch = function() {
        const query = $(this).val().toLowerCase();
        const $students = $('#student-list li');
        let visibleCount = 0;
        
        $students.each(function() {
            const name = $(this).find('.student-name').text().toLowerCase();
            const isVisible = name.includes(query);
            $(this).toggle(isVisible);
            if (isVisible) visibleCount++;
        });
        
        // Show/hide no results message
        $noResults.toggleClass('hidden', visibleCount > 0 || $students.length === 0);
    };

    $('#search-input').on('input', debounce(performSearch, 300));
}

function initClearAll() {
    $('#clear-all-btn').click(() => {
        $('#student-list').empty();
        updateStats();
        showStatus('All students cleared', 'success');
    });
}

function initToggleStats() {
    $('#toggle-stats-btn').click(() => {
        $('#stats-panel').toggleClass('hidden');
    });
}

function initDeleteStudent() {
    // Event delegation for delete buttons
    $('#student-list').on('click', '.delete-btn', function() {
        $(this).parent().remove();
        updateStats();
        showStatus('Student deleted', 'success');
    });
}

// ============ CODE COMPARISON ============

function initCodeComparison() {
    // Feature list click handlers
    $('.feature-item').click(function() {
        $('.feature-item').removeClass('active');
        $(this).addClass('active');
        showCode($(this).data('feature'));
    });

    // Fullscreen toggle
    $('#fullscreen-btn').click(function() {
        const $panel = $('#code-panel');
        const $collapseBtn = $('#code-collapse-btn');
        
        // Remove collapsed state when entering fullscreen
        if (!$panel.hasClass('fullscreen')) {
            $panel.removeClass('collapsed');
            $collapseBtn.text('Collapse');
        }
        
        $panel.toggleClass('fullscreen');
        $(this).text($panel.hasClass('fullscreen') ? 'Exit' : 'Fullscreen');
    });
}

function showCode(feature) {
    const code = codeExamples[feature];
    if (code) {
        const $vanillaEl = $('#vanilla-code');
        const $jqueryEl = $('#jquery-code');
        
        $vanillaEl.text(code.vanilla);
        $jqueryEl.text(code.jquery);
        
        // Re-run Prism syntax highlighting
        Prism.highlightElement($vanillaEl[0]);
        Prism.highlightElement($jqueryEl[0]);
    }
}

// ============ COLLAPSIBLE PANELS ============

function initCollapsePanels() {
    // Dashboard panel collapse
    $('#dashboard-collapse-btn').click(function(e) {
        e.stopPropagation();
        const $panel = $('.dashboard-panel');
        $panel.toggleClass('collapsed');
        $(this).text($panel.hasClass('collapsed') ? 'Expand' : 'Collapse');
    });

    // Code panel collapse
    $('#code-collapse-btn').click(function(e) {
        e.stopPropagation();
        const $panel = $('#code-panel');
        $panel.toggleClass('collapsed');
        $(this).text($panel.hasClass('collapsed') ? 'Expand' : 'Collapse');
    });
}
