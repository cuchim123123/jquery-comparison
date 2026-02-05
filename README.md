# Vanilla JS vs jQuery Comparison

A Student Admin Dashboard demonstrating 12 syntax-level conversions between Vanilla JavaScript and jQuery.

---

## Project Structure

```
jquery comparison/
├── index.html          # Shared HTML (switch version in script path)
├── style.css           # Shared styles
├── code-examples.js    # Code snippets for comparison panel
├── vanilla/
│   └── app.js          # Vanilla JavaScript implementation
└── jquery/
    └── app.js          # jQuery implementation
```

**To switch versions:** Change `vanilla/app.js` to `jquery/app.js` in `index.html`.

---

## Feature Comparison Table

| # | Feature | Vanilla JS | jQuery | Core jQuery Concept |
|---|---------|-----------|--------|---------------------|
| 1 | Initialize Dashboard | `DOMContentLoaded` | `$(document).ready()` | Document Ready |
| 2 | Count by Grade | `querySelectorAll().length` | `$().length` | Selector + Property |
| 3 | Add Student Button | `addEventListener('click')` | `.click()` | Event Shorthand |
| 4 | Form Inputs | `.value` | `.val()` | Getter/Setter Methods |
| 5 | Create Row | `createElement` + `innerHTML` | `$('<li>')` + `.html()` | Element Creation |
| 6 | Delete / Clear | `.remove()` + `innerHTML = ''` | `.remove()` + `.empty()` | DOM Removal |
| 7 | Toggle Stats | `.classList.toggle()` | `.toggleClass()` | Class Manipulation |
| 8 | Show/Hide | `style.display` | `.show()` / `.hide()` | Display Methods |
| 9 | Loop Students | `.forEach()` | `.each()` | Iteration |
| 10 | Search by Name | `addEventListener('input')` | `.on('input')` | Event Binding |
| 11 | Handle Delete | Event delegation on parent | `.on('click', selector)` | Event Delegation |
| 12 | Fade Effects | CSS transitions + setTimeout | `.fadeOut()` | Built-in Animations |

---

## Detailed Feature Documentation

### 1. Initialize Dashboard
**Purpose:** Run code when the DOM is fully loaded.

| Vanilla JS | jQuery |
|-----------|--------|
| `document.addEventListener('DOMContentLoaded', () => { })` | `$(document).ready(() => { })` |

**jQuery Concept:** `$(document).ready()` is the standard way to ensure DOM is ready. Shorthand: `$(() => { })`.

---

### 2. Count Students by Grade
**Purpose:** Select elements and count them using attribute selectors.

| Vanilla JS | jQuery |
|-----------|--------|
| `document.querySelectorAll('#list li[data-grade="A"]').length` | `$('#list li[data-grade="A"]').length` |

**jQuery Concept:** jQuery uses CSS selectors. The `.length` property works the same way.

---

### 3. Add Student Button
**Purpose:** Attach a click event handler to a button.

| Vanilla JS | jQuery |
|-----------|--------|
| `element.addEventListener('click', handler)` | `$element.click(handler)` |

**jQuery Concept:** `.click()` is a shorthand for `.on('click')`. Other shorthands: `.focus()`, `.blur()`, `.submit()`.

---

### 4. Read & Clear Form Inputs
**Purpose:** Get and set form input values.

| Vanilla JS | jQuery |
|-----------|--------|
| `element.value` (get) | `$element.val()` (get) |
| `element.value = ''` (set) | `$element.val('')` (set) |

**jQuery Concept:** `.val()` is a getter/setter method. No arguments = get, with argument = set.

---

### 5. Create Student Row
**Purpose:** Dynamically create and append DOM elements.

| Vanilla JS | jQuery |
|-----------|--------|
| `document.createElement('li')` | `$('<li>')` |
| `element.innerHTML = html` | `$element.html(html)` |
| `parent.appendChild(child)` | `$parent.append($child)` |

**jQuery Concept:** `$('<tag>')` creates elements. `.html()` sets innerHTML. `.append()` adds to end.

---

### 6. Delete Student / Clear All
**Purpose:** Remove elements from the DOM.

| Vanilla JS | jQuery |
|-----------|--------|
| `element.remove()` | `$element.remove()` |
| `parent.innerHTML = ''` | `$parent.empty()` |

**jQuery Concept:** `.remove()` deletes the element. `.empty()` removes all children but keeps the parent.

---

### 7. Toggle Stats Panel
**Purpose:** Show/hide an element by toggling a CSS class.

| Vanilla JS | jQuery |
|-----------|--------|
| `element.classList.toggle('hidden')` | `$element.toggleClass('hidden')` |
| `element.classList.add('active')` | `$element.addClass('active')` |
| `element.classList.remove('active')` | `$element.removeClass('active')` |

**jQuery Concept:** `.toggleClass()`, `.addClass()`, `.removeClass()` for class manipulation.

---

### 8. Show/Hide Search Results
**Purpose:** Control element visibility.

| Vanilla JS | jQuery |
|-----------|--------|
| `element.style.display = 'none'` | `$element.hide()` |
| `element.style.display = ''` | `$element.show()` |
| Conditional: manual if/else | `$element.toggle(condition)` |

**jQuery Concept:** `.show()`, `.hide()`, `.toggle()` control display. `.toggle(boolean)` shows if true.

---

### 9. Loop Through Students
**Purpose:** Iterate over a collection of elements.

| Vanilla JS | jQuery |
|-----------|--------|
| `nodeList.forEach((el, index) => { })` | `$collection.each(function() { })` |
| Access: `el` | Access: `$(this)` |

**jQuery Concept:** `.each()` iterates over jQuery objects. Use `$(this)` inside callback to access current element as jQuery object.

---

### 10. Search Students by Name
**Purpose:** Listen for input changes and filter content.

| Vanilla JS | jQuery |
|-----------|--------|
| `el.addEventListener('input', fn)` | `$el.on('input', fn)` |
| `this.value` | `$(this).val()` |
| `el.textContent` | `$el.text()` |

**jQuery Concept:** `.on()` is the general event binding method. `.text()` gets/sets text content.

---

### 11. Handle Delete Buttons
**Purpose:** Use event delegation for dynamically added elements.

| Vanilla JS | jQuery |
|-----------|--------|
| `parent.addEventListener('click', (e) => { if (e.target.matches('.btn')) { } })` | `$parent.on('click', '.btn', function() { })` |

**jQuery Concept:** `.on('event', 'selector', handler)` delegates events. Essential for dynamic content.

---

### 12. Fade Effects
**Purpose:** Animate element visibility with fade transitions.

| Vanilla JS | jQuery |
|-----------|--------|
| Manual CSS transitions + setTimeout | `.fadeIn()`, `.fadeOut()` |
| Complex custom code | `.slideUp()`, `.slideDown()` |
| Even more complex | `.animate({ prop: val }, duration)` |

**jQuery Concept:** Built-in animation methods. All accept duration and callback: `.fadeOut(300, callback)`.

---

## Key jQuery Concepts Summary

| Concept | Description |
|---------|-------------|
| **$()** | The jQuery function - selects elements or creates new ones |
| **Chaining** | Methods return jQuery objects: `$el.addClass('x').show().text('hi')` |
| **Getter/Setter** | Same method gets or sets: `.val()` vs `.val('text')` |
| **Implicit Iteration** | Methods apply to all matched elements automatically |
| **$(this)** | Wrap `this` in `$()` to use jQuery methods inside callbacks |
| **Event Delegation** | `.on('event', 'child-selector', handler)` for dynamic elements |

---

## How to Use

1. Open `index.html` in a browser
2. Use the dashboard on the left to manage students
3. Click any feature on the right to see side-by-side code comparison
4. Toggle between Vanilla/jQuery versions by editing the script path in `index.html`

---

## Files Modified When Switching Versions

Only **one line** needs to change in `index.html`:

```html
<!-- Vanilla Version -->
<script src="vanilla/app.js"></script>

<!-- jQuery Version -->
<script src="jquery/app.js"></script>
```

Both versions use the same HTML, CSS, and code-examples.js.
