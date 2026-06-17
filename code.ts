function doPost(e: any) {
  try {
    const data = JSON.parse(e.postData.contents);
    const type = data.type; // 'RSVP' or 'Wishes'
    
    const ss = SpreadsheetApp.getActiveSpreadsheet();
    let sheet = ss.getSheetByName(type);
    
    // Auto-generate sheet and headers if it doesn't exist
    if (!sheet) {
      sheet = ss.insertSheet(type);
      let headers: string[] = [];
      
      if (type === 'RSVP') {
        headers = ['Timestamp', 'Full Name', 'Guests', 'Dietary Notes'];
      } else if (type === 'Wishes') {
        headers = ['Timestamp', 'Name', 'Message'];
      }
      
      if (headers.length > 0) {
        sheet.appendRow(headers);
        
        // Style the headers (Gold Theme)
        const headerRange = sheet.getRange(1, 1, 1, headers.length);
        headerRange.setFontWeight("bold");
        headerRange.setBackground("#d4af37"); 
        headerRange.setFontColor("#ffffff");
      }
    }
    
    // Append the row data
    const timestamp = new Date();
    let rowData: any[] = [];
    
    if (type === 'RSVP') {
      rowData = [timestamp, data.fullName, data.guests, data.dietaryNotes || "None"];
    } else if (type === 'Wishes') {
      rowData = [timestamp, data.name, data.message];
    }
    
    if (rowData.length > 0) {
      sheet.appendRow(rowData);
    }
    
    return ContentService.createTextOutput(JSON.stringify({ status: 'success' }))
      .setMimeType(ContentService.MimeType.JSON);
      
  } catch (error: any) {
    return ContentService.createTextOutput(JSON.stringify({ status: 'error', message: error.toString() }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}

// Handle preflight CORS requests
function doOptions(e: any) {
  return ContentService.createTextOutput("")
    .setMimeType(ContentService.MimeType.JSON);
}
