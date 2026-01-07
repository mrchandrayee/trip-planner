// ============================================
// Financial Calculations
// All calculation logic for TRIP planner
// ============================================

// ============================================
// Age Calculations
// ============================================

function calculateAgeAtRetirement(currentAge, currentYear, retirementYear) {
    if (!currentAge || !retirementYear) return null;

    const yearDiff = parseInt(retirementYear) - currentYear;
    return parseInt(currentAge) + yearDiff;
}

function getCurrentYear() {
    return new Date().getFullYear();
}

// ============================================
// Asset Calculations
// ============================================

function getTotalAssets() {
    return getAllAssets().reduce((sum, asset) => sum + parseFloat(asset.value || 0), 0);
}

function getAssetsAvailableForRetirement() {
    return getAllAssets()
        .filter(asset => asset.availableForRetirement === true)
        .reduce((sum, asset) => sum + parseFloat(asset.value || 0), 0);
}

function getAssetsByOwner(owner) {
    return getAllAssets().filter(asset => asset.owner === owner);
}

function getAssetsByType(type) {
    return getAllAssets().filter(asset => asset.registrationType === type);
}

function getAssetAllocation() {
    const allocation = {};
    getAllAssets().forEach(asset => {
        const type = asset.registrationType || 'Other';
        if (!allocation[type]) {
            allocation[type] = 0;
        }
        allocation[type] += parseFloat(asset.value || 0);
    });
    return allocation;
}

function getAssetAllocationByOwner() {
    const allocation = {
        'Edward': 0,
        'Mary': 0,
        'Joint': 0
    };

    getAllAssets().forEach(asset => {
        const owner = asset.owner || 'Joint';
        allocation[owner] += parseFloat(asset.value || 0);
    });

    return allocation;
}

// ============================================
// Liability Calculations
// ============================================

function getTotalLiabilities() {
    return getAllLiabilities().reduce((sum, liability) => sum + parseFloat(liability.amount || 0), 0);
}

function getLiabilitiesByType(type) {
    return getAllLiabilities().filter(liability => liability.type === type);
}

// ============================================
// Summary Calculations
// ============================================

function getNetWorth() {
    return getTotalAssets() - getTotalLiabilities();
}

function getRetirementReadinessPercentage() {
    const total = getTotalAssets();
    const available = getAssetsAvailableForRetirement();

    if (total === 0) return 0;
    return (available / total) * 100;
}

function getFinancialSummary() {
    return {
        totalAssets: getTotalAssets(),
        totalLiabilities: getTotalLiabilities(),
        netWorth: getNetWorth(),
        availableForRetirement: getAssetsAvailableForRetirement(),
        retirementReadinessPercentage: getRetirementReadinessPercentage()
    };
}

// ============================================
// Formatting Functions
// ============================================

function formatCurrency(amount) {
    if (amount === null || amount === undefined) return '$0.00';

    const num = parseFloat(amount);
    if (isNaN(num)) return '$0.00';

    return new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: 'USD',
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
    }).format(num);
}

function formatNumber(number) {
    if (number === null || number === undefined) return '0';

    const num = parseFloat(number);
    if (isNaN(num)) return '0';

    return new Intl.NumberFormat('en-US', {
        minimumFractionDigits: 0,
        maximumFractionDigits: 2
    }).format(num);
}

function formatPercentage(percentage) {
    if (percentage === null || percentage === undefined) return '0%';

    const num = parseFloat(percentage);
    if (isNaN(num)) return '0%';

    return num.toFixed(1) + '%';
}

// ============================================
// Date/Time Utilities
// ============================================

function getFormattedDate() {
    const now = new Date();
    return new Intl.DateTimeFormat('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    }).format(now);
}

function getFormattedDateTime() {
    const now = new Date();
    return new Intl.DateTimeFormat('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
    }).format(now);
}

// ============================================
// Data Analysis Functions
// ============================================

function getAssetSummaryByOwner() {
    const summary = {
        Edward: {
            count: 0,
            total: 0,
            available: 0
        },
        Mary: {
            count: 0,
            total: 0,
            available: 0
        },
        Joint: {
            count: 0,
            total: 0,
            available: 0
        }
    };

    getAllAssets().forEach(asset => {
        const owner = asset.owner || 'Joint';
        if (summary[owner]) {
            summary[owner].count++;
            summary[owner].total += parseFloat(asset.value || 0);
            if (asset.availableForRetirement) {
                summary[owner].available += parseFloat(asset.value || 0);
            }
        }
    });

    return summary;
}

function getAssetTypeSummary() {
    const summary = {};
    getAllAssets().forEach(asset => {
        const type = asset.registrationType || 'Other';
        if (!summary[type]) {
            summary[type] = {
                count: 0,
                total: 0
            };
        }
        summary[type].count++;
        summary[type].total += parseFloat(asset.value || 0);
    });
    return summary;
}

// ============================================
// Comparison and Analysis
// ============================================

function compareToRetirementGoals(goalAmount) {
    const available = getAssetsAvailableForRetirement();
    const difference = available - goalAmount;
    const percentageOfGoal = goalAmount > 0 ? (available / goalAmount) * 100 : 0;

    return {
        available,
        goal: goalAmount,
        difference,
        percentageOfGoal,
        onTrack: difference >= 0
    };
}

function getTopAssets(count = 5) {
    return [...getAllAssets()]
        .sort((a, b) => parseFloat(b.value || 0) - parseFloat(a.value || 0))
        .slice(0, count);
}

function getLargestLiabilities(count = 5) {
    return [...getAllLiabilities()]
        .sort((a, b) => parseFloat(b.amount || 0) - parseFloat(a.amount || 0))
        .slice(0, count);
}
