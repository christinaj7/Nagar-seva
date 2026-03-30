// Sample data
let issues = [
    {
        id: 1,
        title: 'Large pothole on Main Street',
        description: 'Dangerous pothole causing traffic issues near the intersection',
        category: 'pothole',
        status: 'reported',
        location: { lat: 19.0760, lng: 72.8777 },
        reportedBy: 'citizen1',
        reportedAt: new Date().toISOString(),
        imageUrl: 'https://via.placeholder.com/300x200?text=Pothole+Image',
        upvotes: 5,
        assignedTo: null,
        resolvedAt: null,
        beforeImage: 'https://via.placeholder.com/300x200?text=Before+Repair',
        afterImage: null
    },
    {
        id: 2,
        title: 'Garbage overflow in Park Area',
        description: 'Trash bins overflowing, needs immediate attention',
        category: 'garbage',
        status: 'in_progress',
        location: { lat: 19.0750, lng: 72.8767 },
        reportedBy: 'citizen2',
        reportedAt: new Date(Date.now() - 86400000).toISOString(),
        imageUrl: 'https://via.placeholder.com/300x200?text=Garbage+Image',
        upvotes: 8,
        assignedTo: 'worker1',
        resolvedAt: null,
        beforeImage: 'https://via.placeholder.com/300x200?text=Before+Cleanup',
        afterImage: null
    },
    {
        id: 3,
        title: 'Broken streetlight on Oak Avenue',
        description: 'Streetlight not working for past week, safety concern',
        category: 'streetlight',
        status: 'resolved',
        location: { lat: 19.0770, lng: 72.8787 },
        reportedBy: 'citizen3',
        reportedAt: new Date(Date.now() - 172800000).toISOString(),
        imageUrl: 'https://via.placeholder.com/300x200?text=Broken+Streetlight',
        upvotes: 12,
        assignedTo: 'worker2',
        resolvedAt: new Date(Date.now() - 3600000).toISOString(),
        beforeImage: 'https://via.placeholder.com/300x200?text=Before+Repair',
        afterImage: 'https://via.placeholder.com/300x200?text=After+Repair'
    }
];

let currentUser = {
    id: 'citizen1',
    name: 'Rahul Sharma',
    points: 150,
    badges: ['First Report', 'Active Citizen'],
    reports: 3
};

let selectedIssue = null;
let currentView = 'citizen';
let selectedLocation = null;

// Workers data
const workers = [
    { id: 'worker1', name: 'Raj Kumar', speciality: 'Roads', activeIssues: 3 },
    { id: 'worker2', name: 'Amit Singh', speciality: 'Electrical', activeIssues: 2 },
    { id: 'worker3', name: 'Priya Sharma', speciality: 'Sanitation', activeIssues: 5 }
];

// Initialize
document.addEventListener('DOMContentLoaded', function() {
    initializeEventListeners();
    renderIssues();
    renderMap();
    updateStats();
});

function initializeEventListeners() {
    // View toggle
    document.getElementById('viewToggle').addEventListener('click', toggleView);
    
    // Report issue
    document.getElementById('reportIssueBtn').addEventListener('click', showReportModal);
    document.getElementById('closeModal').addEventListener('click', hideReportModal);
    document.getElementById('reportForm').addEventListener('submit', handleReportSubmit);
    
    // Gamification
    document.getElementById('gamificationBtn').addEventListener('click', showGamificationModal);
    document.getElementById('closeGamificationModal').addEventListener('click', hideGamificationModal);
    
    // Search and filter
    document.getElementById('searchInput').addEventListener('input', filterIssues);
    document.getElementById('filterSelect').addEventListener('change', filterIssues);
    document.getElementById('municipalSearchInput').addEventListener('input', filterMunicipalIssues);
    document.getElementById('municipalFilterSelect').addEventListener('change', filterMunicipalIssues);
    
    // Map click
    document.getElementById('mapContainer').addEventListener('click', handleMapClick);
}

function toggleView() {
    const citizenView = document.getElementById('citizenView');
    const municipalView = document.getElementById('municipalView');
    const viewText = document.getElementById('viewText');
    const viewToggle = document.getElementById('viewToggle');
    
    if (currentView === 'citizen') {
        citizenView.classList.add('hidden');
        municipalView.classList.remove('hidden');
        viewText.textContent = 'Municipal View';
        viewToggle.classList.remove('bg-gray-100');
        viewToggle.classList.add('bg-red-100', 'text-red-800');
        currentView = 'municipal';
        renderMunicipalIssues();
        renderMunicipalMap();
    } else {
        municipalView.classList.add('hidden');
        citizenView.classList.remove('hidden');
        viewText.textContent = 'Citizen View';
        viewToggle.classList.remove('bg-red-100', 'text-red-800');
        viewToggle.classList.add('bg-gray-100');
        currentView = 'citizen';
        renderIssues();
        renderMap();
    }
}

function showReportModal() {
    document.getElementById('reportModal').classList.remove('hidden');
}

function hideReportModal() {
    document.getElementById('reportModal').classList.add('hidden');
    document.getElementById('reportForm').reset();
}

function showGamificationModal() {
    document.getElementById('gamificationModal').classList.remove('hidden');
}

function hideGamificationModal() {
    document.getElementById('gamificationModal').classList.add('hidden');
}

function handleReportSubmit(e) {
    e.preventDefault();
    
    const title = document.getElementById('issueTitle').value;
    const category = document.getElementById('issueCategory').value;
    const description = document.getElementById('issueDescription').value;
    const imageUrl = document.getElementById('issueImage').value;
    
    if (!selectedLocation) {
        alert('Please click on the map to select a location');
        return;
    }
    
    const newIssue = {
        id: issues.length + 1,
        title,
        description,
        category,
        status: 'reported',
        location: selectedLocation,
        reportedBy: currentUser.id,
        reportedAt: new Date().toISOString(),
        imageUrl: imageUrl || 'https://via.placeholder.com/300x200?text=Issue+Image',
        upvotes: 0,
        assignedTo: null,
        resolvedAt: null,
        beforeImage: imageUrl || 'https://via.placeholder.com/300x200?text=Before+Repair',
        afterImage: null
    };
    
    issues.unshift(newIssue);
    currentUser.points += 10;
    currentUser.reports += 1;
    
    updateUserPoints();
    renderIssues();
    renderMap();
    hideReportModal();
    selectedLocation = null;
}

function handleMapClick(e) {
    if (e.target.id === 'mapContainer') {
        const rect = e.currentTarget.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        
        const lat = 19.0760 + (y - 200) * 0.001;
        const lng = 72.8777 + (x - 300) * 0.001;
        
        selectedLocation = { lat, lng };
        
        // Add temporary pin
        const pin = document.createElement('div');
        pin.className = 'absolute w-8 h-8 bg-red-500 rounded-full flex items-center justify-center text-white shadow-lg animate-pulse-slow';
        pin.style.left = `${x - 16}px`;
        pin.style.top = `${y - 32}px`;
        pin.innerHTML = '📍';
        pin.id = 'tempPin';
        
        const existingPin = document.getElementById('tempPin');
        if (existingPin) existingPin.remove();
        
        document.getElementById('mapContainer').appendChild(pin);
    }
}

function renderIssues() {
    const issuesList = document.getElementById('issuesList');
    const searchTerm = document.getElementById('searchInput').value.toLowerCase();
    const filterValue = document.getElementById('filterSelect').value;
    
    const filteredIssues = issues.filter(issue => {
        const matchesSearch = issue.title.toLowerCase().includes(searchTerm) || 
                            issue.description.toLowerCase().includes(searchTerm);
        const matchesFilter = filterValue === 'all' || issue.status === filterValue;
        return matchesSearch && matchesFilter;
    });
    
    issuesList.innerHTML = filteredIssues.map(issue => createIssueCard(issue)).join('');
    
    // Add click listeners to issue cards
    filteredIssues.forEach(issue => {
        const card = document.getElementById(`issue-${issue.id}`);
        if (card) {
            card.addEventListener('click', () => selectIssue(issue));
        }
    });
}

function renderMunicipalIssues() {
    const issuesList = document.getElementById('municipalIssuesList');
    const searchTerm = document.getElementById('municipalSearchInput').value.toLowerCase();
    const filterValue = document.getElementById('municipalFilterSelect').value;
    
    const filteredIssues = issues.filter(issue => {
        const matchesSearch = issue.title.toLowerCase().includes(searchTerm) || 
                            issue.description.toLowerCase().includes(searchTerm);
        const matchesFilter = filterValue === 'all' || issue.status === filterValue;
        return matchesSearch && matchesFilter;
    });
    
    issuesList.innerHTML = filteredIssues.map(issue => createIssueCard(issue, false)).join('');
    
    // Add click listeners to issue cards
    filteredIssues.forEach(issue => {
        const card = document.getElementById(`municipal-issue-${issue.id}`);
        if (card) {
            card.addEventListener('click', () => selectMunicipalIssue(issue));
        }
    });
}

function createIssueCard(issue, showUpvote = true) {
    const statusColors = {
        reported: 'bg-yellow-100 text-yellow-800 border-yellow-200',
        assigned: 'bg-blue-100 text-blue-800 border-blue-200',
        in_progress: 'bg-orange-100 text-orange-800 border-orange-200',
        resolved: 'bg-green-100 text-green-800 border-green-200'
    };
    
    const statusText = {
        reported: 'Reported',
        assigned: 'Assigned',
        in_progress: 'In Progress',
        resolved: 'Resolved'
    };
    
    const categoryIcons = {
        pothole: '🚧',
        garbage: '🗑️',
        streetlight: '💡',
        water: '💧',
        other: '📍'
    };
    
    const timeAgo = getTimeAgo(issue.reportedAt);
    
    return `
        <div id="${currentView === 'citizen' ? 'issue' : 'municipal-issue'}-${issue.id}" class="bg-white rounded-xl shadow-lg border-l-4 border-l-blue-500 p-6 hover:shadow-xl transition-all duration-300 cursor-pointer">
            <div class="flex items-start justify-between mb-4">
                <div class="flex items-center gap-3">
                    <span class="text-2xl">${categoryIcons[issue.category]}</span>
                    <div>
                        <h3 class="font-semibold text-lg text-gray-900">${issue.title}</h3>
                        <p class="text-sm text-gray-600">${issue.description}</p>
                    </div>
                </div>
                <span class="px-3 py-1 rounded-full text-xs font-medium border ${statusColors[issue.status]}">
                    ${statusText[issue.status]}
                </span>
            </div>

            <div class="grid grid-cols-2 gap-4 mb-4">
                <div class="flex items-center gap-2 text-sm text-gray-600">
                    <i class="fas fa-map-marker-alt w-4 h-4"></i>
                    <span>${issue.location.lat.toFixed(4)}, ${issue.location.lng.toFixed(4)}</span>
                </div>
                <div class="flex items-center gap-2 text-sm text-gray-600">
                    <i class="fas fa-clock w-4 h-4"></i>
                    <span>${timeAgo}</span>
                </div>
            </div>

            ${issue.imageUrl ? `
                <div class="mb-4">
                    <img src="${issue.imageUrl}" alt="${issue.title}" class="w-full h-48 object-cover rounded-lg">
                </div>
            ` : ''}

            ${issue.assignedTo ? `
                <div class="flex items-center gap-2 text-sm text-blue-600 mb-4">
                    <i class="fas fa-user w-4 h-4"></i>
                    <span>Assigned to: ${issue.assignedTo}</span>
                </div>
            ` : ''}

            ${showUpvote ? `
                <div class="flex items-center justify-between pt-4 border-t border-gray-200">
                    <button onclick="upvoteIssue(${issue.id})" class="flex items-center gap-2 px-3 py-1 rounded-lg hover:bg-gray-100 transition-colors duration-200">
                        <i class="fas fa-thumbs-up w-4 h-4"></i>
                        <span class="text-sm font-medium">${issue.upvotes}</span>
                    </button>
                    
                    ${issue.status === 'resolved' && issue.afterImage ? `
                        <div class="flex items-center gap-2 text-sm text-green-600">
                            <i class="fas fa-exclamation-circle w-4 h-4"></i>
                            <span onclick="showBeforeAfter(${issue.id})" class="cursor-pointer">View Before/After</span>
                        </div>
                    ` : ''}
                </div>
            ` : ''}
        </div>
    `;
}

function renderMap() {
    const pinsContainer = document.getElementById('issuePins');
    pinsContainer.innerHTML = '';
    
    issues.forEach(issue => {
        const x = ((issue.location.lng - 72.8777) * 1000) + 300;
        const y = ((issue.location.lat - 19.0760) * 1000) + 200;
        
        const statusColors = {
            reported: 'bg-yellow-500',
            assigned: 'bg-blue-500',
            in_progress: 'bg-orange-500',
            resolved: 'bg-green-500'
        };
        
        const categoryIcons = {
            pothole: '🚧',
            garbage: '🗑️',
            streetlight: '💡',
            water: '💧',
            other: '📍'
        };
        
        const pin = document.createElement('div');
        pin.className = `absolute transform -translate-x-1/2 -translate-y-full cursor-pointer hover:scale-110 transition-transform duration-200`;
        pin.style.left = `${x}px`;
        pin.style.top = `${y}px`;
        pin.innerHTML = `
            <div class="relative">
                <div class="w-8 h-8 ${statusColors[issue.status]} rounded-full flex items-center justify-center text-white shadow-lg animate-pulse-slow">
                    <span class="text-sm">${categoryIcons[issue.category]}</span>
                </div>
                <div class="absolute top-8 left-1/2 transform -translate-x-1/2 bg-white px-2 py-1 rounded shadow-md text-xs whitespace-nowrap">
                    ${issue.title.substring(0, 20)}...
                </div>
            </div>
        `;
        
        pin.addEventListener('click', (e) => {
            e.stopPropagation();
            selectIssue(issue);
        });
        
        pinsContainer.appendChild(pin);
    });
}

function renderMunicipalMap() {
    const pinsContainer = document.getElementById('municipalIssuePins');
    pinsContainer.innerHTML = '';
    
    issues.forEach(issue => {
        const x = ((issue.location.lng - 72.8777) * 1000) + 300;
        const y = ((issue.location.lat - 19.0760) * 1000) + 200;
        
        const statusColors = {
            reported: 'bg-yellow-500',
            assigned: 'bg-blue-500',
            in_progress: 'bg-orange-500',
            resolved: 'bg-green-500'
        };
        
        const categoryIcons = {
            pothole: '🚧',
            garbage: '🗑️',
            streetlight: '💡',
            water: '💧',
            other: '📍'
        };
        
        const pin = document.createElement('div');
        pin.className = `absolute transform -translate-x-1/2 -translate-y-full cursor-pointer hover:scale-110 transition-transform duration-200`;
        pin.style.left = `${x}px`;
        pin.style.top = `${y}px`;
        pin.innerHTML = `
            <div class="relative">
                <div class="w-8 h-8 ${statusColors[issue.status]} rounded-full flex items-center justify-center text-white shadow-lg animate-pulse-slow">
                    <span class="text-sm">${categoryIcons[issue.category]}</span>
                </div>
                <div class="absolute top-8 left-1/2 transform -translate-x-1/2 bg-white px-2 py-1 rounded shadow-md text-xs whitespace-nowrap">
                    ${issue.title.substring(0, 20)}...
                </div>
            </div>
        `;
        
        pin.addEventListener('click', (e) => {
            e.stopPropagation();
            selectMunicipalIssue(issue);
        });
        
        pinsContainer.appendChild(pin);
    });
}

function selectIssue(issue) {
    selectedIssue = issue;
    // Could show a modal or update a details panel
    console.log('Selected issue:', issue);
}

function selectMunicipalIssue(issue) {
    selectedIssue = issue;
    showMunicipalIssueDetails(issue);
}

function showMunicipalIssueDetails(issue) {
    const detailsPanel = document.getElementById('issueDetailsPanel');
    
    const statusColors = {
        reported: 'bg-yellow-100 text-yellow-800',
        assigned: 'bg-blue-100 text-blue-800',
        in_progress: 'bg-orange-100 text-orange-800',
        resolved: 'bg-green-100 text-green-800'
    };
    
    const statusText = {
        reported: 'Reported',
        assigned: 'Assigned',
        in_progress: 'In Progress',
        resolved: 'Resolved'
    };
    
    const availableWorkers = workers.filter(w => 
        w.speciality.toLowerCase().includes(issue.category) ||
        issue.category === 'other'
    );
    
    detailsPanel.innerHTML = `
        <div class="space-y-6">
            <div class="bg-white rounded-xl shadow-lg p-6">
                <h3 class="text-lg font-semibold mb-4">Issue Details</h3>
                <div class="space-y-4">
                    <div>
                        <label class="text-sm font-medium text-gray-600">Title</label>
                        <p class="font-medium">${issue.title}</p>
                    </div>
                    <div>
                        <label class="text-sm font-medium text-gray-600">Description</label>
                        <p>${issue.description}</p>
                    </div>
                    <div>
                        <label class="text-sm font-medium text-gray-600">Category</label>
                        <p class="capitalize">${issue.category}</p>
                    </div>
                    <div>
                        <label class="text-sm font-medium text-gray-600">Current Status</label>
                        <span class="inline-block px-3 py-1 rounded-full text-sm font-medium ${statusColors[issue.status]}">
                            ${statusText[issue.status]}
                        </span>
                    </div>
                    <div>
                        <label class="text-sm font-medium text-gray-600">Upvotes</label>
                        <p>${issue.upvotes} citizens support this issue</p>
                    </div>
                </div>
            </div>

            ${issue.status === 'reported' ? `
                <div class="bg-white rounded-xl shadow-lg p-6">
                    <h3 class="text-lg font-semibold mb-4 flex items-center gap-2">
                        <i class="fas fa-user w-5 h-5"></i>
                        Assign Worker
                    </h3>
                    <div class="space-y-3">
                        ${availableWorkers.map(worker => `
                            <div class="flex items-center justify-between p-3 border border-gray-200 rounded-lg">
                                <div>
                                    <div class="font-medium">${worker.name}</div>
                                    <div class="text-sm text-gray-600">${worker.speciality} • ${worker.activeIssues} active</div>
                                </div>
                                <button onclick="assignWorker(${issue.id}, '${worker.id}')" class="bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-4 rounded-lg transition-colors duration-200 text-sm">
                                    Assign
                                </button>
                            </div>
                        `).join('')}
                    </div>
                </div>
            ` : ''}

            ${issue.status === 'assigned' ? `
                <div class="bg-white rounded-xl shadow-lg p-6">
                    <h3 class="text-lg font-semibold mb-4">Update Status</h3>
                    <button onclick="updateStatus(${issue.id}, 'in_progress')" class="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-4 rounded-lg transition-colors duration-200">
                        <i class="fas fa-wrench mr-2"></i>
                        Mark as In Progress
                    </button>
                </div>
            ` : ''}

            ${issue.status === 'in_progress' ? `
                <div class="bg-white rounded-xl shadow-lg p-6">
                    <h3 class="text-lg font-semibold mb-4">Update Status</h3>
                    <div>
                        <input type="url" id="afterImage-${issue.id}" placeholder="After image URL (optional)" class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none mb-3">
                        <button onclick="updateStatus(${issue.id}, 'resolved', document.getElementById('afterImage-${issue.id}').value)" class="w-full bg-green-600 hover:bg-green-700 text-white font-medium py-2 px-4 rounded-lg transition-colors duration-200">
                            <i class="fas fa-check-circle mr-2"></i>
                            Mark as Resolved
                        </button>
                    </div>
                </div>
            ` : ''}

            ${issue.status === 'resolved' && issue.afterImage ? `
                <div class="bg-white rounded-xl shadow-lg p-6">
                    <h3 class="text-lg font-semibold mb-4">Before & After</h3>
                    <div id="beforeAfterSlider-${issue.id}" class="slider-container w-full h-64 bg-gray-100 rounded-lg overflow-hidden">
                        <img src="${issue.beforeImage}" alt="Before" class="w-full h-full object-cover">
                        <div class="slider-after" style="clip-path: inset(0 50% 0 0);">
                            <img src="${issue.afterImage}" alt="After" class="w-full h-full object-cover">
                        </div>
                        <div class="slider-line" style="left: 50%;">
                            <div class="slider-handle">
                                <i class="fas fa-chevron-left"></i>
                                <i class="fas fa-chevron-right"></i>
                            </div>
                        </div>
                    </div>
                </div>
            ` : ''}
        </div>
    `;
    
    // Initialize before/after slider if present
    if (issue.status === 'resolved' && issue.afterImage) {
        setTimeout(() => initializeSlider(issue.id), 100);
    }
}

function initializeSlider(issueId) {
    const slider = document.getElementById(`beforeAfterSlider-${issueId}`);
    if (!slider) return;
    
    const sliderLine = slider.querySelector('.slider-line');
    const sliderAfter = slider.querySelector('.slider-after');
    let isDragging = false;
    
    function updateSlider(clientX) {
        const rect = slider.getBoundingClientRect();
        const x = clientX - rect.left;
        const percentage = (x / rect.width) * 100;
        const clampedPercentage = Math.min(Math.max(percentage, 0), 100);
        
        sliderLine.style.left = `${clampedPercentage}%`;
        sliderAfter.style.clipPath = `inset(0 ${100 - clampedPercentage}% 0 0)`;
    }
    
    sliderLine.addEventListener('mousedown', () => isDragging = true);
    document.addEventListener('mouseup', () => isDragging = false);
    document.addEventListener('mousemove', (e) => {
        if (isDragging) updateSlider(e.clientX);
    });
    
    sliderLine.addEventListener('touchstart', () => isDragging = true);
    document.addEventListener('touchend', () => isDragging = false);
    document.addEventListener('touchmove', (e) => {
        if (isDragging) updateSlider(e.touches[0].clientX);
    });
}

function assignWorker(issueId, workerId) {
    const issue = issues.find(i => i.id === issueId);
    const worker = workers.find(w => w.id === workerId);
    
    if (issue && worker) {
        issue.status = 'assigned';
        issue.assignedTo = worker.name;
        renderMunicipalIssues();
        renderMunicipalMap();
        showMunicipalIssueDetails(issue);
        updateStats();
    }
}

function updateStatus(issueId, newStatus, afterImage = null) {
    const issue = issues.find(i => i.id === issueId);
    
    if (issue) {
        issue.status = newStatus;
        if (newStatus === 'resolved') {
            issue.resolvedAt = new Date().toISOString();
            if (afterImage) {
                issue.afterImage = afterImage;
            }
        }
        renderMunicipalIssues();
        renderMunicipalMap();
        showMunicipalIssueDetails(issue);
        updateStats();
    }
}

function upvoteIssue(issueId) {
    const issue = issues.find(i => i.id === issueId);
    if (issue) {
        issue.upvotes += 1;
        renderIssues();
    }
}

function filterIssues() {
    renderIssues();
}

function filterMunicipalIssues() {
    renderMunicipalIssues();
}

function updateStats() {
    const totalIssues = issues.length;
    const reportedIssues = issues.filter(i => i.status === 'reported').length;
    const inProgressIssues = issues.filter(i => i.status === 'in_progress').length;
    const resolvedIssues = issues.filter(i => i.status === 'resolved').length;
    
    document.getElementById('totalIssues').textContent = totalIssues;
    document.getElementById('reportedIssues').textContent = reportedIssues;
    document.getElementById('inProgressIssues').textContent = inProgressIssues;
    document.getElementById('resolvedIssues').textContent = resolvedIssues;
}

function updateUserPoints() {
    document.getElementById('userPoints').textContent = `${currentUser.points} pts`;
}

function getTimeAgo(dateString) {
    const date = new Date(dateString);
    const now = new Date();
    const diffInHours = Math.floor((now.getTime() - date.getTime()) / (1000 * 60 * 60));
    
    if (diffInHours < 1) return 'Just now';
    if (diffInHours < 24) return `${diffInHours}h ago`;
    if (diffInHours < 48) return 'Yesterday';
    return `${Math.floor(diffInHours / 24)}d ago`;
}

function showBeforeAfter(issueId) {
    const issue = issues.find(i => i.id === issueId);
    if (issue && issue.afterImage) {
        // Could show a modal with before/after slider
        console.log('Show before/after for issue:', issue);
    }
}
