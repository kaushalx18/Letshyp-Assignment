import { useState } from "react";
import { Search, Package, MapPin, Clock, CheckCircle, Truck, AlertCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import Layout from "@/components/layout/Layout";

const TrackOrder = () => {
  const [trackingId, setTrackingId] = useState("");
  const [isSearching, setIsSearching] = useState(false);
  const [result, setResult] = useState<"found" | "not-found" | null>(null);

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!trackingId.trim()) return;

    setIsSearching(true);
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1000));
    
    // Demo: show found for any ID starting with "SHP"
    setResult(trackingId.toUpperCase().startsWith("SHP") ? "found" : "not-found");
    setIsSearching(false);
  };

  const trackingSteps = [
    { status: "completed", title: "Order Placed", time: "10:30 AM", description: "Your order has been confirmed" },
    { status: "completed", title: "Pickup Assigned", time: "10:45 AM", description: "Delivery partner assigned" },
    { status: "current", title: "In Transit", time: "11:15 AM", description: "Package is on the way" },
    { status: "pending", title: "Out for Delivery", time: "--", description: "Will be delivered soon" },
    { status: "pending", title: "Delivered", time: "--", description: "Package delivered" },
  ];

  return (
    <Layout>
      <div className="min-h-screen bg-background">
        {/* Header */}
        <div className="bg-primary text-primary-foreground py-12 md:py-16">
          <div className="container mx-auto px-4 text-center">
            <h1 className="text-3xl md:text-4xl font-bold font-heading mb-4">
              Track Your Order
            </h1>
            <p className="text-primary-foreground/70 max-w-lg mx-auto">
              Enter your booking ID to get real-time updates on your delivery
            </p>
          </div>
        </div>

        {/* Search Form */}
        <div className="container mx-auto px-4 -mt-8">
          <div className="max-w-xl mx-auto">
            <form onSubmit={handleSearch} className="bg-card rounded-2xl shadow-elevated p-6 border border-border">
              <div className="flex gap-3">
                <div className="flex-1 relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                  <Input
                    value={trackingId}
                    onChange={(e) => setTrackingId(e.target.value.toUpperCase())}
                    placeholder="Enter Booking ID (e.g., SHP12345678)"
                    className="pl-10 h-12 text-lg"
                  />
                </div>
                <Button type="submit" variant="cta" size="lg" disabled={isSearching}>
                  {isSearching ? "Searching..." : "Track"}
                </Button>
              </div>
            </form>
          </div>
        </div>

        {/* Results */}
        <div className="container mx-auto px-4 py-12">
          <div className="max-w-2xl mx-auto">
            {result === "not-found" && (
              <div className="text-center py-12 animate-fade-in">
                <div className="w-16 h-16 mx-auto rounded-full bg-destructive/10 flex items-center justify-center mb-4">
                  <AlertCircle className="w-8 h-8 text-destructive" />
                </div>
                <h3 className="text-xl font-semibold mb-2">Order Not Found</h3>
                <p className="text-muted-foreground mb-6">
                  We couldn't find an order with ID <strong>{trackingId}</strong>.
                  <br />
                  Please check the ID and try again.
                </p>
                <Button variant="outline" onClick={() => setResult(null)}>
                  Try Another ID
                </Button>
              </div>
            )}

            {result === "found" && (
              <div className="space-y-6 animate-slide-up">
                {/* Order Info Card */}
                <div className="bg-card rounded-xl border border-border p-6 shadow-card">
                  <div className="flex items-center justify-between mb-4">
                    <div>
                      <p className="text-xs text-muted-foreground uppercase tracking-wide">Booking ID</p>
                      <p className="text-lg font-bold font-mono">{trackingId}</p>
                    </div>
                    <span className="px-3 py-1 bg-accent/10 text-accent text-sm font-medium rounded-full">
                      In Transit
                    </span>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-4 pt-4 border-t border-border">
                    <div className="flex items-center gap-3">
                      <MapPin className="w-4 h-4 text-success" />
                      <div>
                        <p className="text-xs text-muted-foreground">From</p>
                        <p className="text-sm font-medium">Sector 44, Gurugram</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <MapPin className="w-4 h-4 text-destructive" />
                      <div>
                        <p className="text-xs text-muted-foreground">To</p>
                        <p className="text-sm font-medium">Connaught Place, Delhi</p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Timeline */}
                <div className="bg-card rounded-xl border border-border p-6 shadow-card">
                  <h3 className="font-semibold mb-6 flex items-center gap-2">
                    <Clock className="w-5 h-5 text-accent" />
                    Delivery Timeline
                  </h3>
                  <div className="space-y-0">
                    {trackingSteps.map((step, index) => (
                      <div key={step.title} className="flex gap-4">
                        <div className="flex flex-col items-center">
                          <div
                            className={`w-8 h-8 rounded-full flex items-center justify-center ${
                              step.status === "completed"
                                ? "bg-success text-success-foreground"
                                : step.status === "current"
                                ? "bg-accent text-accent-foreground animate-pulse"
                                : "bg-muted text-muted-foreground"
                            }`}
                          >
                            {step.status === "completed" ? (
                              <CheckCircle className="w-4 h-4" />
                            ) : step.status === "current" ? (
                              <Truck className="w-4 h-4" />
                            ) : (
                              <Package className="w-4 h-4" />
                            )}
                          </div>
                          {index < trackingSteps.length - 1 && (
                            <div
                              className={`w-0.5 h-12 ${
                                step.status === "completed" ? "bg-success" : "bg-border"
                              }`}
                            />
                          )}
                        </div>
                        <div className="pb-8">
                          <div className="flex items-center gap-3">
                            <h4 className={`font-medium ${step.status === "pending" ? "text-muted-foreground" : ""}`}>
                              {step.title}
                            </h4>
                            <span className="text-xs text-muted-foreground">{step.time}</span>
                          </div>
                          <p className="text-sm text-muted-foreground mt-1">{step.description}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Delivery Partner */}
                <div className="bg-accent/5 border border-accent/20 rounded-xl p-4">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-full bg-accent/20 flex items-center justify-center">
                      <Truck className="w-6 h-6 text-accent" />
                    </div>
                    <div className="flex-1">
                      <p className="text-sm text-muted-foreground">Delivery Partner</p>
                      <p className="font-medium">Rajesh Kumar</p>
                    </div>
                    <Button variant="outline" size="sm" asChild>
                      <a href="tel:+919876543210">Call</a>
                    </Button>
                  </div>
                </div>
              </div>
            )}

            {!result && (
              <div className="text-center py-12 text-muted-foreground">
                <Package className="w-16 h-16 mx-auto mb-4 opacity-30" />
                <p>Enter your booking ID above to track your order</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default TrackOrder;
