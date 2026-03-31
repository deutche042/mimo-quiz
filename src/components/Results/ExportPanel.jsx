import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Download, FileText, Printer, FileJson } from 'lucide-react';
import jsPDF from 'jspdf';

export function ExportPanel({ questions, subject }) {
  const [exporting, setExporting] = useState(false);

  const exportToPDF = async () => {
    setExporting(true);
    try {
      const doc = new jsPDF();
      
      doc.setFontSize(20);
      doc.setTextColor(0, 212, 255);
      doc.text(`MedQ AI — ${subject || 'Medical'} Exam`, 20, 25);
      
      doc.setFontSize(12);
      doc.setTextColor(100, 100, 100);
      doc.text(`Generated: ${new Date().toLocaleDateString()}`, 20, 35);
      doc.text(`Total Questions: ${questions?.length || 0}`, 20, 43);
      
      let y = 55;
      let pageNum = 1;

      questions.forEach((q, i) => {
        if (y > 270) {
          doc.addPage();
          pageNum++;
          y = 20;
        }

        doc.setFontSize(11);
        doc.setTextColor(0, 0, 0);
        doc.setFont('helvetica', 'bold');
        doc.text(`Q${i+1}. [${q.type}]`, 20, y);
        y += 7;

        doc.setFont('helvetica', 'normal');
        const lines = doc.splitTextToSize(q.question || '', 170);
        lines.forEach(line => {
          doc.text(line, 25, y);
          y += 5;
        });
        y += 3;

        if (q.type === 'MCQ' && q.options) {
          Object.entries(q.options).forEach(([k, v]) => {
            if (y > 270) {
              doc.addPage();
              y = 20;
            }
            doc.text(`  ${k}. ${v}`, 25, y);
            y += 5;
          });
          y += 3;
        }

        if (y > 270) {
          doc.addPage();
          y = 20;
        }
      });

      doc.save(`MedQ_${subject || 'Exam'}_${Date.now()}.pdf`);
    } catch (err) {
      console.error('Export PDF error:', err);
    }
    setExporting(false);
  };

  const exportToWord = () => {
    setExporting(true);
    let content = `MedQ AI — ${subject || 'Medical'} Exam\n\n`;
    content += `Generated: ${new Date().toLocaleDateString()}\n`;
    content += `Total Questions: ${questions?.length || 0}\n\n`;

    questions.forEach((q, i) => {
      content += `Q${i+1}. [${q.type}] ${q.question}\n\n`;
      
      if (q.type === 'MCQ' && q.options) {
        Object.entries(q.options).forEach(([k, v]) => {
          content += `  ${k}. ${v}\n`;
        });
        content += `\n`;
      }
    });

    const blob = new Blob([content], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `MedQ_${subject || 'Exam'}_${Date.now()}.txt`;
    a.click();
    URL.revokeObjectURL(url);
    setExporting(false);
  };

  const exportToJSON = () => {
    const data = { subject, date: new Date().toISOString(), questions };
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `MedQ_${subject || 'Exam'}_${Date.now()}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const printQuestions = () => {
    window.print();
  };

  const buttons = [
    { icon: <FileText size={20} />, label: 'PDF', action: exportToPDF },
    { icon: <Download size={20} />, label: 'Word', action: exportToWord },
    { icon: <FileJson size={20} />, label: 'JSON', action: exportToJSON },
    { icon: <Printer size={20} />, label: 'Print', action: printQuestions },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="fixed bottom-0 left-0 right-0 bg-bg-card border-t border-gray-800 p-4"
    >
      <div className="max-w-4xl mx-auto flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="font-bold text-primary">Export Questions:</span>
          <span className="text-text-muted">{questions?.length || 0} questions</span>
        </div>
        <div className="flex gap-3">
          {buttons.map((btn, idx) => (
            <motion.button
              key={idx}
              onClick={btn.action}
              disabled={exporting}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="flex items-center gap-2 px-4 py-2 bg-bg-surface border border-gray-600 rounded-lg hover:border-primary transition-colors"
            >
              {btn.icon}
              <span>{btn.label}</span>
            </motion.button>
          ))}
        </div>
      </div>
    </motion.div>
  );
}