import { useState } from "react";
import { MapPin, Package, Clock, Route, Edit2, AlertTriangle, Shield, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useBooking } from "@/context/BookingContext";
import { PricingBreakdown } from "@/types/booking";

interface PricingSummaryProps {
  onContinue: () => void;
  onEdit: (step: number) => void;
  onBack: () => void;
}

const PricingSummary = ({ onContinue, onEdit, onBack }: PricingSummaryProps) => {
  const { bookingData, serviceType } = useBooking();
  const [isEditing, setIsEditing] = useState(false);

  // Calculate pricing based on booking data
  const calculatePricing = (): PricingBreakdown => {
    let baseFare = 49;
    let distanceCharge = 35; // Simulated for 7km
    let weightCharge = 0;
    let expressCharge = 0;

    if (serviceType === "package") {
      const weight = bookingData.packageDetails?.weight || 0;
      if (weight > 1) weightCharge = (weight - 1) * 10;
      if (bookingData.deliveryType === "express") expressCharge = 50;
    } else {
      // Vehicle pricing
      const vehicleType = bookingData.vehicleDetails?.type;
      switch (vehicleType) {
        case "bike":
          baseFare = 49;
          break;
        case "auto":
          baseFare = 149;
          break;
        case "mini-truck":
          baseFare = 499;
          break;
        case "truck":
          baseFare = 1499;
          break;
      }
      distanceCharge = baseFare * 0.5;
      if (bookingData.deliveryType === "express") {
        expressCharge = Math.round(baseFare * 0.3);
      }
      if (bookingData.vehicleDetails?.helpers) {
        weightCharge = bookingData.vehicleDetails.helpers * 200;
      }
    }

    const subtotal = baseFare + distanceCharge + weightCharge + expressCharge;
    const gst = Math.round(subtotal * 0.18);
    const total = subtotal + gst;

    return {
      baseFare,
      distanceCharge,
      weightCharge,
      expressCharge,
      gst,
      total,
      estimatedTime: bookingData.deliveryType === "express" ? "60-90 mins" : "4-6 hours",
      distance: "7.2 km",
    };
  };

  const pricing = calculatePricing();

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex items-center gap-3 mb-6">
        <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center">
          <Route className="w-5 h-5 text-accent" />
        </div>
        <div>
          <h3 className="font-semibold font-heading text-lg">Order Summary</h3>
          <p className="text-sm text-muted-foreground">
            Review your booking details before checkout
          </p>
        </div>
      </div>

      {/* Address Summary */}
      <div className="space-y-4">
        {/* Pickup */}
        <div className="p-4 bg-muted/50 rounded-xl border border-border">
          <div className="flex items-start justify-between">
            <div className="flex items-start gap-3">
              <div className="w-8 h-8 rounded-lg bg-success/10 flex items-center justify-center flex-shrink-0">
                <MapPin className="w-4 h-4 text-success" />
              </div>
              <div>
                <p className="text-xs font-medium text-success uppercase tracking-wide">Pickup</p>
                <p className="font-medium text-sm mt-1">
                  {bookingData.pickupAddress?.fullAddress}
                </p>
                <p className="text-xs text-muted-foreground mt-1">
                  {bookingData.pickupAddress?.contactName} • {bookingData.pickupAddress?.contactPhone}
                </p>
              </div>
            </div>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => onEdit(1)}
              className="text-muted-foreground hover:text-accent"
            >
              <Edit2 className="w-4 h-4" />
            </Button>
          </div>
        </div>

        {/* Drop */}
        <div className="p-4 bg-muted/50 rounded-xl border border-border">
          <div className="flex items-start justify-between">
            <div className="flex items-start gap-3">
              <div className="w-8 h-8 rounded-lg bg-destructive/10 flex items-center justify-center flex-shrink-0">
                <MapPin className="w-4 h-4 text-destructive" />
              </div>
              <div>
                <p className="text-xs font-medium text-destructive uppercase tracking-wide">Drop-off</p>
                <p className="font-medium text-sm mt-1">
                  {bookingData.dropAddress?.fullAddress}
                </p>
                <p className="text-xs text-muted-foreground mt-1">
                  {bookingData.dropAddress?.contactName} • {bookingData.dropAddress?.contactPhone}
                </p>
              </div>
            </div>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => onEdit(1)}
              className="text-muted-foreground hover:text-accent"
            >
              <Edit2 className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </div>

      {/* Package/Vehicle Details */}
      <div className="p-4 bg-muted/50 rounded-xl border border-border">
        <div className="flex items-start justify-between">
          <div className="flex items-start gap-3">
            <div className="w-8 h-8 rounded-lg bg-accent/10 flex items-center justify-center flex-shrink-0">
              <Package className="w-4 h-4 text-accent" />
            </div>
            <div>
              <p className="text-xs font-medium text-accent uppercase tracking-wide">
                {serviceType === "package" ? "Package" : "Vehicle"}
              </p>
              {serviceType === "package" ? (
                <>
                  <p className="font-medium text-sm mt-1 capitalize">
                    {bookingData.packageDetails?.type} • {bookingData.packageDetails?.weight} kg
                  </p>
                  {bookingData.packageDetails?.description && (
                    <p className="text-xs text-muted-foreground mt-1">
                      {bookingData.packageDetails.description}
                    </p>
                  )}
                </>
              ) : (
                <>
                  <p className="font-medium text-sm mt-1 capitalize">
                    {bookingData.vehicleDetails?.type?.replace("-", " ")} • {bookingData.vehicleDetails?.loadType} load
                  </p>
                  {bookingData.vehicleDetails?.helpers && bookingData.vehicleDetails.helpers > 0 && (
                    <p className="text-xs text-muted-foreground mt-1">
                      {bookingData.vehicleDetails.helpers} helper(s) included
                    </p>
                  )}
                </>
              )}
            </div>
          </div>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => onEdit(2)}
            className="text-muted-foreground hover:text-accent"
          >
            <Edit2 className="w-4 h-4" />
          </Button>
        </div>
      </div>

      {/* Delivery Speed */}
      <div className={`p-4 rounded-xl border-2 ${
        bookingData.deliveryType === "express" 
          ? "bg-accent/5 border-accent/30" 
          : "bg-muted/50 border-border"
      }`}>
        <div className="flex items-center gap-3">
          {bookingData.deliveryType === "express" ? (
            <Zap className="w-5 h-5 text-accent" />
          ) : (
            <Clock className="w-5 h-5 text-muted-foreground" />
          )}
          <div className="flex-1">
            <p className="font-semibold capitalize">
              {bookingData.deliveryType} Delivery
            </p>
            <p className="text-sm text-muted-foreground">
              Estimated: {pricing.estimatedTime} • Distance: {pricing.distance}
            </p>
          </div>
          {bookingData.deliveryType === "express" && (
            <span className="px-2 py-1 text-xs font-bold bg-accent text-accent-foreground rounded">
              FAST
            </span>
          )}
        </div>
      </div>

      {/* Price Breakdown */}
      <div className="p-5 bg-card rounded-xl border border-border shadow-md">
        <h4 className="font-semibold mb-4">Price Breakdown</h4>
        <div className="space-y-3">
          <div className="flex justify-between text-sm">
            <span className="text-muted-foreground">Base Fare</span>
            <span>₹{pricing.baseFare}</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-muted-foreground">Distance Charge ({pricing.distance})</span>
            <span>₹{pricing.distanceCharge}</span>
          </div>
          {pricing.weightCharge > 0 && (
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">
                {serviceType === "package" ? "Weight Charge" : "Helper Charges"}
              </span>
              <span>₹{pricing.weightCharge}</span>
            </div>
          )}
          {pricing.expressCharge && pricing.expressCharge > 0 && (
            <div className="flex justify-between text-sm text-accent">
              <span className="flex items-center gap-1">
                <Zap className="w-3 h-3" />
                Express Charge
              </span>
              <span>+₹{pricing.expressCharge}</span>
            </div>
          )}
          <div className="border-t border-border pt-3">
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">GST (18%)</span>
              <span>₹{pricing.gst}</span>
            </div>
          </div>
          <div className="border-t border-border pt-3">
            <div className="flex justify-between font-bold text-lg">
              <span>Total</span>
              <span className="text-accent">₹{pricing.total}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Trust Indicator */}
      <div className="flex items-center gap-2 p-3 bg-success/5 border border-success/20 rounded-lg">
        <Shield className="w-5 h-5 text-success" />
        <p className="text-sm text-success">
          Your shipment is insured up to ₹5,000
        </p>
      </div>

      {/* Price Change Warning (simulated) */}
      {isEditing && (
        <div className="flex items-start gap-2 p-3 bg-warning/10 border border-warning/20 rounded-lg">
          <AlertTriangle className="w-5 h-5 text-warning flex-shrink-0" />
          <p className="text-sm text-warning">
            Price may change if you modify pickup/drop locations or package details.
          </p>
        </div>
      )}

      {/* Action Buttons */}
      <div className="flex gap-3 pt-4">
        <Button type="button" variant="outline" onClick={onBack} className="flex-1">
          Back
        </Button>
        <Button type="button" variant="cta" onClick={onContinue} className="flex-1">
          Proceed to Checkout
        </Button>
      </div>
    </div>
  );
};

export default PricingSummary;
