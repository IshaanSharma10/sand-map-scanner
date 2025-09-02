import DashboardHeader from "@/components/DashboardHeader";
import StatsCard from "@/components/StatsCard";
import UploadSection from "@/components/UploadSection";
import MapSection from "@/components/MapSection";
import DataVisualization from "@/components/DataVisualization";
import ComparisonSection from "@/components/ComparisonSection";
import { Microscope, Waves, MapPin, Calendar } from "lucide-react";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <DashboardHeader />
      
      <main className="container mx-auto px-6 py-8 space-y-8">
        {/* Quick Stats Section */}
        <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <StatsCard
            title="Average Grain Size"
            value="0.34mm"
            subtitle="Medium Sand Range"
            icon={Microscope}
            trend={{ value: "5.2%", positive: true }}
          />
          <StatsCard
            title="Latest Classification"
            value="Medium"
            subtitle="Beach Sample #247"
            icon={Waves}
            trend={{ value: "2.1%", positive: false }}
          />
          <StatsCard
            title="Total Measurements"
            value="1,247"
            subtitle="This month"
            icon={MapPin}
            trend={{ value: "12.3%", positive: true }}
          />
          <StatsCard
            title="Sample Locations"
            value="89"
            subtitle="Active sites"
            icon={Calendar}
            trend={{ value: "8.7%", positive: true }}
          />
        </section>

        {/* Main Dashboard Grid */}
        <section className="grid grid-cols-1 lg:grid-cols-5 gap-6">
          <UploadSection />
          <MapSection />
        </section>

        {/* Data Visualization */}
        <section>
          <DataVisualization />
        </section>

        {/* Validation & Comparison */}
        <section>
          <ComparisonSection />
        </section>
      </main>
    </div>
  );
};

export default Index;