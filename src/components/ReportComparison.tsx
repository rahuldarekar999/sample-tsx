import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { GitCompare, TrendingUp, TrendingDown, Equal, Plus, Minus } from "lucide-react";
import { Vulnerability } from "@/data/mockData";
import { cn } from "@/lib/utils";

interface ComparisonResult {
  fixed: Vulnerability[];
  new: Vulnerability[];
  unchanged: Vulnerability[];
  total: {
    previous: number;
    current: number;
    change: number;
  };
  severityChanges: {
    [key: string]: { previous: number; current: number; change: number };
  };
}

interface ReportComparisonProps {
  currentData: Vulnerability[];
  onCompare?: (result: ComparisonResult) => void;
}

// Mock previous report data for comparison
const mockPreviousData: Vulnerability[] = [
  {
    id: "VULN-001",
    title: "SQL Injection in Login Form",
    severity: "Critical",
    status: "Fixed", // This was Open, now Fixed
    category: "Injection",
    dateFound: "2023-12-15",
    dateFixed: "2024-01-20",
    description: "SQL injection vulnerability found in the login authentication system",
    impact: "Complete database compromise possible",
    recommendation: "Implement parameterized queries and input validation",
    cvss: 9.8,
    reportId: "RPT-2023-001"
  },
  {
    id: "VULN-003",
    title: "Insecure Direct Object Reference",
    severity: "High", 
    status: "Fixed",
    category: "Access Control",
    dateFound: "2023-12-10",
    dateFixed: "2024-01-18",
    description: "Users can access other users' data by changing URL parameters",
    impact: "Unauthorized data access",
    recommendation: "Implement proper authorization checks",
    cvss: 8.1,
    reportId: "RPT-2023-001"
  },
  {
    id: "VULN-PREV-001",
    title: "Outdated SSL Certificate",
    severity: "Medium",
    status: "Open",
    category: "Configuration",
    dateFound: "2023-12-01",
    description: "SSL certificate is nearing expiration",
    impact: "Security warnings for users",
    recommendation: "Renew SSL certificate",
    cvss: 5.0,
    reportId: "RPT-2023-001"
  }
];

export function ReportComparison({ currentData, onCompare }: ReportComparisonProps) {
  const [selectedReport, setSelectedReport] = useState<string>("RPT-2023-001");
  const [comparisonResult, setComparisonResult] = useState<ComparisonResult | null>(null);
  const [isComparing, setIsComparing] = useState(false);

  const performComparison = () => {
    setIsComparing(true);
    
    // Simulate API call delay
    setTimeout(() => {
      const previousData = mockPreviousData;
      
      // Find fixed vulnerabilities (existed before, now fixed or not present)
      const fixed = previousData.filter(prev => {
        const current = currentData.find(curr => curr.id === prev.id);
        return !current || current.status === "Fixed";
      });

      // Find new vulnerabilities (present now, wasn't before)
      const newVulns = currentData.filter(curr => 
        !previousData.find(prev => prev.id === curr.id)
      );

      // Find unchanged vulnerabilities
      const unchanged = currentData.filter(curr => {
        const prev = previousData.find(p => p.id === curr.id);
        return prev && curr.status === prev.status && curr.status !== "Fixed";
      });

      // Calculate totals and changes
      const result: ComparisonResult = {
        fixed,
        new: newVulns,
        unchanged,
        total: {
          previous: previousData.length,
          current: currentData.length,
          change: currentData.length - previousData.length
        },
        severityChanges: {
          Critical: {
            previous: previousData.filter(v => v.severity === "Critical").length,
            current: currentData.filter(v => v.severity === "Critical").length,
            change: currentData.filter(v => v.severity === "Critical").length - 
                   previousData.filter(v => v.severity === "Critical").length
          },
          High: {
            previous: previousData.filter(v => v.severity === "High").length,
            current: currentData.filter(v => v.severity === "High").length,
            change: currentData.filter(v => v.severity === "High").length - 
                   previousData.filter(v => v.severity === "High").length
          },
          Medium: {
            previous: previousData.filter(v => v.severity === "Medium").length,
            current: currentData.filter(v => v.severity === "Medium").length,
            change: currentData.filter(v => v.severity === "Medium").length - 
                   previousData.filter(v => v.severity === "Medium").length
          },
          Low: {
            previous: previousData.filter(v => v.severity === "Low").length,
            current: currentData.filter(v => v.severity === "Low").length,
            change: currentData.filter(v => v.severity === "Low").length - 
                   previousData.filter(v => v.severity === "Low").length
          }
        }
      };

      setComparisonResult(result);
      onCompare?.(result);
      setIsComparing(false);
    }, 1500);
  };

  const getChangeIcon = (change: number) => {
    if (change > 0) return <TrendingUp className="h-4 w-4 text-critical" />;
    if (change < 0) return <TrendingDown className="h-4 w-4 text-success" />;
    return <Equal className="h-4 w-4 text-muted-foreground" />;
  };

  const getChangeColor = (change: number) => {
    if (change > 0) return "text-critical";
    if (change < 0) return "text-success";
    return "text-muted-foreground";
  };

  return (
    <div className="space-y-6">
      {/* Comparison Controls */}
      <Card className="bg-gradient-card shadow-card">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <GitCompare className="h-5 w-5" />
            Report Comparison
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1">
              <label className="text-sm font-medium mb-2 block">
                Compare with Previous Report
              </label>
              <Select value={selectedReport} onValueChange={setSelectedReport}>
                <SelectTrigger>
                  <SelectValue placeholder="Select previous report" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="RPT-2023-001">Report Dec 2023 (RPT-2023-001)</SelectItem>
                  <SelectItem value="RPT-2023-002">Report Nov 2023 (RPT-2023-002)</SelectItem>
                  <SelectItem value="RPT-2023-003">Report Oct 2023 (RPT-2023-003)</SelectItem>
                </SelectContent>
              </Select>
            </div>
            
            <div className="flex items-end">
              <Button 
                onClick={performComparison}
                disabled={isComparing}
                className="gap-2"
              >
                <GitCompare className="h-4 w-4" />
                {isComparing ? "Comparing..." : "Compare Reports"}
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Comparison Results */}
      {comparisonResult && (
        <div className="space-y-6">
          {/* Summary Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Card className="bg-gradient-card shadow-card">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">Fixed Vulnerabilities</p>
                    <p className="text-2xl font-bold text-success">{comparisonResult.fixed.length}</p>
                  </div>
                  <Minus className="h-8 w-8 text-success" />
                </div>
              </CardContent>
            </Card>

            <Card className="bg-gradient-card shadow-card">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">New Vulnerabilities</p>
                    <p className="text-2xl font-bold text-critical">{comparisonResult.new.length}</p>
                  </div>
                  <Plus className="h-8 w-8 text-critical" />
                </div>
              </CardContent>
            </Card>

            <Card className="bg-gradient-card shadow-card">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">Total Change</p>
                    <p className={cn("text-2xl font-bold", getChangeColor(comparisonResult.total.change))}>
                      {comparisonResult.total.change > 0 ? "+" : ""}{comparisonResult.total.change}
                    </p>
                  </div>
                  {getChangeIcon(comparisonResult.total.change)}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Severity Changes */}
          <Card className="bg-gradient-card shadow-card">
            <CardHeader>
              <CardTitle>Severity-wise Changes</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                {Object.entries(comparisonResult.severityChanges).map(([severity, data]) => (
                  <div key={severity} className="text-center p-4 border rounded-lg">
                    <Badge className={cn(
                      "mb-2",
                      severity === "Critical" ? "bg-critical text-critical-foreground" :
                      severity === "High" ? "bg-high text-high-foreground" :
                      severity === "Medium" ? "bg-medium text-medium-foreground" :
                      "bg-low text-low-foreground"
                    )}>
                      {severity}
                    </Badge>
                    <div className="space-y-1">
                      <div className="text-sm text-muted-foreground">
                        {data.previous} → {data.current}
                      </div>
                      <div className={cn("font-bold flex items-center justify-center gap-1", getChangeColor(data.change))}>
                        {getChangeIcon(data.change)}
                        {data.change > 0 ? "+" : ""}{data.change}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Detailed Lists */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Fixed Vulnerabilities */}
            <Card className="bg-gradient-card shadow-card">
              <CardHeader>
                <CardTitle className="text-success">Fixed Vulnerabilities</CardTitle>
              </CardHeader>
              <CardContent>
                {comparisonResult.fixed.length > 0 ? (
                  <div className="space-y-2">
                    {comparisonResult.fixed.map((vuln) => (
                      <div key={vuln.id} className="p-3 border rounded-lg bg-success/5">
                        <div className="font-medium">{vuln.title}</div>
                        <div className="text-sm text-muted-foreground">{vuln.id}</div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-4 text-muted-foreground">
                    No vulnerabilities were fixed
                  </div>
                )}
              </CardContent>
            </Card>

            {/* New Vulnerabilities */}
            <Card className="bg-gradient-card shadow-card">
              <CardHeader>
                <CardTitle className="text-critical">New Vulnerabilities</CardTitle>
              </CardHeader>
              <CardContent>
                {comparisonResult.new.length > 0 ? (
                  <div className="space-y-2">
                    {comparisonResult.new.map((vuln) => (
                      <div key={vuln.id} className="p-3 border rounded-lg bg-critical/5">
                        <div className="font-medium">{vuln.title}</div>
                        <div className="text-sm text-muted-foreground">{vuln.id}</div>
                        <Badge className={cn(
                          "mt-1 text-xs",
                          vuln.severity === "Critical" ? "bg-critical text-critical-foreground" :
                          vuln.severity === "High" ? "bg-high text-high-foreground" :
                          vuln.severity === "Medium" ? "bg-medium text-medium-foreground" :
                          "bg-low text-low-foreground"
                        )}>
                          {vuln.severity}
                        </Badge>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-4 text-muted-foreground">
                    No new vulnerabilities found
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      )}
    </div>
  );
}
