/**
 * CODE EXAMPLES - Shared between Vanilla and jQuery versions
 * Contains all code snippets for the comparison panel
 */

const codeExamples = {
    initDashboard: {
        vanilla: `// Initialize Dashboard - vanilla/app.js
document.addEventListener('DOMContentLoaded', () => {
    // Set version badge
    document.getElementById('version-badge').textContent = 'Vanilla JS Version';

    // Initialize all features
    initAddStudent();
    initSearch();
    initClearAll();
    initToggleStats();
    initDeleteStudent();
    initCodeComparison();

    // Add sample students
    addStudent('John Doe', 'john@email.com', 'A');

    showStatus('Dashboard ready!', 'success');
});`,
        jquery: `// Initialize Dashboard - jquery/app.js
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

    // Add sample students
    addStudent('John Doe', 'john@email.com', 'A');

    showStatus('Dashboard ready!', 'success');
});`
    },
    countByGrade: {
        vanilla: `// Count Students by Grade - vanilla/app.js
const students = document.querySelectorAll('#student-list li');
const total = students.length;
const gradeA = document.querySelectorAll('#student-list li[data-grade="A"]').length;
const gradeB = document.querySelectorAll('#student-list li[data-grade="B"]').length;`,
        jquery: `// Count Students by Grade - jquery/app.js
const total = $('#student-list li').length;
const gradeA = $('#student-list li[data-grade="A"]').length;
const gradeB = $('#student-list li[data-grade="B"]').length;`
    },
    addStudentBtn: {
        vanilla: `// Add Student Button - vanilla/app.js
document.getElementById('add-student-btn').addEventListener('click', () => {
    const name = document.getElementById('student-name').value;
    const email = document.getElementById('student-email').value;
    const grade = document.getElementById('student-grade').value;

    if (name && email && grade) {
        addStudent(name, email, grade);
        showStatus('Student added!', 'success');
    }
});`,
        jquery: `// Add Student Button - jquery/app.js
$('#add-student-btn').click(() => {
    const name = $('#student-name').val();
    const email = $('#student-email').val();
    const grade = $('#student-grade').val();

    if (name && email && grade) {
        addStudent(name, email, grade);
        showStatus('Student added!', 'success');
    }
});`
    },
    formInputs: {
        vanilla: `// Read & Clear Form Inputs - vanilla/app.js
// Get values
const name = document.getElementById('student-name').value;
const email = document.getElementById('student-email').value;
const grade = document.getElementById('student-grade').value;

// Clear values after adding
document.getElementById('student-name').value = '';
document.getElementById('student-email').value = '';
document.getElementById('student-grade').value = '';`,
        jquery: `// Read & Clear Form Inputs - jquery/app.js
// Get values
const name = $('#student-name').val();
const email = $('#student-email').val();
const grade = $('#student-grade').val();

// Clear values after adding
$('#student-name').val('');
$('#student-email').val('');
$('#student-grade').val('');`
    },
    createRow: {
        vanilla: `// Create Student Row - vanilla/app.js
const li = document.createElement('li');
li.className = 'grade-' + grade;
li.setAttribute('data-grade', grade);
li.innerHTML = \`
    <div class="student-info">
        <span class="student-name">\${name}</span>
        <span class="student-email">\${email}</span>
    </div>
    <span class="student-grade">Grade \${grade}</span>
    <button class="delete-btn">Delete</button>\`;

document.getElementById('student-list').appendChild(li);`,
        jquery: `// Create Student Row - jquery/app.js
const $li = $('<li>', {
    class: 'grade-' + grade,
    'data-grade': grade
}).html(\`
    <div class="student-info">
        <span class="student-name">\${name}</span>
        <span class="student-email">\${email}</span>
    </div>
    <span class="student-grade">Grade \${grade}</span>
    <button class="delete-btn">Delete</button>\`);

$('#student-list').append($li);`
    },
    deleteStudent: {
        vanilla: `// Delete Student / Clear All - vanilla/app.js
// Delete single student
e.target.parentElement.remove();
updateStats();
showStatus('Student deleted', 'success');

// Clear all students
document.getElementById('student-list').innerHTML = '';`,
        jquery: `// Delete Student / Clear All - jquery/app.js
// Delete single student
$(this).parent().remove();
updateStats();
showStatus('Student deleted', 'success');

// Clear all students
$('#student-list').empty();`
    },
    toggleStats: {
        vanilla: `// Toggle Stats Panel - vanilla/app.js
document.getElementById('toggle-stats-btn').addEventListener('click', function() {
    document.getElementById('stats-panel').classList.toggle('hidden');
});`,
        jquery: `// Toggle Stats Panel - jquery/app.js
$('#toggle-stats-btn').click(() => {
    $('#stats-panel').toggleClass('hidden');
});`
    },
    showHideResults: {
        vanilla: `// Show/Hide Search Results - vanilla/app.js
// Show matching, hide non-matching
if (name.includes(query)) {
    student.style.display = '';
} else {
    student.style.display = 'none';
}

// Or using ternary:
student.style.display = name.includes(query) ? '' : 'none';`,
        jquery: `// Show/Hide Search Results - jquery/app.js
if (name.includes(query)) {
    $(this).show();
} else {
    $(this).hide();
}

// Or using toggle with condition:
$(this).toggle(name.includes(query));`
    },
    loopStudents: {
        vanilla: `// Loop Through Students - vanilla/app.js
const students = document.querySelectorAll('#student-list li');
students.forEach(student => {
    const name = student.querySelector('.student-name').textContent.toLowerCase();
    student.style.display = name.includes(query) ? '' : 'none';
});`,
        jquery: `// Loop Through Students - jquery/app.js
$('#student-list li').each(function() {
    const name = $(this).find('.student-name').text().toLowerCase();
    $(this).toggle(name.includes(query));
});`
    },
    searchByName: {
        vanilla: `// Search Students by Name - vanilla/app.js
// (Actual code uses debounce for performance)
document.getElementById('search-input').addEventListener('input', function() {
    const query = this.value.toLowerCase();
    const students = document.querySelectorAll('#student-list li');
    let visibleCount = 0;
    
    students.forEach(student => {
        const name = student.querySelector('.student-name').textContent.toLowerCase();
        const isVisible = name.includes(query);
        student.style.display = isVisible ? '' : 'none';
        if (isVisible) visibleCount++;
    });
    
    // Show "no results" message if nothing matches
    document.getElementById('no-results').classList.toggle('hidden', visibleCount > 0);
});`,
        jquery: `// Search Students by Name - jquery/app.js
// (Actual code uses debounce for performance)
$('#search-input').on('input', function() {
    const query = $(this).val().toLowerCase();
    let visibleCount = 0;
    
    $('#student-list li').each(function() {
        const name = $(this).find('.student-name').text().toLowerCase();
        const isVisible = name.includes(query);
        $(this).toggle(isVisible);
        if (isVisible) visibleCount++;
    });
    
    // Show "no results" message if nothing matches
    $('#no-results').toggleClass('hidden', visibleCount > 0);
});`
    },
    handleDelete: {
        vanilla: `// Handle Delete Buttons - vanilla/app.js
// Event delegation - one listener on parent
document.getElementById('student-list').addEventListener('click', (e) => {
    if (e.target.classList.contains('delete-btn')) {
        e.target.parentElement.remove();
        updateStats();
        showStatus('Student deleted', 'success');
    }
});`,
        jquery: `// Handle Delete Buttons - jquery/app.js
// Event delegation - one listener on parent
$('#student-list').on('click', '.delete-btn', function() {
    $(this).parent().remove();
    updateStats();
    showStatus('Student deleted', 'success');
});`
    },
    fadeEffects: {
        vanilla: `// Fade Effects - Vanilla JS approach
// Vanilla JS requires manual CSS transitions
function fadeOut(element, duration, callback) {
    element.style.transition = \`opacity \${duration}ms\`;
    element.style.opacity = '0';
    setTimeout(() => {
        element.style.display = 'none';
        if (callback) callback();
    }, duration);
}

// Usage: fadeOut(element, 300, () => console.log('done'));`,
        jquery: `// Fade Effects - jQuery approach
// jQuery has built-in animation methods
$element.fadeOut(300, () => console.log('done'));

// More jQuery animations:
$el.fadeIn(300);      // Fade in
$el.fadeOut(300);     // Fade out  
$el.slideUp(300);     // Slide up (hide)
$el.slideDown(300);   // Slide down (show)
$el.animate({ opacity: 0.5 }, 300);  // Custom`
    }
};
