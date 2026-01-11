import { CheckCircle, Copy, MapPin, Package, Clock, Phone, MessageCircle, Home } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useBooking } from "@/context/BookingContext";
import { Link } from "react-router-dom";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";

const BookingConfirmation = () => {
  const { bookingData, resetBooking, serviceType } = useBooking();
  const { toast } = useToast();
  const [copied, setCopied] = useState(false);

  // Generate a mock booking ID
  const bookingId = `SHP${Date.now().toString().slice(-8)}`;

  const handleCopy = () => {
    navigator.clipboard.writeText(bookingId);
    setCopied(true);
    toast({
      title: "Copied!",
      description: "Booking ID copied to clipboard",
    });
    setTimeout(() => setCopied(false), 2000);
  };

  const handleNewBooking = () => {
    resetBooking();
  };

  return (
    <div className="max-w-lg mx-auto text-center space-y-6 animate-scale-in">
      {/* Success Icon */}
      <div className="relative">
        <div className="w-24 h-24 mx-auto rounded-full bg-success/10 flex items-center justify-center animate-pulse-soft">
          <CheckCircle className="w-14 h-14 text-success" />
        </div>
        <div className="absolute inset-0 w-24 h-24 mx-auto rounded-full border-4 border-success/30 animate-ping" style={{ animationDuration: "2s" }} />
      </div>

      {/* Success Message */}
      <div>
        <h2 className="text-2xl font-bold font-heading text-foreground mb-2">
          Booking Confirmed! 🎉
        </h2>
        <p className="text-muted-foreground">
          Your {serviceType === "package" ? "package delivery" : "vehicle"} has been booked successfully.
        </p>
      </div>

      {/* Booking ID */}
      <div className="p-4 bg-muted/50 rounded-xl border border-border">
        <p className="text-xs text-muted-foreground uppercase tracking-wide mb-1">
          Booking Reference
        </p>
        <div className="flex items-center justify-center gap-2">
          <span className="text-xl font-bold font-mono text-foreground">
            {bookingId}
          </span>
          <Button
            variant="ghost"
            size="sm"
            onClick={handleCopy}
            className="text-muted-foreground hover:text-accent"
          >
            <Copy className="w-4 h-4" />
          </Button>
        </div>
      </div>

      {/* Order Summary Card */}
      <div className="p-5 bg-card rounded-xl border border-border shadow-md text-left space-y-4">
        {/* Pickup */}
        <div className="flex items-start gap-3">
          <div className="w-8 h-8 rounded-lg bg-success/10 flex items-center justify-center flex-shrink-0">
            <MapPin className="w-4 h-4 text-success" />
          </div>
          <div>
            <p className="text-xs font-medium text-success">PICKUP</p>
            <p className="text-sm font-medium">{bookingData.pickupAddress?.fullAddress}</p>
          </div>
        </div>

        {/* Drop */}
        <div className="flex items-start gap-3">
          <div className="w-8 h-8 rounded-lg bg-destructive/10 flex items-center justify-center flex-shrink-0">
            <MapPin className="w-4 h-4 text-destructive" />
          </div>
          <div>
            <p className="text-xs font-medium text-destructive">DROP-OFF</p>
            <p className="text-sm font-medium">{bookingData.dropAddress?.fullAddress}</p>
          </div>
        </div>

        <div className="border-t border-border pt-4 grid grid-cols-2 gap-4">
          {/* Package/Vehicle */}
          <div className="flex items-center gap-2">
            <Package className="w-4 h-4 text-muted-foreground" />
            <div>
              <p className="text-xs text-muted-foreground">
                {serviceType === "package" ? "Package" : "Vehicle"}
              </p>
              <p className="text-sm font-medium capitalize">
                {serviceType === "package"
                  ? `${bookingData.packageDetails?.type} • ${bookingData.packageDetails?.weight}kg`
                  : bookingData.vehicleDetails?.type?.replace("-", " ")}
              </p>
            </div>
          </div>

          {/* Estimated Time */}
          <div className="flex items-center gap-2">
            <Clock className="w-4 h-4 text-muted-foreground" />
            <div>
              <p className="text-xs text-muted-foreground">Est. Delivery</p>
              <p className="text-sm font-medium">
                {bookingData.deliveryType === "express" ? "60-90 mins" : "4-6 hours"}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Next Steps */}
      <div className="p-4 bg-accent/5 border border-accent/20 rounded-xl text-left">
        <h4 className="font-semibold text-sm mb-3">What's Next?</h4>
        <ul className="space-y-2 text-sm text-muted-foreground">
          <li className="flex items-start gap-2">
            <span className="w-5 h-5 rounded-full bg-accent/20 text-accent text-xs flex items-center justify-center flex-shrink-0 mt-0.5">1</span>
            A delivery partner will be assigned within 15 minutes
          </li>
          <li className="flex items-start gap-2">
            <span className="w-5 h-5 rounded-full bg-accent/20 text-accent text-xs flex items-center justify-center flex-shrink-0 mt-0.5">2</span>
            You'll receive SMS updates for pickup & delivery
          </li>
          <li className="flex items-start gap-2">
            <span className="w-5 h-5 rounded-full bg-accent/20 text-accent text-xs flex items-center justify-center flex-shrink-0 mt-0.5">3</span>
            Track your order in real-time using the booking ID
          </li>
        </ul>
      </div>

      {/* Action Buttons */}
      <div className="space-y-3">
        <Button variant="cta" size="lg" className="w-full" asChild>
          <Link to="/track">
            <MapPin className="w-4 h-4 mr-2" />
            Track Your Order
          </Link>
        </Button>

        <div className="grid grid-cols-2 gap-3">
          <Button variant="outline" asChild>
            <a href="tel:+919876543210">
              <Phone className="w-4 h-4 mr-2" />
              Call Support
            </a>
          </Button>
          <Button variant="outline" asChild>
            <a href="https://wa.me/919876543210" target="_blank" rel="noopener noreferrer">
              <MessageCircle className="w-4 h-4 mr-2" />
              WhatsApp
            </a>
          </Button>
        </div>

        <Button variant="ghost" className="w-full" onClick={handleNewBooking} asChild>
          <Link to="/">
            <Home className="w-4 h-4 mr-2" />
            Back to Home
          </Link>
        </Button>
      </div>
    </div>
  );
};

export default BookingConfirmation;
