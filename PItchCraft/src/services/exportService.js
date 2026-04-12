import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';

export const exportPitchToPDF = async (pitchData, elementId = 'pitch-content') => {
  try {
    const element = document.getElementById(elementId);
    if (!element) {
      throw new Error('Pitch content element not found');
    }

    // Create canvas from HTML element
    const canvas = await html2canvas(element, {
      scale: 2,
      useCORS: true,
      allowTaint: true
    });

    // Create PDF
    const imgData = canvas.toDataURL('image/png');
    const pdf = new jsPDF('p', 'mm', 'a4');
    
    const imgWidth = 210;
    const pageHeight = 295;
    const imgHeight = (canvas.height * imgWidth) / canvas.width;
    let heightLeft = imgHeight;

    let position = 0;

    // Add image to PDF
    pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight);
    heightLeft -= pageHeight;

    // Add new pages if content is longer than one page
    while (heightLeft >= 0) {
      position = heightLeft - imgHeight;
      pdf.addPage();
      pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight);
      heightLeft -= pageHeight;
    }

    // Save PDF
    const fileName = `${pitchData.startupName || 'Startup-Pitch'}-${new Date().toISOString().split('T')[0]}.pdf`;
    pdf.save(fileName);
    
    return fileName;
  } catch (error) {
    console.error('Error exporting PDF:', error);
    throw new Error('Failed to export PDF');
  }
};

export const generatePitchShareLink = (pitchData) => {
  // Create a shareable link (in a real app, this would be a shortened URL)
  const baseUrl = window.location.origin;
  const encodedData = encodeURIComponent(JSON.stringify(pitchData));
  return `${baseUrl}/share?data=${encodedData}`;
};
