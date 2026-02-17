function generateReport() {
    // Get form values
    const userName = document.getElementById('userName').value;
    const clientPhone = document.getElementById('clientPhone').value;
    const serviceType = document.getElementById('serviceType').value;
    const reportDate = document.getElementById('reportDate').value;
    const reportTime = document.getElementById('reportTime').value;
    const serviceDescription = document.getElementById('serviceDescription').value;
    const itemDetails = document.getElementById('itemDetails').value;
    const customerSignature = document.getElementById('customerSignature').value;

    // Validate form
    if (!userName || !clientPhone || !serviceType || !reportDate || !reportTime || !serviceDescription || !itemDetails || !customerSignature) {
        alert('Please fill in all fields');
        return;
    }

    // Format date
    const dateObj = new Date(reportDate);
    const formattedDate = dateObj.toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    });

    // Populate report
    document.getElementById('displayUser').textContent = userName;
    document.getElementById('displayPhone').textContent = clientPhone;
    document.getElementById('displayServiceType').textContent = serviceType;
    document.getElementById('displayDate').textContent = formattedDate;
    document.getElementById('displayTime').textContent = reportTime;
    document.getElementById('displayDescription').textContent = serviceDescription;
    document.getElementById('displayItemDetails').textContent = itemDetails;
    document.getElementById('displaySignature').textContent = customerSignature;

    // Generate timestamp
    const now = new Date();
    const timestamp = now.toLocaleString('en-US', {
        year: 'numeric',
        month: 'numeric',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit'
    });
    document.getElementById('generatedTime').textContent = timestamp;

    // Show report section
    document.getElementById('reportSection').style.display = 'block';
    window.scrollTo(0, document.getElementById('reportSection').offsetTop - 50);
}

function printReport() {
    window.print();
}

function downloadReport() {
    // Simple PDF download using html2canvas and jsPDF
    // For simplicity, we'll create a printable format
    const element = document.querySelector('.report-container');
    const printWindow = window.open('', '', 'width=900,height=600');
    
    const content = element.innerHTML;
    printWindow.document.write(`
        <!DOCTYPE html>
        <html>
        <head>
            <title>Service Report</title>
            <style>
                body {
                    font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
                    padding: 20px;
                    color: #333;
                }
                h1 { text-align: center; margin-bottom: 20px; }
                hr { border: none; border-top: 3px solid #667eea; }
                .report-row { display: grid; grid-template-columns: repeat(3, 1fr); gap: 20px; margin: 20px 0; padding-bottom: 20px; border-bottom: 1px solid #e0e0e0; }
                .report-item { display: flex; flex-direction: column; }
                .label { color: #666; font-weight: 600; font-size: 12px; text-transform: uppercase; margin-bottom: 5px; }
                .value { color: #333; font-size: 14px; font-weight: 500; }
                .report-section-title { color: #667eea; font-weight: 700; font-size: 14px; text-transform: uppercase; margin: 20px 0 12px 0; }
                .report-text { color: #333; font-size: 13px; line-height: 1.6; white-space: pre-wrap; word-break: break-word; background: #f9f9f9; padding: 15px; border-left: 4px solid #667eea; margin-bottom: 20px; }
                .report-signature { margin-top: 40px; padding-top: 30px; border-top: 1px solid #e0e0e0; }
                .signature-line { border-bottom: 2px solid #333; width: 300px; margin-bottom: 10px; }
                .signature-label { color: #333; font-size: 12px; font-weight: 500; }
                .report-footer { text-align: center; margin-top: 40px; padding-top: 20px; border-top: 1px solid #e0e0e0; color: #999; font-size: 11px; }
            </style>
        </head>
        <body>
            ${content}
        </body>
        </html>
    `);
    
    printWindow.document.close();
    setTimeout(() => {
        printWindow.print();
        printWindow.close();
    }, 250);
}

function exportToExcel() {
    // Get all report data
    const userName = document.getElementById('displayUser').textContent;
    const clientPhone = document.getElementById('displayPhone').textContent;
    const serviceType = document.getElementById('displayServiceType').textContent;
    const reportDate = document.getElementById('displayDate').textContent;
    const reportTime = document.getElementById('displayTime').textContent;
    const serviceDescription = document.getElementById('displayDescription').textContent;
    const itemDetails = document.getElementById('displayItemDetails').textContent;
    const customerSignature = document.getElementById('displaySignature').textContent;
    const generatedTime = document.getElementById('generatedTime').textContent;

    // Create CSV content
    const csvContent = `Service Report Export
========================================
Report Generated: ${generatedTime}

Customer/Company: ${userName}
Phone Number: ${clientPhone}
Service Type: ${serviceType}
Date: ${reportDate}
Time: ${reportTime}

SERVICE DESCRIPTION:
${serviceDescription}

ITEM DETAILS:
${itemDetails}

Customer Signature: ${customerSignature}
`;

    // Create a Blob from the CSV content
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    
    // Create a temporary link and trigger download
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    link.setAttribute('href', url);
    link.setAttribute('download', `Service_Report_${new Date().getTime()}.csv`);
    link.style.visibility = 'hidden';
    
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
}

function newReport() {
    // Hide report section
    document.getElementById('reportSection').style.display = 'none';
    
    // Reset form
    document.getElementById('serviceReportForm').reset();
    
    // Scroll to top
    window.scrollTo(0, 0);
}

// Set today's date as default
document.addEventListener('DOMContentLoaded', function() {
    const today = new Date().toISOString().split('T')[0];
    document.getElementById('reportDate').value = today;
    
    // Set current time as default
    const now = new Date();
    const hours = String(now.getHours()).padStart(2, '0');
    const minutes = String(now.getMinutes()).padStart(2, '0');
    document.getElementById('reportTime').value = `${hours}:${minutes}`;
});

// Add Enter key support for form submission
document.getElementById('serviceReportForm').addEventListener('keypress', function(e) {
    if (e.key === 'Enter' && e.ctrlKey) {
        generateReport();
    }
});
