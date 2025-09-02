import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, PieChart, Pie, Cell, LineChart, Line, ResponsiveContainer } from "recharts";
import { BarChart3, PieChart as PieChartIcon, TrendingUp } from "lucide-react";

// Sample data for demonstration
const grainSizeData = [
  { size: "Very Fine", count: 45, range: "0.063-0.125mm" },
  { size: "Fine", count: 78, range: "0.125-0.25mm" },
  { size: "Medium", count: 124, range: "0.25-0.5mm" },
  { size: "Coarse", count: 89, range: "0.5-1.0mm" },
  { size: "Very Coarse", count: 34, range: "1.0-2.0mm" },
];

const classificationData = [
  { name: "Fine Sand", value: 35, color: "hsl(var(--teal))" },
  { name: "Medium Sand", value: 42, color: "hsl(var(--primary))" },
  { name: "Coarse Sand", value: 23, color: "hsl(var(--sandy))" },
];

const timeSeriesData = [
  { date: "Jan", avgSize: 0.32, samples: 45 },
  { date: "Feb", avgSize: 0.28, samples: 52 },
  { date: "Mar", avgSize: 0.35, samples: 48 },
  { date: "Apr", avgSize: 0.41, samples: 61 },
  { date: "May", avgSize: 0.38, samples: 58 },
  { date: "Jun", avgSize: 0.33, samples: 67 },
];

const DataVisualization = () => {
  return (
    <Card className="col-span-full">
      <CardHeader>
        <CardTitle className="flex items-center space-x-2">
          <BarChart3 className="h-5 w-5 text-primary" />
          <span>Data Analysis & Visualization</span>
        </CardTitle>
      </CardHeader>
      <CardContent>
        <Tabs defaultValue="histogram" className="space-y-6">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="histogram" className="flex items-center space-x-2">
              <BarChart3 className="h-4 w-4" />
              <span>Histogram</span>
            </TabsTrigger>
            <TabsTrigger value="classification" className="flex items-center space-x-2">
              <PieChartIcon className="h-4 w-4" />
              <span>Classification</span>
            </TabsTrigger>
            <TabsTrigger value="timeseries" className="flex items-center space-x-2">
              <TrendingUp className="h-4 w-4" />
              <span>Time Series</span>
            </TabsTrigger>
          </TabsList>

          <TabsContent value="histogram" className="space-y-4">
            <div className="space-y-2">
              <h3 className="text-lg font-semibold text-foreground">Grain Size Distribution</h3>
              <p className="text-sm text-muted-foreground">
                Frequency distribution of sand grain sizes across all samples
              </p>
            </div>
            <div className="h-80 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={grainSizeData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                  <CartesianGrid strokeDasharray="3 3" className="opacity-30" />
                  <XAxis 
                    dataKey="size" 
                    className="text-muted-foreground"
                    tick={{ fill: "hsl(var(--muted-foreground))" }}
                  />
                  <YAxis 
                    className="text-muted-foreground"
                    tick={{ fill: "hsl(var(--muted-foreground))" }}
                  />
                  <Tooltip 
                    contentStyle={{
                      backgroundColor: "hsl(var(--card))",
                      border: "1px solid hsl(var(--border))",
                      borderRadius: "var(--radius)",
                      color: "hsl(var(--card-foreground))"
                    }}
                  />
                  <Bar 
                    dataKey="count" 
                    fill="url(#oceanGradient)"
                    radius={[4, 4, 0, 0]}
                  />
                  <defs>
                    <linearGradient id="oceanGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="hsl(var(--primary))" />
                      <stop offset="100%" stopColor="hsl(var(--teal))" />
                    </linearGradient>
                  </defs>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </TabsContent>

          <TabsContent value="classification" className="space-y-4">
            <div className="space-y-2">
              <h3 className="text-lg font-semibold text-foreground">Sand Classification</h3>
              <p className="text-sm text-muted-foreground">
                Percentage breakdown of sand types based on grain size analysis
              </p>
            </div>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="h-80">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={classificationData}
                      cx="50%"
                      cy="50%"
                      outerRadius={80}
                      dataKey="value"
                      stroke="hsl(var(--background))"
                      strokeWidth={2}
                    >
                      {classificationData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip 
                      contentStyle={{
                        backgroundColor: "hsl(var(--card))",
                        border: "1px solid hsl(var(--border))",
                        borderRadius: "var(--radius)",
                        color: "hsl(var(--card-foreground))"
                      }}
                    />
                  </PieChart>
                </ResponsiveContainer>
              </div>
              <div className="space-y-4">
                {classificationData.map((item, index) => (
                  <div key={index} className="flex items-center justify-between p-3 rounded-lg border border-border bg-card/50">
                    <div className="flex items-center space-x-3">
                      <div 
                        className="w-4 h-4 rounded-full"
                        style={{ backgroundColor: item.color }}
                      />
                      <span className="text-sm font-medium text-foreground">{item.name}</span>
                    </div>
                    <span className="text-sm font-bold text-foreground">{item.value}%</span>
                  </div>
                ))}
              </div>
            </div>
          </TabsContent>

          <TabsContent value="timeseries" className="space-y-4">
            <div className="space-y-2">
              <h3 className="text-lg font-semibold text-foreground">Temporal Analysis</h3>
              <p className="text-sm text-muted-foreground">
                Average grain size trends over time with sample counts
              </p>
            </div>
            <div className="h-80 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={timeSeriesData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                  <CartesianGrid strokeDasharray="3 3" className="opacity-30" />
                  <XAxis 
                    dataKey="date" 
                    className="text-muted-foreground"
                    tick={{ fill: "hsl(var(--muted-foreground))" }}
                  />
                  <YAxis 
                    className="text-muted-foreground"
                    tick={{ fill: "hsl(var(--muted-foreground))" }}
                  />
                  <Tooltip 
                    contentStyle={{
                      backgroundColor: "hsl(var(--card))",
                      border: "1px solid hsl(var(--border))",
                      borderRadius: "var(--radius)",
                      color: "hsl(var(--card-foreground))"
                    }}
                  />
                  <Line 
                    type="monotone" 
                    dataKey="avgSize" 
                    stroke="hsl(var(--primary))" 
                    strokeWidth={3}
                    dot={{ fill: "hsl(var(--primary))", strokeWidth: 2, r: 6 }}
                    activeDot={{ r: 8, stroke: "hsl(var(--primary))", strokeWidth: 2 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  );
};

export default DataVisualization;