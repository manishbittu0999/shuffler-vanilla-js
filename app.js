// State Management
let namesList = JSON.parse(localStorage.getItem('js_names_list_cache')) || [];
let lastShuffledResults = JSON.parse(localStorage.getItem('js_shuffled_results_cache')) || [];

// DOM Elements
const nameForm = document.getElementById('name-form');
const nameInput = document.getElementById('name-input');
const namesListUl = document.getElementById('names-list');
const namesCountSpan = document.getElementById('names-count');
const btnClearAll = document.getElementById('btn-clear-all');
const btnShuffle = document.getElementById('btn-shuffle');

const resultsListOl = document.getElementById('results-list');
const resultsEmptyState = document.getElementById('results-empty-state');
const shuffleAnimationContainer = document.getElementById('shuffle-animation-container');
const resultsFooter = document.getElementById('results-footer');
const btnCopy = document.getElementById('btn-copy');
const btnExportCsv = document.getElementById('btn-export-csv');

// DOM Elements for Results Panel Header
const resultsHeader = document.getElementById('results-header');
const btnClearResults = document.getElementById('btn-clear-results');

// Initialize Lucide Icons & load cached items
document.addEventListener('DOMContentLoaded', () => {
    lucide.createIcons();
    updateUI();
    if (lastShuffledResults.length > 0) {
        renderResults(lastShuffledResults, false);
    } else {
        clearResults();
    }
});

// Add Name Form Handler
nameForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = nameInput.value.trim();
    
    if (name) {
        addName(name);
        nameInput.value = '';
        nameInput.focus();
    }
});

// Clear All Handler (Left Side - Add Names)
btnClearAll.addEventListener('click', () => {
    namesList = [];
    localStorage.removeItem('js_names_list_cache');
    updateUI();
});

// Clear Results Handler (Right Side - Shuffled Results)
btnClearResults.addEventListener('click', () => {
    clearResults();
});

// Delete individual name delegation
namesListUl.addEventListener('click', (e) => {
    const removeBtn = e.target.closest('.btn-remove');
    if (!removeBtn) return;
    
    const index = parseInt(removeBtn.dataset.index, 10);
    deleteName(index);
});

// Pure JavaScript Shuffle Handler
btnShuffle.addEventListener('click', () => {
    if (namesList.length === 0) return;

    // Show shuffling loading screen
    showShufflingState();

    // Perform Fisher-Yates Shuffling Algorithm on a copy of namesList
    const namesToShuffle = [...namesList];
    
    // Fisher-Yates Shuffle
    for (let i = namesToShuffle.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [namesToShuffle[i], namesToShuffle[j]] = [namesToShuffle[j], namesToShuffle[i]];
    }

    // Format with sequential numbers starting from 1
    const shuffledData = namesToShuffle.map((name, index) => ({
        number: index + 1,
        name: name
    }));

    lastShuffledResults = shuffledData;
    localStorage.setItem('js_shuffled_results_cache', JSON.stringify(shuffledData));

    // Add a slight delay (1.2s) to make the shuffle visual effect satisfy the user
    setTimeout(() => {
        renderResults(shuffledData, true);
    }, 1200);
});

// Copy to Clipboard
btnCopy.addEventListener('click', () => {
    if (lastShuffledResults.length === 0) return;

    const textToCopy = lastShuffledResults
        .map(item => `${item.number}. ${item.name}`)
        .join('\n');

    navigator.clipboard.writeText(textToCopy)
        .then(() => {
            const originalHTML = btnCopy.innerHTML;
            btnCopy.innerHTML = `<i data-lucide="check" style="color: var(--success)"></i> Copied!`;
            lucide.createIcons();
            btnCopy.style.borderColor = 'var(--success)';

            setTimeout(() => {
                btnCopy.innerHTML = originalHTML;
                btnCopy.style.borderColor = '';
                lucide.createIcons();
            }, 2000);
        })
        .catch(err => {
            console.error('Failed to copy text: ', err);
            alert('Failed to copy to clipboard.');
        });
});

// Export to CSV
btnExportCsv.addEventListener('click', () => {
    if (lastShuffledResults.length === 0) return;

    // Build CSV Content
    const csvRows = [['Serial Number', 'Name']];
    lastShuffledResults.forEach(item => {
        // Escape quotes just in case
        const cleanName = item.name.replace(/"/g, '""');
        csvRows.push([item.number, `"${cleanName}"`]);
    });

    const csvContent = "data:text/csv;charset=utf-8," 
        + csvRows.map(e => e.join(",")).join("\n");

    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", "shuffled_names_list.csv");
    document.body.appendChild(link); // Required for FF

    link.click();
    document.body.removeChild(link);
});

// Helper Functions
function addName(name) {
    namesList.push(name);
    localStorage.setItem('js_names_list_cache', JSON.stringify(namesList));
    updateUI();
}

function deleteName(index) {
    namesList.splice(index, 1);
    localStorage.setItem('js_names_list_cache', JSON.stringify(namesList));
    updateUI();
}

function updateUI() {
    namesCountSpan.textContent = namesList.length;
    
    if (namesList.length === 0) {
        namesListUl.innerHTML = `
            <li class="empty-state">
                <i data-lucide="users"></i>
                <p>No names added yet. Start by entering names above!</p>
            </li>
        `;
        btnShuffle.disabled = true;
        btnClearAll.style.display = 'none';
    } else {
        btnClearAll.style.display = 'inline-flex';
        btnShuffle.disabled = false;
        
        namesListUl.innerHTML = namesList.map((name, index) => `
            <li class="name-item">
                <span class="name-item-text">${escapeHtml(name)}</span>
                <button type="button" class="btn-remove" data-index="${index}" aria-label="Remove ${escapeHtml(name)}">
                    <i data-lucide="x"></i>
                </button>
            </li>
        `).join('');
    }
    
    // Refresh icons
    lucide.createIcons();
}

function showShufflingState() {
    resultsEmptyState.classList.add('hidden');
    resultsListOl.classList.add('hidden');
    resultsFooter.classList.add('hidden');
    resultsHeader.classList.add('hidden');
    shuffleAnimationContainer.classList.remove('hidden');
    
    // Disable inputs and buttons during shuffling
    toggleControls(true);
}

function resetToPreShuffleState() {
    toggleControls(false);
    shuffleAnimationContainer.classList.add('hidden');
    if (lastShuffledResults.length > 0) {
        resultsListOl.classList.remove('hidden');
        resultsFooter.classList.remove('hidden');
        resultsHeader.classList.remove('hidden');
    } else {
        resultsEmptyState.classList.remove('hidden');
    }
}

function clearResults() {
    lastShuffledResults = [];
    localStorage.removeItem('js_shuffled_results_cache');
    resultsListOl.innerHTML = '';
    resultsListOl.classList.add('hidden');
    resultsFooter.classList.add('hidden');
    resultsHeader.classList.add('hidden');
    resultsEmptyState.classList.remove('hidden');
    shuffleAnimationContainer.classList.add('hidden');
    toggleControls(false);
}

function renderResults(results, animate = true) {
    toggleControls(false);
    shuffleAnimationContainer.classList.add('hidden');
    
    if (results.length === 0) {
        resultsEmptyState.classList.remove('hidden');
        resultsHeader.classList.add('hidden');
        return;
    }

    resultsListOl.innerHTML = results.map((item, index) => {
        const delay = animate ? `${index * 0.08}s` : '0s';
        const opacity = animate ? '0' : '1';
        const transform = animate ? 'translateY(15px)' : 'translateY(0)';
        return `
            <li class="result-item" style="animation-delay: ${delay}; opacity: ${opacity}; transform: ${transform}">
                <span class="result-number">${item.number}</span>
                <span class="result-name">${escapeHtml(item.name)}</span>
            </li>
        `;
    }).join('');

    resultsListOl.classList.remove('hidden');
    resultsFooter.classList.remove('hidden');
    resultsHeader.classList.remove('hidden');
    
    lucide.createIcons();
}

function toggleControls(disable) {
    nameInput.disabled = disable;
    const formSubmitBtn = nameForm.querySelector('button[type="submit"]');
    if (formSubmitBtn) formSubmitBtn.disabled = disable;
    btnShuffle.disabled = disable || namesList.length === 0;
    btnClearAll.disabled = disable;
    
    // Disable any remove buttons
    const removeButtons = namesListUl.querySelectorAll('.btn-remove');
    removeButtons.forEach(btn => btn.disabled = disable);
}

function escapeHtml(str) {
    return str
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#039;");
}
