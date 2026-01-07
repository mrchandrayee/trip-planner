// ============================================
// Data Management System
// Handles localStorage, CRUD operations
// ============================================

// Data Models
let appData = {
    clients: {
        primary: {
            name: "Edward",
            currentAge: 68,
            retirementYear: 2025
        },
        secondary: {
            name: "Mary",
            currentAge: 58,
            retirementYear: 2025
        },
        planningType: "Joint"
    },
    assets: [],
    liabilities: []
};

// Initialize Application Data
function initializeData() {
    const savedData = localStorage.getItem('tripData');
    if (savedData) {
        try {
            appData = JSON.parse(savedData);
            console.log('Data loaded from localStorage');
        } catch (error) {
            console.error('Error loading data:', error);
            // Use default data if parse fails
        }
    } else {
        // Load sample data for demonstration
        loadSampleData();
    }
}

// Load Sample Data (from original Excel)
function loadSampleData() {
    appData.assets = [
        {
            id: generateId(),
            description: "Pershing IRA",
            owner: "Edward",
            registrationType: "IRA: Traditional",
            value: 450100,
            availableForRetirement: true
        },
        {
            id: generateId(),
            description: "ML CMA",
            owner: "Edward",
            registrationType: "Non-Qualified",
            value: 1100000,
            availableForRetirement: true
        },
        {
            id: generateId(),
            description: "ML CMA - For Real Estate",
            owner: "Edward",
            registrationType: "Non-Qualified",
            value: 500000,
            availableForRetirement: false
        },
        {
            id: generateId(),
            description: "Prudential IRA",
            owner: "Edward",
            registrationType: "IRA: Traditional",
            value: 543069.59,
            availableForRetirement: true
        },
        {
            id: generateId(),
            description: "Great West / Protective",
            owner: "Edward",
            registrationType: "IRA: Traditional",
            value: 169730,
            availableForRetirement: true
        },
        {
            id: generateId(),
            description: "Brighthouse",
            owner: "Edward",
            registrationType: "IRA: Traditional",
            value: 55000,
            availableForRetirement: true
        },
        {
            id: generateId(),
            description: "Jackson National",
            owner: "Edward",
            registrationType: "IRA: Traditional",
            value: 37275,
            availableForRetirement: true
        },
        {
            id: generateId(),
            description: "Ibonds",
            owner: "Joint",
            registrationType: "Non-Qualified",
            value: 60000,
            availableForRetirement: true
        },
        {
            id: generateId(),
            description: "Pershing IRA",
            owner: "Mary",
            registrationType: "IRA: Traditional",
            value: 204776.81,
            availableForRetirement: true
        },
        {
            id: generateId(),
            description: "Corebridge IRA",
            owner: "Mary",
            registrationType: "IRA: Traditional",
            value: 99003,
            availableForRetirement: true
        },
        {
            id: generateId(),
            description: "Rental Properties",
            owner: "Joint",
            registrationType: "Real Estate",
            value: 1715000,
            availableForRetirement: false
        },
        {
            id: generateId(),
            description: "Universal Life",
            owner: "Edward",
            registrationType: "Non-Qualified",
            value: 31000,
            availableForRetirement: false
        },
        {
            id: generateId(),
            description: "Misc. Bank",
            owner: "Edward",
            registrationType: "Non-Qualified",
            value: 37500,
            availableForRetirement: false
        },
        {
            id: generateId(),
            description: "My Eye Dr. Stock",
            owner: "Edward",
            registrationType: "Non-Qualified",
            value: 50000,
            availableForRetirement: false
        },
        {
            id: generateId(),
            description: "My Eye Dr. 401k",
            owner: "Edward",
            registrationType: "401k",
            value: 25000,
            availableForRetirement: true
        }
    ];
    
    saveData();
}

// Generate Unique ID
function generateId() {
    return Date.now().toString(36) + Math.random().toString(36).substr(2);
}

// Save Data to localStorage
function saveData() {
    try {
        localStorage.setItem('tripData', JSON.stringify(appData));
        showSaveStatus(true);
        console.log('Data saved successfully');
    } catch (error) {
        console.error('Error saving data:', error);
        showSaveStatus(false);
    }
}

// Show Save Status
function showSaveStatus(success) {
    const statusEl = document.getElementById('saveStatus');
    if (statusEl) {
        const icon = statusEl.querySelector('.status-icon');
        const text = statusEl.querySelector('.status-text');
        
        if (success) {
            icon.textContent = '✓';
            text.textContent = 'Saved';
            statusEl.style.color = '';
        } else {
            icon.textContent = '✕';
            text.textContent = 'Error';
            statusEl.style.color = 'var(--error)';
        }
        
        // Reset after 2 seconds
        setTimeout(() => {
            icon.textContent = '✓';
            text.textContent = 'Saved';
            statusEl.style.color = '';
        }, 2000);
    }
}

// ============================================
// Client Data Functions
// ============================================

function saveClientData(clientData) {
    appData.clients = clientData;
    saveData();
}

function getClientData() {
    return appData.clients;
}

// ============================================
// Asset Functions
// ============================================

function getAllAssets() {
    return appData.assets;
}

function getAssetById(id) {
    return appData.assets.find(asset => asset.id === id);
}

function addAsset(asset) {
    asset.id = generateId();
    appData.assets.push(asset);
    saveData();
    return asset;
}

function updateAsset(id, updatedAsset) {
    const index = appData.assets.findIndex(asset => asset.id === id);
    if (index !== -1) {
        appData.assets[index] = { ...appData.assets[index], ...updatedAsset, id };
        saveData();
        return true;
    }
    return false;
}

function deleteAsset(id) {
    const index = appData.assets.findIndex(asset => asset.id === id);
    if (index !== -1) {
        appData.assets.splice(index, 1);
        saveData();
        return true;
    }
    return false;
}

// ============================================
// Liability Functions
// ============================================

function getAllLiabilities() {
    return appData.liabilities;
}

function getLiabilityById(id) {
    return appData.liabilities.find(liability => liability.id === id);
}

function addLiability(liability) {
    liability.id = generateId();
    appData.liabilities.push(liability);
    saveData();
    return liability;
}

function updateLiability(id, updatedLiability) {
    const index = appData.liabilities.findIndex(liability => liability.id === id);
    if (index !== -1) {
        appData.liabilities[index] = { ...appData.liabilities[index], ...updatedLiability, id };
        saveData();
        return true;
    }
    return false;
}

function deleteLiability(id) {
    const index = appData.liabilities.findIndex(liability => liability.id === id);
    if (index !== -1) {
        appData.liabilities.splice(index, 1);
        saveData();
        return true;
    }
    return false;
}

// ============================================
// Data Export/Import
// ============================================

function exportDataAsJSON() {
    const dataStr = JSON.stringify(appData, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(dataBlob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `trip-data-${new Date().toISOString().split('T')[0]}.json`;
    link.click();
    URL.revokeObjectURL(url);
}

function importDataFromJSON(file) {
    const reader = new FileReader();
    reader.onload = function(e) {
        try {
            const imported = JSON.parse(e.target.result);
            if (confirm('This will replace all current data. Continue?')) {
                appData = imported;
                saveData();
                location.reload();
            }
        } catch (error) {
            alert('Error importing data: ' + error.message);
        }
    };
    reader.readAsText(file);
}

function clearAllData() {
    if (confirm('Are you sure you want to clear ALL data? This cannot be undone.')) {
        if (confirm('This is your last chance. Really delete everything?')) {
            localStorage.removeItem('tripData');
            location.reload();
        }
    }
}

// ============================================
// Validation Functions
// ============================================

function validateAge(age) {
    const numAge = parseInt(age);
    if (isNaN(numAge) || numAge < 18 || numAge > 120) {
        return { valid: false, message: 'Age must be between 18 and 120' };
    }
    return { valid: true };
}

function validateYear(year) {
    const numYear = parseInt(year);
    const currentYear = new Date().getFullYear();
    if (isNaN(numYear) || numYear < currentYear || numYear > currentYear + 50) {
        return { valid: false, message: `Year must be between ${currentYear} and ${currentYear + 50}` };
    }
    return { valid: true };
}

function validateAmount(amount) {
    const numAmount = parseFloat(amount);
    if (isNaN(numAmount) || numAmount < 0) {
        return { valid: false, message: 'Amount must be a positive number' };
    }
    if (numAmount > 100000000000) { // 100 billion max
        return { valid: false, message: 'Amount exceeds maximum allowed value' };
    }
    return { valid: true };
}

function validateRequired(value) {
    if (!value || value.toString().trim() === '') {
        return { valid: false, message: 'This field is required' };
    }
    return { valid: true };
}

// Initialize data on load
initializeData();
