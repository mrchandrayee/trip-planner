// ============================================
// Excel Export Functionality
// Uses SheetJS library to generate Excel files
// ============================================

function exportToExcel() {
    try {
        // Create a new workbook
        const wb = XLSX.utils.book_new();

        // Sheet 1: Summary
        const summaryData = createSummarySheet();
        const summaryWS = XLSX.utils.aoa_to_sheet(summaryData);
        XLSX.utils.book_append_sheet(wb, summaryWS, "Summary");

        // Sheet 2: Client Information
        const clientData = createClientSheet();
        const clientWS = XLSX.utils.aoa_to_sheet(clientData);
        XLSX.utils.book_append_sheet(wb, clientWS, "Client Information");

        // Sheet 3: Assets
        const assetsData = createAssetsSheet();
        const assetsWS = XLSX.utils.aoa_to_sheet(assetsData);
        XLSX.utils.book_append_sheet(wb, assetsWS, "Assets");

        // Sheet 4: Liabilities
        const liabilitiesData = createLiabilitiesSheet();
        const liabilitiesWS = XLSX.utils.aoa_to_sheet(liabilitiesData);
        XLSX.utils.book_append_sheet(wb, liabilitiesWS, "Liabilities");

        // Sheet 5: Analysis
        const analysisData = createAnalysisSheet();
        const analysisWS = XLSX.utils.aoa_to_sheet(analysisData);
        XLSX.utils.book_append_sheet(wb, analysisWS, "Analysis");

        // Generate Excel file
        const fileName = `TRIP_Report_${new Date().toISOString().split('T')[0]}.xlsx`;
        XLSX.writeFile(wb, fileName);

        showToast('Excel file exported successfully!', 'success');
    } catch (error) {
        console.error('Error exporting to Excel:', error);
        showToast('Error exporting Excel file', 'error');
    }
}

function createSummarySheet() {
    const summary = getFinancialSummary();
    const clients = getClientData();
    const currentYear = getCurrentYear();

    return [
        ['TRIP - Timed Retirement Income Plan'],
        ['Financial Summary Report'],
        ['Generated: ' + getFormattedDateTime()],
        [],
        ['Complete Financial Wealth'],
        ['Investment Advisory Team'],
        [],
        ['CLIENT INFORMATION'],
        ['Primary Client:', clients.primary.name],
        ['Current Age:', clients.primary.currentAge],
        ['Retirement Year:', clients.primary.retirementYear],
        ['Age at Retirement:', calculateAgeAtRetirement(clients.primary.currentAge, currentYear, clients.primary.retirementYear)],
        [],
        ['Secondary Client:', clients.secondary.name || 'N/A'],
        ['Current Age:', clients.secondary.currentAge || 'N/A'],
        ['Retirement Year:', clients.secondary.retirementYear || 'N/A'],
        ['Age at Retirement:', clients.secondary.currentAge ? calculateAgeAtRetirement(clients.secondary.currentAge, currentYear, clients.secondary.retirementYear) : 'N/A'],
        [],
        ['Planning Type:', clients.planningType],
        [],
        [],
        ['FINANCIAL SUMMARY'],
        ['Total Assets:', summary.totalAssets],
        ['Total Liabilities:', summary.totalLiabilities],
        ['Net Worth:', summary.netWorth],
        ['Assets Available for Retirement:', summary.availableForRetirement],
        ['Retirement Readiness:', summary.retirementReadinessPercentage.toFixed(2) + '%']
    ];
}

function createClientSheet() {
    const clients = getClientData();
    const currentYear = getCurrentYear();

    return [
        ['Client Information'],
        [],
        ['Field', 'Primary Client', 'Secondary Client'],
        ['Name', clients.primary.name, clients.secondary.name || ''],
        ['Current Age', clients.primary.currentAge, clients.secondary.currentAge || ''],
        ['Retirement Year', clients.primary.retirementYear, clients.secondary.retirementYear || ''],
        ['Age at Retirement',
            calculateAgeAtRetirement(clients.primary.currentAge, currentYear, clients.primary.retirementYear),
            clients.secondary.currentAge ? calculateAgeAtRetirement(clients.secondary.currentAge, currentYear, clients.secondary.retirementYear) : ''],
        [],
        ['Planning Type', clients.planningType, '']
    ];
}

function createAssetsSheet() {
    const assets = getAllAssets();
    const data = [
        ['Asset Portfolio'],
        [],
        ['Description', 'Owner', 'Registration Type', 'Value', 'Available for Retirement'],
    ];

    // Add all assets
    assets.forEach(asset => {
        data.push([
            asset.description,
            asset.owner,
            asset.registrationType,
            asset.value,
            asset.availableForRetirement ? 'Yes' : 'No'
        ]);
    });

    // Add totals
    data.push([]);
    data.push(['TOTAL ASSETS', '', '', getTotalAssets(), '']);
    data.push(['AVAILABLE FOR RETIREMENT', '', '', getAssetsAvailableForRetirement(), '']);

    return data;
}

function createLiabilitiesSheet() {
    const liabilities = getAllLiabilities();
    const data = [
        ['Liabilities Summary'],
        [],
        ['Description', 'Type', 'Amount'],
    ];

    // Add all liabilities
    liabilities.forEach(liability => {
        data.push([
            liability.description,
            liability.type || '',
            liability.amount
        ]);
    });

    // Add total
    data.push([]);
    data.push(['TOTAL LIABILITIES', '', getTotalLiabilities()]);

    return data;
}

function createAnalysisSheet() {
    const summary = getAssetSummaryByOwner();
    const typeSummary = getAssetTypeSummary();

    const data = [
        ['Financial Analysis'],
        [],
        ['ASSETS BY OWNER'],
        ['Owner', 'Count', 'Total Value', 'Available for Retirement'],
    ];

    // Add owner breakdown
    Object.keys(summary).forEach(owner => {
        data.push([
            owner,
            summary[owner].count,
            summary[owner].total,
            summary[owner].available
        ]);
    });

    data.push([]);
    data.push([]);
    data.push(['ASSETS BY TYPE']);
    data.push(['Registration Type', 'Count', 'Total Value']);

    // Add type breakdown
    Object.keys(typeSummary).forEach(type => {
        data.push([
            type,
            typeSummary[type].count,
            typeSummary[type].total
        ]);
    });

    return data;
}

// ============================================
// PDF Export (using browser print)
// ============================================

function exportToPDF() {
    // Switch to reports tab
    switchTab('reports');

    // Wait a moment for content to render
    setTimeout(() => {
        window.print();
    }, 300);
}
