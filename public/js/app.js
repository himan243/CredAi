// Main application logic
const API_BASE_URL = 'http://localhost:3000/api';

let currentAnalysisId = null;

// Initialize app
document.addEventListener('DOMContentLoaded', () => {
    loadLatestRegulations();
    loadUpcomingDeadlines();
    setupEventListeners();
});

function setupEventListeners() {
    const uploadForm = document.getElementById('uploadForm');
    uploadForm.addEventListener('submit', handleFormSubmit);
}

// Handle file selection
function handleFileSelect(event) {
    const file = event.target.files[0];
    const fileName = document.getElementById('fileName');
    const analyzeBtn = document.getElementById('analyzeBtn');
    
    if (file) {
        fileName.textContent = `Selected: ${file.name}`;
        analyzeBtn.disabled = false;
    } else {
        fileName.textContent = '';
        analyzeBtn.disabled = true;
    }
}

// Handle form submission
async function handleFormSubmit(event) {
    event.preventDefault();
    
    const fileInput = document.getElementById('policyFile');
    const file = fileInput.files[0];
    
    if (!file) {
        showToast('Please select a file', 'error');
        return;
    }
    
    const formData = new FormData();
    formData.append('policyFile', file);
    
    // Show loading state
    showLoading(true);
    
    try {
        const response = await fetch(`${API_BASE_URL}/compliance/analyze`, {
            method: 'POST',
            body: formData
        });
        
        const result = await response.json();
        
        if (result.success) {
            currentAnalysisId = result.analysisId;
            displayAnalysisResults(result.data);
            showToast('Analysis completed successfully!', 'success');
            
            // Scroll to results
            document.getElementById('dashboard').scrollIntoView({ behavior: 'smooth' });
        } else {
            throw new Error(result.error || 'Analysis failed');
        }
        
    } catch (error) {
        console.error('Analysis error:', error);
        showToast('Failed to analyze policy: ' + error.message, 'error');
    } finally {
        showLoading(false);
    }
}

// Display analysis results
function displayAnalysisResults(data) {
    // Show overall score
    const overallScoreSection = document.getElementById('overallScore');
    const overallScoreValue = document.getElementById('overallScoreValue');
    const riskBadge = document.getElementById('riskBadge');
    const lastAnalyzed = document.getElementById('lastAnalyzed');
    
    overallScoreSection.classList.remove('hidden');
    overallScoreValue.textContent = `${data.overallScore}%`;
    
    // Set score color
    const scoreColor = data.overallScore >= 80 ? 'text-green-600' : 
                       data.overallScore >= 60 ? 'text-yellow-600' : 'text-red-600';
    overallScoreValue.className = `text-6xl font-bold ${scoreColor}`;
    
    // Set risk badge
    const riskColors = {
        'Low': 'bg-green-100 text-green-800',
        'Medium': 'bg-yellow-100 text-yellow-800',
        'High': 'bg-red-100 text-red-800'
    };
    riskBadge.className = `mt-2 inline-block px-4 py-2 rounded-full text-sm font-semibold ${riskColors[data.riskLevel]}`;
    riskBadge.textContent = `${data.riskLevel} Risk`;
    
    lastAnalyzed.textContent = new Date().toLocaleString();
    
    // Display category cards
    displayScoreCards(data.categories);
    
    // Display detailed analysis
    displayDetailedAnalysis(data);
}

// Display score cards
function displayScoreCards(categories) {
    const container = document.getElementById('scoreCards');
    container.innerHTML = '';
    
    categories.forEach(category => {
        const card = createScoreCard(category);
        container.appendChild(card);
    });
}

// Create individual score card
function createScoreCard(category) {
    const card = document.createElement('div');
    card.className = 'bg-white rounded-lg shadow-md p-6 score-card';
    
    const scoreColor = category.score >= 80 ? 'text-green-600' : 
                       category.score >= 60 ? 'text-yellow-600' : 'text-red-600';
    
    const statusIcon = category.status === 'Compliant' ? '✅' :
                       category.status === 'Partial' ? '⚠️' : '❌';
    
    card.innerHTML = `
        <div class="flex justify-between items-start mb-4">
            <h3 class="text-lg font-semibold">${category.name}</h3>
            <span class="text-2xl">${statusIcon}</span>
        </div>
        <div class="text-4xl font-bold ${scoreColor} mb-2">${category.score}%</div>
        <div class="w-full bg-gray-200 rounded-full h-2 mb-4">
            <div class="h-2 rounded-full ${scoreColor.replace('text-', 'bg-')}" style="width: ${category.score}%"></div>
        </div>
        <p class="text-sm text-gray-600">${category.status}</p>
        ${category.gaps && category.gaps.length > 0 ? 
            `<p class="text-sm text-red-600 mt-2">${category.gaps.length} gap(s) found</p>` : 
            `<p class="text-sm text-green-600 mt-2">No gaps found</p>`
        }
    `;
    
    return card;
}

// Display detailed analysis
function displayDetailedAnalysis(data) {
    const detailedSection = document.getElementById('detailedAnalysis');
    const container = document.getElementById('categoriesContainer');
    
    detailedSection.classList.remove('hidden');
    container.innerHTML = '';
    
    data.categories.forEach(category => {
        const section = document.createElement('div');
        section.className = 'bg-white rounded-lg shadow-md p-6 mb-6';
        
        let gapsHTML = '';
        if (category.gaps && category.gaps.length > 0) {
            gapsHTML = `
                <div class="mt-4">
                    <h4 class="font-semibold text-red-600 mb-2">🚨 Gaps Found:</h4>
                    <ul class="list-disc list-inside space-y-1 text-sm text-gray-700">
                        ${category.gaps.map(gap => `<li>${gap}</li>`).join('')}
                    </ul>
                </div>
            `;
        }
        
        let suggestionsHTML = '';
        if (category.suggestions && category.suggestions.length > 0) {
            suggestionsHTML = `
                <div class="mt-4">
                    <h4 class="font-semibold text-green-600 mb-2">💡 Suggested Fixes:</h4>
                    <ul class="list-disc list-inside space-y-2 text-sm text-gray-700">
                        ${category.suggestions.map(suggestion => `<li>${suggestion}</li>`).join('')}
                    </ul>
                </div>
            `;
        }
        
        section.innerHTML = `
            <h3 class="text-xl font-bold mb-2">${category.name}</h3>
            <div class="flex items-center gap-4 mb-4">
                <span class="text-3xl font-bold ${category.score >= 80 ? 'text-green-600' : category.score >= 60 ? 'text-yellow-600' : 'text-red-600'}">
                    ${category.score}%
                </span>
                <span class="px-3 py-1 rounded-full text-sm font-semibold ${
                    category.status === 'Compliant' ? 'bg-green-100 text-green-800' :
                    category.status === 'Partial' ? 'bg-yellow-100 text-yellow-800' :
                    'bg-red-100 text-red-800'
                }">
                    ${category.status}
                </span>
            </div>
            ${gapsHTML}
            ${suggestionsHTML}
        `;
        
        container.appendChild(section);
    });
    
    // Add download report button
    const downloadBtn = document.createElement('div');
    downloadBtn.className = 'text-center mt-8';
    downloadBtn.innerHTML = `
        <button onclick="downloadReport()" class="bg-blue-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-700 transition">
            📄 Download PDF Report
        </button>
    `;
    container.appendChild(downloadBtn);
}

// Download compliance report
async function downloadReport() {
    if (!currentAnalysisId) {
        showToast('No analysis available to download', 'error');
        return;
    }
    
    try {
        const response = await fetch(`${API_BASE_URL}/compliance/report/${currentAnalysisId}`);
        const blob = await response.blob();
        
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `compliance-report-${new Date().toISOString().split('T')[0]}.pdf`;
        document.body.appendChild(a);
        a.click();
        window.URL.revokeObjectURL(url);
        document.body.removeChild(a);
        
        showToast('Report downloaded successfully!', 'success');
    } catch (error) {
        console.error('Download error:', error);
        showToast('Failed to download report', 'error');
    }
}

// Load latest regulations
async function loadLatestRegulations() {
    try {
        const response = await fetch(`${API_BASE_URL}/regulations/latest?limit=6`);
        const result = await response.json();
        
        if (result.success) {
            displayRegulations(result.data);
        }
    } catch (error) {
        console.error('Failed to load regulations:', error);
    }
}

// Display regulations
function displayRegulations(regulations) {
    const container = document.getElementById('regulationsContainer');
    container.innerHTML = '';
    
    regulations.forEach(reg => {
        const card = document.createElement('div');
        card.className = 'bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition';
        
        const priorityColors = {
            'High': 'bg-red-100 text-red-800',
            'Medium': 'bg-yellow-100 text-yellow-800',
            'Low': 'bg-green-100 text-green-800'
        };
        
        card.innerHTML = `
            <div class="flex justify-between items-start mb-3">
                <span class="px-2 py-1 rounded text-xs font-semibold ${priorityColors[reg.priority]}">${reg.priority} Priority</span>
                <span class="text-sm text-gray-500">${new Date(reg.date).toLocaleDateString()}</span>
            </div>
            <h3 class="text-lg font-bold mb-2">${reg.title}</h3>
            <p class="text-sm text-gray-600 mb-3">${reg.summary}</p>
            <div class="flex justify-between items-center">
                <span class="text-xs font-semibold text-blue-600">${reg.source}</span>
                <a href="${reg.url}" target="_blank" class="text-blue-600 hover:text-blue-800 text-sm font-medium">
                    Read More →
                </a>
            </div>
        `;
        
        container.appendChild(card);
    });
}

// Load upcoming deadlines
async function loadUpcomingDeadlines() {
    try {
        const response = await fetch(`${API_BASE_URL}/regulations/deadlines/upcoming`);
        const result = await response.json();
        
        if (result.success) {
            displayDeadlines(result.data);
        }
    } catch (error) {
        console.error('Failed to load deadlines:', error);
    }
}

// Display deadlines
function displayDeadlines(deadlines) {
    const container = document.getElementById('deadlinesContainer');
    container.innerHTML = '';
    
    deadlines.forEach(deadline => {
        const card = document.createElement('div');
        card.className = 'bg-white rounded-lg shadow-md p-6 border-l-4';
        
        const borderColor = deadline.priority === 'High' ? 'border-red-500' :
                           deadline.priority === 'Medium' ? 'border-yellow-500' : 'border-green-500';
        card.classList.add(borderColor);
        
        card.innerHTML = `
            <div class="flex justify-between items-start">
                <div class="flex-1">
                    <h3 class="text-lg font-bold mb-2">${deadline.title}</h3>
                    <p class="text-sm text-gray-600 mb-3">${deadline.description}</p>
                    <div class="flex items-center gap-4 text-sm">
                        <span class="text-gray-700">📅 Deadline: <strong>${new Date(deadline.deadline).toLocaleDateString()}</strong></span>
                        <span class="text-gray-500">${deadline.daysRemaining} days remaining</span>
                    </div>
                </div>
                <span class="px-3 py-1 rounded-full text-xs font-semibold ${
                    deadline.priority === 'High' ? 'bg-red-100 text-red-800' :
                    deadline.priority === 'Medium' ? 'bg-yellow-100 text-yellow-800' :
                    'bg-green-100 text-green-800'
                }">
                    ${deadline.priority}
                </span>
            </div>
        `;
        
        container.appendChild(card);
    });
}

// Show loading state
function showLoading(show) {
    const loadingState = document.getElementById('loadingState');
    const scoreCards = document.getElementById('scoreCards');
    const overallScore = document.getElementById('overallScore');
    const detailedAnalysis = document.getElementById('detailedAnalysis');
    
    if (show) {
        loadingState.classList.remove('hidden');
        scoreCards.classList.add('hidden');
        overallScore.classList.add('hidden');
        detailedAnalysis.classList.add('hidden');
    } else {
        loadingState.classList.add('hidden');
        scoreCards.classList.remove('hidden');
    }
}

// Show toast notification
function showToast(message, type = 'success') {
    const toast = document.createElement('div');
    toast.className = `toast toast-${type}`;
    toast.innerHTML = `
        <div class="flex items-center gap-3">
            <span class="text-xl">
                ${type === 'success' ? '✅' : type === 'error' ? '❌' : '⚠️'}
            </span>
            <span class="font-medium">${message}</span>
        </div>
    `;
    
    document.body.appendChild(toast);
    
    setTimeout(() => {
        toast.remove();
    }, 4000);
}

// Scroll to analyze section
function scrollToAnalyze() {
    document.getElementById('analyze').scrollIntoView({ behavior: 'smooth' });
}
