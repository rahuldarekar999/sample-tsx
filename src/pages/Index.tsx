import { useState } from "react";
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { AppSidebar } from "@/components/AppSidebar";
import { VulnerabilityCard } from "@/components/VulnerabilityCard";
import { VulnerabilityChart } from "@/components/VulnerabilityChart";
import { VulnerabilityTable } from "@/components/VulnerabilityTable";
import { ImportExport } from "@/components/ImportExport";
import { ReportComparison } from "@/components/ReportComparison";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Upload, Download, GitCompare, Shield, TrendingUp, FileText, BarChart3 } from "lucide-react";
import { mockVulnerabilities, getVulnerabilityStats, getSeverityChartData, getStatusChartData, Vulnerability } from "@/data/mockData";
import securityHero from "@/assets/security-hero.jpg";

const Index = () => {
  const [vulnerabilities, setVulnerabilities] = useState<Vulnerability[]>(mockVulnerabilities);
  const [activeTab, setActiveTab] = useState("dashboard");
  const stats = getVulnerabilityStats(vulnerabilities);
  const severityData = getSeverityChartData(vulnerabilities);
  const statusData = getStatusChartData(vulnerabilities);

  const handleRemarkUpdate = (id: string, remark: string) => {
    setVulnerabilities(prev => 
      prev.map(vuln => 
        vuln.id === id ? { ...vuln, remark } : vuln
      )
    );
  };

  const handleImport = (newData: Vulnerability[]) => {
    setVulnerabilities(prev => [...prev, ...newData]);
  };

  const renderTabContent = () => {
    switch (activeTab) {
      case "import-export":
        return <ImportExport onImport={handleImport} data={vulnerabilities} />;
      case "comparison":
        return <ReportComparison currentData={vulnerabilities} />;
      case "table":
        return (
          <VulnerabilityTable
            data={vulnerabilities}
            onRemarkUpdate={handleRemarkUpdate}
          />
        );
      default:
        return (
          <div className="space-y-6">
            {/* Hero Section */}
            <Card className="relative overflow-hidden bg-gradient-primary text-primary-foreground">
              <div 
                className="absolute inset-0 opacity-20"
                style={{
                  backgroundImage: `url(${securityHero})`,
                  backgroundSize: "cover",
                  backgroundPosition: "center"
                }}
              />
              <CardContent className="relative p-8">
                <div className="flex items-center justify-between">
                  <div>
                    <h2 className="text-3xl font-bold mb-2">Security Overview</h2>
                    <p className="text-primary-foreground/80 text-lg">
                      Monitor and manage your vulnerability landscape
                    </p>
                  </div>
                  <Shield className="h-16 w-16 text-primary-foreground/60" />
                </div>
              </CardContent>
            </Card>

            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
              <VulnerabilityCard
                title="Total Vulnerabilities"
                count={stats.total}
                severity="total"
                trend={5}
              />
              <VulnerabilityCard
                title="Critical"
                count={stats.critical}
                severity="critical"
                trend={1}
              />
              <VulnerabilityCard
                title="High"
                count={stats.high}
                severity="high"
                trend={-2}
              />
              <VulnerabilityCard
                title="Medium"
                count={stats.medium}
                severity="medium"
                trend={3}
              />
              <VulnerabilityCard
                title="Low"
                count={stats.low}
                severity="low"
                trend={1}
              />
            </div>

            {/* Quick Actions */}
            <Card className="bg-gradient-card shadow-card">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <TrendingUp className="h-5 w-5" />
                  Key Metrics
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-success">{stats.fixed}</div>
                    <div className="text-sm text-muted-foreground">Fixed Vulnerabilities</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-medium">{stats.inProgress}</div>
                    <div className="text-sm text-muted-foreground">In Progress</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-critical">{stats.open}</div>
                    <div className="text-sm text-muted-foreground">Open Issues</div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Charts */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <VulnerabilityChart
                title="Vulnerabilities by Severity"
                data={severityData}
                type="bar"
              />
              <VulnerabilityChart
                title="Status Distribution"
                data={statusData}
                type="pie"
              />
            </div>
          </div>
        );
    }
  };

  return (
    <SidebarProvider>
      <div className="min-h-screen flex w-full bg-background">
        <AppSidebar />
        
        <div className="flex-1 flex flex-col">
          {/* Header */}
          <header className="border-b bg-card/95 backdrop-blur supports-[backdrop-filter]:bg-card/60">
            <div className="flex h-16 items-center gap-4 px-6">
              <SidebarTrigger />
              <div className="flex-1">
                <h1 className="text-2xl font-bold bg-gradient-primary bg-clip-text text-transparent">
                  VAPT Dashboard
                </h1>
                <p className="text-sm text-muted-foreground">
                  Vulnerability Assessment & Penetration Testing Management
                </p>
              </div>
              <div className="flex items-center gap-2">
                <Button 
                  size="sm" 
                  className="gap-2"
                  variant={activeTab === "import-export" ? "default" : "outline"}
                  onClick={() => setActiveTab("import-export")}
                >
                  <Upload className="h-4 w-4" />
                  Import/Export
                </Button>
                <Button 
                  size="sm" 
                  variant={activeTab === "comparison" ? "default" : "outline"}
                  className="gap-2"
                  onClick={() => setActiveTab("comparison")}
                >
                  <GitCompare className="h-4 w-4" />
                  Compare
                </Button>
                <Button 
                  size="sm" 
                  variant={activeTab === "table" ? "default" : "outline"}
                  className="gap-2"
                  onClick={() => setActiveTab("table")}
                >
                  <FileText className="h-4 w-4" />
                  Table View
                </Button>
                <Button 
                  size="sm" 
                  variant={activeTab === "dashboard" ? "default" : "outline"}
                  className="gap-2"
                  onClick={() => setActiveTab("dashboard")}
                >
                  <BarChart3 className="h-4 w-4" />
                  Dashboard
                </Button>
              </div>
            </div>
          </header>

          {/* Main Content */}
          <main className="flex-1 p-6">
            {renderTabContent()}
          </main>
        </div>
      </div>
    </SidebarProvider>
  );
};

export default Index;
