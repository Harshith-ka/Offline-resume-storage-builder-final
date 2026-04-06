import jsPDF from 'jspdf'
import html2canvas from 'html2canvas'

export interface ExportOptions {
  format: 'a4' | 'letter'
  quality: 'low' | 'medium' | 'high'
  includeWatermark?: boolean
}

export async function exportToPDF(
  elementId: string,
  filename: string,
  options: ExportOptions = { format: 'a4', quality: 'high' }
): Promise<void> {
  const element = document.getElementById(elementId)
  if (!element) {
    throw new Error('Element not found')
  }

  // Show loading state
  const originalContent = element.innerHTML
  
  try {
    // Capture element as canvas
    const canvas = await html2canvas(element, {
      scale: options.quality === 'high' ? 2 : options.quality === 'medium' ? 1.5 : 1,
      useCORS: true,
      logging: false,
      backgroundColor: '#ffffff'
    })

    // PDF dimensions
    const pdf = new jsPDF({
      orientation: 'portrait',
      unit: 'mm',
      format: options.format
    })

    const pageWidth = pdf.internal.pageSize.getWidth()
    const pageHeight = pdf.internal.pageSize.getHeight()
    const imgWidth = pageWidth
    const imgHeight = (canvas.height * imgWidth) / canvas.width

    // Add image to PDF
    const imgData = canvas.toDataURL('image/png')
    pdf.addImage(imgData, 'PNG', 0, 0, imgWidth, imgHeight)

    // Add watermark if needed (for free tier)
    if (options.includeWatermark) {
      pdf.setFontSize(10)
      pdf.setTextColor(200, 200, 200)
      pdf.text('Created with Premium Resume Builder', pageWidth / 2, pageHeight - 5, {
        align: 'center'
      })
    }

    // Save PDF
    pdf.save(filename)
  } catch (error) {
    console.error('PDF export failed:', error)
    throw error
  }
}

export async function exportToImage(
  elementId: string,
  filename: string,
  format: 'png' | 'jpg' = 'png'
): Promise<void> {
  const element = document.getElementById(elementId)
  if (!element) {
    throw new Error('Element not found')
  }

  try {
    const canvas = await html2canvas(element, {
      scale: 2,
      useCORS: true,
      logging: false,
      backgroundColor: '#ffffff'
    })

    const link = document.createElement('a')
    link.download = filename
    link.href = canvas.toDataURL(`image/${format}`)
    link.click()
  } catch (error) {
    console.error('Image export failed:', error)
    throw error
  }
}

export function printResume(elementId: string): void {
  const element = document.getElementById(elementId)
  if (!element) {
    throw new Error('Element not found')
  }

  const printWindow = window.open('', '_blank')
  if (!printWindow) return

  printWindow.document.write(`
    <!DOCTYPE html>
    <html>
      <head>
        <title>Resume</title>
        <style>
          @page {
            size: A4;
            margin: 0;
          }
          body {
            margin: 0;
            padding: 0;
            font-family: Arial, sans-serif;
          }
          @media print {
            body {
              -webkit-print-color-adjust: exact;
              print-color-adjust: exact;
            }
          }
        </style>
      </head>
      <body>
        ${element.innerHTML}
      </body>
    </html>
  `)

  printWindow.document.close()
  printWindow.focus()
  
  setTimeout(() => {
    printWindow.print()
    printWindow.close()
  }, 250)
}
