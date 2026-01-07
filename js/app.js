// =============================================
// Main Application Logic
// UI interactions, form handling, rendering
// =============================================

// Initialize application when DOM is loaded
document.addEventListener('DOMContentLoaded', function () {
    console.log('TRIP Application initializing...');

    // Load and render all data
    renderAllViews();

    // Setup event listeners
    setupEventListeners();

    // Calculate and update ages in real-time
    setupAgeCalculations();

    console.log('TRIP Application ready!');
    showToast('Welcome to TRIP Financial Planner!', 'success');
});

// =============================================
// Tab Switching
// =============================================

function switchTab(tabName) {
    // Hide all tab contents
    document.querySelectorAll('.tab-content').forEach(content => {
        content.classList.remove('active');
    });

    // Remove active class from all tabs
    document.querySelectorAll('.tab').forEach(tab => {
        tab.classList.remove('active');
    });

    // Show selected tab content
    const selectedContent = document.getElementById(`tab-${tabName}`);
    if (selectedContent) {
        selectedContent.classList.add('active');
    }

    // Add active class to selected tab
    const selectedTab = document.querySelector(`.tab[data-tab="${tabName}"]`);
    if (selectedTab) {
        selectedTab.classList.add('active');
    }

    // Refresh view if needed
    if (tabName === 'dashboard') {
        renderDashboard();
    } else if (tabName === 'reports') {
        renderReports();
    }
}

// =============================================
// Rendering Functions
// =============================================

function renderAllViews() {
    renderDashboard();
    renderClientForm();
    renderAssetsTable();
    renderLiabilitiesTable();
    renderReports();
}

function renderDashboard() {
    const summary = getFinancialSummary();
    const clients = getClientData();

    // Update stat cards
    document.getElementById('totalAssets').textContent = formatCurrency(summary.totalAssets);
    document.getElementById('totalLiabilities').textContent = formatCurrency(summary.totalLiabilities);
    document.getElementById('netWorth').textContent = formatCurrency(summary.netWorth);
    document.getElementById('availableRetirement').textContent = formatCurrency(summary.availableForRetirement);

    // Update client summary
    const clientSummaryEl = document.getElementById('clientSummary');
    if (clientSummaryEl) {
        const currentYear = getCurrentYear();
        const primaryRetAge = calculateAgeAtRetirement(clients.primary.currentAge, currentYear, clients.primary.retirementYear);
        const secondaryRetAge = clients.secondary.currentAge ?
            calculateAgeAtRetirement(clients.secondary.currentAge, currentYear, clients.secondary.retirementYear) :
            null;

        clientSummaryEl.innerHTML = `
            <p><strong>${clients.primary.name}</strong> - Age ${clients.primary.currentAge}, retiring at ${primaryRetAge} in ${clients.primary.retirementYear}</p>
            ${clients.secondary.name ?
                `<p><strong>${clients.secondary.name}</strong> - Age ${clients.secondary.currentAge}, retiring at ${secondaryRetAge} in ${clients.secondary.retirementYear}</p>` :
                '<p><em>No secondary client specified</em></p>'
            }
            <p><strong>Planning Type:</strong> ${clients.planningType}</p>
        `;
    }
}

function renderClientForm() {
    const clients = getClientData();

    // Primary client
    document.getElementById('primaryName').value = clients.primary.name || '';
    document.getElementById('primaryAge').value = clients.primary.currentAge || '';
    document.getElementById('primaryRetYear').value = clients.primary.retirementYear || '';

    // Secondary client
    document.getElementById('secondaryName').value = clients.secondary.name || '';
    document.getElementById('secondaryAge').value = clients.secondary.currentAge || '';
    document.getElementById('secondaryRetYear').value = clients.secondary.retirementYear || '';

    // Planning type
    document.getElementById('planningType').value = clients.planningType || 'Joint';

    // Calculate retirement ages
    updateRetirementAges();
}

function renderAssetsTable() {
    const assets = getAllAssets();
    const tbody = document.getElementById('assetsList');

    if (assets.length === 0) {
        tbody.innerHTML = '<tr class="empty-state"><td colspan="6">No assets added yet. Click "Add Asset" to get started.</td></tr>';
    } else {
        tbody.innerHTML = assets.map(asset => `
            <tr>
                <td>${escapeHtml(asset.description)}</td>
                <td>${escapeHtml(asset.owner)}</td>
                <td>${escapeHtml(asset.registrationType)}</td>
                <td class="text-right">${formatCurrency(asset.value)}</td>
                <td class="text-center">${asset.availableForRetirement ? '✓' : '✗'}</td>
                <td class="text-center">
                    <button class="btn-icon btn-edit" onclick="editAsset('${asset.id}')" title="Edit">✏️</button>
                    <button class="btn-icon btn-delete" onclick="deleteAssetConfirm('${asset.id}')" title="Delete">🗑️</button>
                </td>
            </tr>
        `).join('');
    }

    // Update totals
    document.getElementById('assetsTotalDisplay').textContent = formatCurrency(getTotalAssets());
    document.getElementById('assetsAvailableDisplay').textContent = formatCurrency(getAssetsAvailableForRetirement());
}

function renderLiabilitiesTable() {
    const liabilities = getAllLiabilities();
    const tbody = document.getElementById('liabilitiesList');

    if (liabilities.length === 0) {
        tbody.innerHTML = '<tr class="empty-state"><td colspan="4">No liabilities added yet.</td></tr>';
    } else {
        tbody.innerHTML = liabilities.map(liability => `
            <tr>
                <td>${escapeHtml(liability.description)}</td>
                <td>${escapeHtml(liability.type || '')}</td>
                <td class="text-right">${formatCurrency(liability.amount)}</td>
                <td class="text-center">
                    <button class="btn-icon btn-edit" onclick="editLiability('${liability.id}')" title="Edit">✏️</button>
                    <button class="btn-icon btn-delete" onclick="deleteLiabilityConfirm('${liability.id}')" title="Delete">🗑️</button>
                </td>
            </tr>
        `).join('');
    }

    // Update total
    document.getElementById('liabilitiesTotalDisplay').textContent = formatCurrency(getTotalLiabilities());
}

function renderReports() {
    const summary = getFinancialSummary();

    // Net worth statement
    document.getElementById('reportAssets').textContent = formatCurrency(summary.totalAssets);
    document.getElementById('reportLiabilities').textContent = '(' + formatCurrency(summary.totalLiabilities) + ')';
    document.getElementById('reportNetWorth').textContent = formatCurrency(summary.netWorth);

    // Retirement readiness
    document.getElementById('reportAvailable').textContent = formatCurrency(summary.availableForRetirement);
    document.getElementById('reportTotalAssets').textContent = formatCurrency(summary.totalAssets);
    document.getElementById('reportPercentage').textContent = formatPercentage(summary.retirementReadinessPercentage);
}

// =============================================
// Event Listeners Setup
// =============================================

function setupEventListeners() {
    // Client form
    const clientForm = document.getElementById('clientForm');
    if (clientForm) {
        clientForm.addEventListener('submit', handleClientFormSubmit);
    }

    // Asset form
    const assetForm = document.getElementById('assetForm');
    if (assetForm) {
        assetForm.addEventListener('submit', handleAssetFormSubmit);
    }

    // Liability form
    const liabilityForm = document.getElementById('liabilityForm');
    if (liabilityForm) {
        liabilityForm.addEventListener('submit', handleLiabilityFormSubmit);
    }
}

// =============================================
// Client Form Handling
// =============================================

function setupAgeCalculations() {
    const inputs = [
        'primaryAge', 'primaryRetYear',
        'secondaryAge', 'secondaryRetYear'
    ];

    inputs.forEach(id => {
        const el = document.getElementById(id);
        if (el) {
            el.addEventListener('input', updateRetirementAges);
        }
    });
}

function updateRetirementAges() {
    const currentYear = getCurrentYear();

    // Primary client
    const primaryAge = document.getElementById('primaryAge').value;
    const primaryRetYear = document.getElementById('primaryRetYear').value;
    if (primaryAge && primaryRetYear) {
        const retAge = calculateAgeAtRetirement(primaryAge, currentYear, primaryRetYear);
        document.getElementById('primaryRetAge').textContent = retAge || '-';
    } else {
        document.getElementById('primaryRetAge').textContent = '-';
    }

    // Secondary client
    const secondaryAge = document.getElementById('secondaryAge').value;
    const secondaryRetYear = document.getElementById('secondaryRetYear').value;
    if (secondaryAge && secondaryRetYear) {
        const retAge = calculateAgeAtRetirement(secondaryAge, currentYear, secondaryRetYear);
        document.getElementById('secondaryRetAge').textContent = retAge || '-';
    } else {
        document.getElementById('secondaryRetAge').textContent = '-';
    }
}

function handleClientFormSubmit(e) {
    e.preventDefault();

    const clientData = {
        primary: {
            name: document.getElementById('primaryName').value,
            currentAge: parseInt(document.getElementById('primaryAge').value),
            retirementYear: parseInt(document.getElementById('primaryRetYear').value)
        },
        secondary: {
            name: document.getElementById('secondaryName').value,
            currentAge: parseInt(document.getElementById('secondaryAge').value) || null,
            retirementYear: parseInt(document.getElementById('secondaryRetYear').value) || null
        },
        planningType: document.getElementById('planningType').value
    };

    // Validate
    const validation = validateAge(clientData.primary.currentAge);
    if (!validation.valid) {
        showToast(validation.message, 'error');
        return;
    }

    const yearValidation = validateYear(clientData.primary.retirementYear);
    if (!yearValidation.valid) {
        showToast(yearValidation.message, 'error');
        return;
    }

    saveClientData(clientData);
    renderAllViews();
    showToast('Client information saved successfully!', 'success');
}

// =============================================
// Asset Form Handling
// =============================================

function showAssetForm() {
    document.getElementById('assetFormCard').style.display = 'block';
    document.getElementById('assetFormTitle').textContent = 'Add New Asset';
    document.getElementById('assetForm').reset();
    document.getElementById('assetId').value = '';

    // Populate owner dropdown with current names
    const clients = getClientData();
    const ownerSelect = document.getElementById('assetOwner');
    ownerSelect.innerHTML = `
        <option value="">Select Owner</option>
        <option value="${clients.primary.name}">${clients.primary.name}</option>
        ${clients.secondary.name ? `<option value="${clients.secondary.name}">${clients.secondary.name}</option>` : ''}
        <option value="Joint">Joint</option>
    `;
}

function hideAssetForm() {
    document.getElementById('assetFormCard').style.display = 'none';
    document.getElementById('assetForm').reset();
}

function editAsset(id) {
    const asset = getAssetById(id);
    if (!asset) return;

    document.getElementById('assetFormCard').style.display = 'block';
    document.getElementById('assetFormTitle').textContent = 'Edit Asset';
    document.getElementById('assetId').value = asset.id;
    document.getElementById('assetDescription').value = asset.description;
    document.getElementById('assetOwner').value = asset.owner;
    document.getElementById('assetRegistration').value = asset.registrationType;
    document.getElementById('assetValue').value = asset.value;
    document.getElementById('assetAvailable').checked = asset.availableForRetirement;

    // Scroll to form
    document.getElementById('assetFormCard').scrollIntoView({ behavior: 'smooth' });
}

function handleAssetFormSubmit(e) {
    e.preventDefault();

    const assetData = {
        description: document.getElementById('assetDescription').value,
        owner: document.getElementById('assetOwner').value,
        registrationType: document.getElementById('assetRegistration').value,
        value: parseFloat(document.getElementById('assetValue').value),
        availableForRetirement: document.getElementById('assetAvailable').checked
    };

    // Validate
    const validation = validateAmount(assetData.value);
    if (!validation.valid) {
        showToast(validation.message, 'error');
        return;
    }

    const id = document.getElementById('assetId').value;
    if (id) {
        updateAsset(id, assetData);
        showToast('Asset updated successfully!', 'success');
    } else {
        addAsset(assetData);
        showToast('Asset added successfully!', 'success');
    }

    hideAssetForm();
    renderAssetsTable();
    renderDashboard();
}

function deleteAssetConfirm(id) {
    if (confirm('Are you sure you want to delete this asset?')) {
        deleteAsset(id);
        renderAssetsTable();
        renderDashboard();
        showToast('Asset deleted successfully!', 'success');
    }
}

// =============================================
// Liability Form Handling
// =============================================

function showLiabilityForm() {
    document.getElementById('liabilityFormCard').style.display = 'block';
    document.getElementById('liabilityFormTitle').textContent = 'Add New Liability';
    document.getElementById('liabilityForm').reset();
    document.getElementById('liabilityId').value = '';
}

function hideLiabilityForm() {
    document.getElementById('liabilityFormCard').style.display = 'none';
    document.getElementById('liabilityForm').reset();
}

function editLiability(id) {
    const liability = getLiabilityById(id);
    if (!liability) return;

    document.getElementById('liabilityFormCard').style.display = 'block';
    document.getElementById('liabilityFormTitle').textContent = 'Edit Liability';
    document.getElementById('liabilityId').value = liability.id;
    document.getElementById('liabilityDescription').value = liability.description;
    document.getElementById('liabilityAmount').value = liability.amount;
    document.getElementById('liabilityType').value = liability.type || '';

    // Scroll to form
    document.getElementById('liabilityFormCard').scrollIntoView({ behavior: 'smooth' });
}

function handleLiabilityFormSubmit(e) {
    e.preventDefault();

    const liabilityData = {
        description: document.getElementById('liabilityDescription').value,
        amount: parseFloat(document.getElementById('liabilityAmount').value),
        type: document.getElementById('liabilityType').value
    };

    // Validate
    const validation = validateAmount(liabilityData.amount);
    if (!validation.valid) {
        showToast(validation.message, 'error');
        return;
    }

    const id = document.getElementById('liabilityId').value;
    if (id) {
        updateLiability(id, liabilityData);
        showToast('Liability updated successfully!', 'success');
    } else {
        addLiability(liabilityData);
        showToast('Liability added successfully!', 'success');
    }

    hideLiabilityForm();
    renderLiabilitiesTable();
    renderDashboard();
}

function deleteLiabilityConfirm(id) {
    if (confirm('Are you sure you want to delete this liability?')) {
        deleteLiability(id);
        renderLiabilitiesTable();
        renderDashboard();
        showToast('Liability deleted successfully!', 'success');
    }
}

// =============================================
// Utility Functions
// =============================================

function showToast(message, type = 'success') {
    const toast = document.getElementById('toast');
    if (!toast) return;

    toast.textContent = message;
    toast.className = `toast ${type} show`;

    setTimeout(() => {
        toast.classList.remove('show');
    }, 3000);
}

function escapeHtml(text) {
    if (!text) return '';
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}
