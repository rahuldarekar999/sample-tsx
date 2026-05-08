export interface Vulnerability {
  id: string;
  title: string;
  severity: "Critical" | "High" | "Medium" | "Low";
  status: "Open" | "Fixed" | "In Progress" | "Closed";
  category: string;
  dateFound: string;
  dateFixed?: string;
  description: string;
  impact: string;
  recommendation: string;
  remark?: string;
  cvss: number;
  reportId: string;
}

export const mockVulnerabilities: Vulnerability[] = [
  {
    id: "VULN-001",
    title: "SQL Injection in Login Form",
    severity: "Critical",
    status: "Open",
    category: "Injection",
    dateFound: "2024-01-15",
    description: "SQL injection vulnerability found in the login authentication system",
    impact: "Complete database compromise possible",
    recommendation: "Implement parameterized queries and input validation",
    cvss: 9.8,
    reportId: "RPT-2024-001"
  },
  {
    id: "VULN-002", 
    title: "Cross-Site Scripting (XSS) in User Profile",
    severity: "High",
    status: "In Progress",
    category: "XSS",
    dateFound: "2024-01-12",
    description: "Stored XSS vulnerability in user profile page",
    impact: "Session hijacking and data theft",
    recommendation: "Implement proper input sanitization and output encoding",
    remark: "Fix scheduled for next sprint",
    cvss: 7.5,
    reportId: "RPT-2024-001"
  },
  {
    id: "VULN-003",
    title: "Insecure Direct Object Reference",
    severity: "High", 
    status: "Fixed",
    category: "Access Control",
    dateFound: "2024-01-10",
    dateFixed: "2024-01-20",
    description: "Users can access other users' data by changing URL parameters",
    impact: "Unauthorized data access",
    recommendation: "Implement proper authorization checks",
    cvss: 8.1,
    reportId: "RPT-2024-001"
  },
  {
    id: "VULN-004",
    title: "Weak Password Policy",
    severity: "Medium",
    status: "Open",
    category: "Authentication",
    dateFound: "2024-01-08",
    description: "Password policy allows weak passwords",
    impact: "Account compromise through brute force",
    recommendation: "Enforce strong password requirements",
    cvss: 5.3,
    reportId: "RPT-2024-001"
  },
  {
    id: "VULN-005",
    title: "Missing Security Headers",
    severity: "Low",
    status: "Open",
    category: "Configuration",
    dateFound: "2024-01-05",
    description: "Missing security headers like HSTS, CSP",
    impact: "Reduced security posture",
    recommendation: "Implement comprehensive security headers",
    cvss: 3.1,
    reportId: "RPT-2024-001"
  },
  {
    id: "VULN-006",
    title: "Information Disclosure in Error Messages",
    severity: "Medium",
    status: "Fixed",
    category: "Information Disclosure",
    dateFound: "2024-01-03",
    dateFixed: "2024-01-18",
    description: "Detailed error messages reveal system information",
    impact: "Information leakage for reconnaissance",
    recommendation: "Implement generic error messages",
    cvss: 4.3,
    reportId: "RPT-2024-001"
  },
  {
    id: "VULN-007",
    title: "Unvalidated Redirects",
    severity: "Medium",
    status: "In Progress",
    category: "Redirect",
    dateFound: "2024-01-01",
    description: "Application redirects users to unvalidated URLs",
    impact: "Phishing attacks and malware distribution",
    recommendation: "Validate all redirect URLs against whitelist",
    remark: "Testing fix in staging environment",
    cvss: 5.0,
    reportId: "RPT-2024-001"
  },
  {
    id: "VULN-008",
    title: "Session Fixation",
    severity: "High",
    status: "Open",
    category: "Session Management",
    dateFound: "2023-12-28",
    description: "Application does not generate new session ID after login",
    impact: "Session hijacking possible",
    recommendation: "Regenerate session ID after authentication",
    cvss: 7.0,
    reportId: "RPT-2024-001"
  }
];

export const getVulnerabilityStats = (data: Vulnerability[]) => {
  const stats = {
    total: data.length,
    critical: data.filter(v => v.severity === "Critical").length,
    high: data.filter(v => v.severity === "High").length,
    medium: data.filter(v => v.severity === "Medium").length,
    low: data.filter(v => v.severity === "Low").length,
    fixed: data.filter(v => v.status === "Fixed").length,
    open: data.filter(v => v.status === "Open").length,
    inProgress: data.filter(v => v.status === "In Progress").length
  };

  return stats;
};

export const getSeverityChartData = (data: Vulnerability[]) => {
  const stats = getVulnerabilityStats(data);
  return [
    { name: "Critical", value: stats.critical, color: "hsl(var(--critical))" },
    { name: "High", value: stats.high, color: "hsl(var(--high))" },
    { name: "Medium", value: stats.medium, color: "hsl(var(--medium))" },
    { name: "Low", value: stats.low, color: "hsl(var(--low))" }
  ];
};

export const getStatusChartData = (data: Vulnerability[]) => {
  const stats = getVulnerabilityStats(data);
  return [
    { name: "Open", value: stats.open, color: "hsl(var(--critical))" },
    { name: "In Progress", value: stats.inProgress, color: "hsl(var(--medium))" },
    { name: "Fixed", value: stats.fixed, color: "hsl(var(--success))" }
  ];
};