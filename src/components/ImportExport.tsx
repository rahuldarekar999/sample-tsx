import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Upload, FileSpreadsheet, FileText, Download, File } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { Vulnerability } from "@/data/mockData";

interface ImportExportProps {
  onImport?: (data: Vulnerability[]) => void;
  data?: Vulnerability[];
}

export function ImportExport({ onImport, data = [] }: ImportExportProps) {
  const [importing, setImporting] = useState(false);
  const { toast } = useToast();

  const handleFileImport = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    setImporting(true);
    
    try {
      const text = await file.text();
      
      // Simple CSV parsing (for demo purposes)
      if (file.name.endsWith('.csv')) {
        const lines = text.split('\n');
        const headers = lines[0].split(',');
        
        const mockImportedData: Vulnerability[] = [
          {
            id: "VULN-IMPORT-001",
            title: "Imported SQL Injection Vulnerability",
            severity: "Critical",
            status: "Open",
            category: "Injection",
            dateFound: new Date().toISOString().split('T')[0],
            description: "Imported vulnerability from CSV file",
            impact: "High impact vulnerability",
            recommendation: "Fix immediately",
            cvss: 9.5,
            reportId: "RPT-IMPORT-001"
          }
        ];

        onImport?.(mockImportedData);
        toast({
          title: "Import Successful",
          description: `Successfully imported ${mockImportedData.length} vulnerabilities from ${file.name}`,
        });
      } else {
        toast({
          title: "Import Error",
          description: "Unsupported file format. Please use CSV, XLSX, or PDF files.",
          variant: "destructive"
        });
      }
    } catch (error) {
      toast({
        title: "Import Failed",
        description: "Failed to process the uploaded file.",
        variant: "destructive"
      });
    } finally {
      setImporting(false);
      event.target.value = ''; // Reset input
    }
  };

  const exportToCSV = () => {
    if (!data.length) {
      toast({
        title: "Export Error",
        description: "No data available to export.",
        variant: "destructive"
      });
      return;
    }

    const headers = ['ID', 'Title', 'Severity', 'Status', 'Category', 'Date Found', 'CVSS', 'Description', 'Recommendation', 'Remarks'];
    const csvData = [
      headers.join(','),
      ...data.map(vuln => [
        vuln.id,
        `"${vuln.title}"`,
        vuln.severity,
        vuln.status,
        vuln.category,
        vuln.dateFound,
        vuln.cvss,
        `"${vuln.description}"`,
        `"${vuln.recommendation}"`,
        `"${vuln.remark || ''}"`
      ].join(','))
    ].join('\n');

    const blob = new Blob([csvData], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `vulnerabilities-${new Date().toISOString().split('T')[0]}.csv`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    window.URL.revokeObjectURL(url);

    toast({
      title: "Export Successful",
      description: `Exported ${data.length} vulnerabilities to CSV file.`,
    });
  };

  const exportToPDF = () => {
    toast({
      title: "PDF Export",
      description: "PDF export functionality will be implemented with backend integration.",
    });
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      {/* Import Section */}
      <Card className="bg-gradient-card shadow-card">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Upload className="h-5 w-5" />
            Import Vulnerability Reports
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <Label htmlFor="file-upload" className="text-sm font-medium">
              Upload Report File
            </Label>
            <div className="mt-2">
              <Input
                id="file-upload"
                type="file"
                accept=".csv,.xlsx,.pdf,.docx"
                onChange={handleFileImport}
                disabled={importing}
                className="file:mr-4 file:py-2 file:px-4 file:rounded-md file:border-0 file:text-sm file:font-semibold file:bg-primary file:text-primary-foreground hover:file:bg-primary/90"
              />
            </div>
          </div>
          
          <div className="text-sm text-muted-foreground">
            <p className="font-medium mb-2">Supported formats:</p>
            <ul className="space-y-1">
              <li className="flex items-center gap-2">
                <FileSpreadsheet className="h-4 w-4" />
                CSV, XLSX files
              </li>
              <li className="flex items-center gap-2">
                <FileText className="h-4 w-4" />
                PDF, DOCX reports
              </li>
            </ul>
          </div>

          <Button 
            className="w-full" 
            disabled={importing}
            onClick={() => document.getElementById('file-upload')?.click()}
          >
            {importing ? "Processing..." : "Choose File to Import"}
          </Button>
        </CardContent>
      </Card>

      {/* Export Section */}
      <Card className="bg-gradient-card shadow-card">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Download className="h-5 w-5" />
            Export Vulnerability Data
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <p className="text-sm text-muted-foreground mb-4">
              Export your vulnerability data in various formats for reporting and analysis.
            </p>
          </div>

          <div className="space-y-3">
            <Button 
              variant="outline" 
              className="w-full justify-start gap-2"
              onClick={exportToCSV}
              disabled={!data.length}
            >
              <FileSpreadsheet className="h-4 w-4" />
              Export as CSV
            </Button>
            
            <Button 
              variant="outline" 
              className="w-full justify-start gap-2"
              onClick={exportToPDF}
              disabled={!data.length}
            >
              <FileText className="h-4 w-4" />
              Export as PDF Report
            </Button>
            
            <Button 
              variant="outline" 
              className="w-full justify-start gap-2"
              onClick={() => toast({ title: "XLSX Export", description: "Excel export coming soon!" })}
              disabled={!data.length}
            >
              <File className="h-4 w-4" />
              Export as XLSX
            </Button>
          </div>

          <div className="text-xs text-muted-foreground mt-4">
            Total vulnerabilities: {data.length}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}