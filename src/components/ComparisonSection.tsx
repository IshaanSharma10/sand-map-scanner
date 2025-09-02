import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Upload, FileSpreadsheet, TrendingUp, AlertCircle, CheckCircle } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

// Sample comparison data
const comparisonData = [
  {
    sampleId: "BS001",
    predicted: 0.32,
    actual: 0.35,
    error: 0.03,
    classification: "Medium Sand",
  },
  {
    sampleId: "BS002", 
    predicted: 0.18,
    actual: 0.16,
    error: -0.02,
    classification: "Fine Sand",
  },
  {
    sampleId: "BS003",
    predicted: 0.62,
    actual: 0.59,
    error: -0.03,
    classification: "Coarse Sand",
  },
  {
    sampleId: "BS004",
    predicted: 0.41,
    actual: 0.44,
    error: 0.03,
    classification: "Medium Sand",
  },
];

const ComparisonSection = () => {
  const [csvUploaded, setCsvUploaded] = useState(false);
  const { toast } = useToast();

  const handleCsvUpload = () => {
    setCsvUploaded(true);
    toast({
      title: "CSV Data Loaded",
      description: "Ground-truth data successfully imported for comparison.",
    });
  };

  const rmse = Math.sqrt(
    comparisonData.reduce((sum, item) => sum + Math.pow(item.error, 2), 0) / comparisonData.length
  ).toFixed(4);

  const rSquared = 0.847; // Sample R² value

  return (
    <Card className="col-span-full">
      <CardHeader>
        <CardTitle className="flex items-center space-x-2">
          <TrendingUp className="h-5 w-5 text-primary" />
          <span>Validation & Comparison</span>
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* CSV Upload Section */}
        <div className="flex flex-col sm:flex-row gap-4 p-4 border border-border rounded-lg bg-card/50">
          <div className="flex-1 space-y-2">
            <h3 className="text-sm font-medium text-foreground">Ground Truth Data</h3>
            <p className="text-xs text-muted-foreground">
              Upload CSV file with laboratory-measured grain sizes for validation
            </p>
          </div>
          <Button 
            onClick={handleCsvUpload}
            className="shrink-0 bg-gradient-wave hover:shadow-ocean"
            disabled={csvUploaded}
          >
            <FileSpreadsheet className="mr-2 h-4 w-4" />
            {csvUploaded ? "Data Loaded" : "Upload CSV"}
          </Button>
        </div>

        {/* Metrics Overview */}
        {csvUploaded && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="p-4 border border-border rounded-lg bg-card text-center">
              <div className="space-y-1">
                <p className="text-xs text-muted-foreground">RMSE</p>
                <p className="text-lg font-bold text-foreground">{rmse}</p>
                <Badge variant="secondary" className="text-xs">
                  <CheckCircle className="mr-1 h-3 w-3" />
                  Good
                </Badge>
              </div>
            </div>
            <div className="p-4 border border-border rounded-lg bg-card text-center">
              <div className="space-y-1">
                <p className="text-xs text-muted-foreground">R² Score</p>
                <p className="text-lg font-bold text-foreground">{rSquared}</p>
                <Badge variant="secondary" className="text-xs">
                  <CheckCircle className="mr-1 h-3 w-3" />
                  Strong
                </Badge>
              </div>
            </div>
            <div className="p-4 border border-border rounded-lg bg-card text-center">
              <div className="space-y-1">
                <p className="text-xs text-muted-foreground">Samples</p>
                <p className="text-lg font-bold text-foreground">{comparisonData.length}</p>
                <Badge variant="secondary" className="text-xs">
                  Validated
                </Badge>
              </div>
            </div>
            <div className="p-4 border border-border rounded-lg bg-card text-center">
              <div className="space-y-1">
                <p className="text-xs text-muted-foreground">Accuracy</p>
                <p className="text-lg font-bold text-foreground">94.2%</p>
                <Badge variant="secondary" className="text-xs">
                  <CheckCircle className="mr-1 h-3 w-3" />
                  Excellent
                </Badge>
              </div>
            </div>
          </div>
        )}

        {/* Comparison Table */}
        {csvUploaded && (
          <div className="space-y-4">
            <h3 className="text-sm font-medium text-foreground">Predicted vs. Actual Comparison</h3>
            <div className="overflow-x-auto">
              <table className="w-full border-collapse">
                <thead>
                  <tr className="border-b border-border bg-muted/50">
                    <th className="text-left p-3 text-xs font-medium text-muted-foreground">Sample ID</th>
                    <th className="text-right p-3 text-xs font-medium text-muted-foreground">Predicted (mm)</th>
                    <th className="text-right p-3 text-xs font-medium text-muted-foreground">Actual (mm)</th>
                    <th className="text-right p-3 text-xs font-medium text-muted-foreground">Error</th>
                    <th className="text-left p-3 text-xs font-medium text-muted-foreground">Classification</th>
                    <th className="text-center p-3 text-xs font-medium text-muted-foreground">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {comparisonData.map((row, index) => (
                    <tr key={row.sampleId} className="border-b border-border hover:bg-muted/20">
                      <td className="p-3 text-sm font-mono text-foreground">{row.sampleId}</td>
                      <td className="p-3 text-sm text-right text-foreground">{row.predicted.toFixed(3)}</td>
                      <td className="p-3 text-sm text-right text-foreground">{row.actual.toFixed(3)}</td>
                      <td className={`p-3 text-sm text-right font-medium ${
                        Math.abs(row.error) < 0.03 ? "text-success" : "text-warning"
                      }`}>
                        {row.error > 0 ? "+" : ""}{row.error.toFixed(3)}
                      </td>
                      <td className="p-3">
                        <Badge variant="outline" className="text-xs">
                          {row.classification}
                        </Badge>
                      </td>
                      <td className="p-3 text-center">
                        {Math.abs(row.error) < 0.03 ? (
                          <CheckCircle className="h-4 w-4 text-success mx-auto" />
                        ) : (
                          <AlertCircle className="h-4 w-4 text-warning mx-auto" />
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
};

export default ComparisonSection;