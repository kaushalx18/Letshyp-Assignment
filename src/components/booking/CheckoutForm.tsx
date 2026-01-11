import { useState } from "react";
import { CreditCard, Wallet, AlertCircle, Lock, Shield, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { useBooking } from "@/context/BookingContext";

interface CheckoutFormProps {
  onSubmit: () => void;
  onBack: () => void;
}

const CheckoutForm = ({ onSubmit, onBack }: CheckoutFormProps) => {
  const { bookingData, updateBookingData } = useBooking();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState(bookingData.pickupAddress?.contactPhone || "");
  const [paymentMethod, setPaymentMethod] = useState<"online" | "cod">("online");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isProcessing, setIsProcessing] = useState(false);

  const validateForm = (): boolean => {
    const newErrors: Record<string, string> = {};

    if (!name.trim()) {
      newErrors.name = "Name is required";
    }

    if (!email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      newErrors.email = "Invalid email format";
    }

    if (!phone.trim()) {
      newErrors.phone = "Phone number is required";
    } else if (!/^\d{10}$/.test(phone)) {
      newErrors.phone = "Invalid phone number (10 digits required)";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;

    setIsProcessing(true);
    updateBookingData({ paymentMethod });

    // Simulate payment processing
    await new Promise((resolve) => setTimeout(resolve, 1500));

    setIsProcessing(false);
    onSubmit();
  };

  // Calculate total (simplified)
  const total = 152; // This would come from pricing calculation

  return (
    <form onSubmit={handleSubmit} className="space-y-6 animate-fade-in">
      <div className="flex items-center gap-3 mb-6">
        <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center">
          <CreditCard className="w-5 h-5 text-accent" />
        </div>
        <div>
          <h3 className="font-semibold font-heading text-lg">Checkout</h3>
          <p className="text-sm text-muted-foreground">
            Complete your booking
          </p>
        </div>
      </div>

      {/* User Details */}
      <div className="space-y-4">
        <h4 className="font-medium text-sm">Your Details</h4>

        <div className="input-group">
          <Label htmlFor="name" className="input-label">
            Full Name *
          </Label>
          <Input
            id="name"
            value={name}
            onChange={(e) => {
              setName(e.target.value);
              if (errors.name) setErrors((prev) => ({ ...prev, name: "" }));
            }}
            placeholder="Enter your full name"
            className={errors.name ? "border-destructive" : ""}
          />
          {errors.name && (
            <p className="text-xs text-destructive flex items-center gap-1 mt-1">
              <AlertCircle className="w-3 h-3" />
              {errors.name}
            </p>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="input-group">
            <Label htmlFor="email" className="input-label">
              Email *
            </Label>
            <Input
              id="email"
              type="email"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                if (errors.email) setErrors((prev) => ({ ...prev, email: "" }));
              }}
              placeholder="you@example.com"
              className={errors.email ? "border-destructive" : ""}
            />
            {errors.email && (
              <p className="text-xs text-destructive flex items-center gap-1 mt-1">
                <AlertCircle className="w-3 h-3" />
                {errors.email}
              </p>
            )}
          </div>

          <div className="input-group">
            <Label htmlFor="phone" className="input-label">
              Phone Number *
            </Label>
            <div className="flex">
              <span className="inline-flex items-center px-3 rounded-l-lg border border-r-0 border-input bg-muted text-sm text-muted-foreground">
                +91
              </span>
              <Input
                id="phone"
                value={phone}
                onChange={(e) => {
                  setPhone(e.target.value.replace(/\D/g, "").slice(0, 10));
                  if (errors.phone) setErrors((prev) => ({ ...prev, phone: "" }));
                }}
                placeholder="10-digit number"
                className={`rounded-l-none ${errors.phone ? "border-destructive" : ""}`}
              />
            </div>
            {errors.phone && (
              <p className="text-xs text-destructive flex items-center gap-1 mt-1">
                <AlertCircle className="w-3 h-3" />
                {errors.phone}
              </p>
            )}
          </div>
        </div>
      </div>

      {/* Payment Method */}
      <div className="space-y-4">
        <h4 className="font-medium text-sm">Payment Method</h4>
        <RadioGroup
          value={paymentMethod}
          onValueChange={(val) => setPaymentMethod(val as "online" | "cod")}
          className="grid grid-cols-1 md:grid-cols-2 gap-3"
        >
          <Label
            htmlFor="online"
            className={`flex items-center gap-4 p-4 rounded-xl border-2 cursor-pointer transition-all ${
              paymentMethod === "online"
                ? "border-accent bg-accent/5"
                : "border-border hover:border-accent/50"
            }`}
          >
            <RadioGroupItem value="online" id="online" className="sr-only" />
            <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
              paymentMethod === "online" ? "bg-accent text-accent-foreground" : "bg-muted"
            }`}>
              <CreditCard className="w-5 h-5" />
            </div>
            <div className="flex-1">
              <span className="font-medium block">Pay Online</span>
              <span className="text-xs text-muted-foreground">Card, UPI, Wallet</span>
            </div>
            {paymentMethod === "online" && (
              <CheckCircle2 className="w-5 h-5 text-accent" />
            )}
          </Label>

          <Label
            htmlFor="cod"
            className={`flex items-center gap-4 p-4 rounded-xl border-2 cursor-pointer transition-all ${
              paymentMethod === "cod"
                ? "border-accent bg-accent/5"
                : "border-border hover:border-accent/50"
            }`}
          >
            <RadioGroupItem value="cod" id="cod" className="sr-only" />
            <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
              paymentMethod === "cod" ? "bg-accent text-accent-foreground" : "bg-muted"
            }`}>
              <Wallet className="w-5 h-5" />
            </div>
            <div className="flex-1">
              <span className="font-medium block">Cash on Delivery</span>
              <span className="text-xs text-muted-foreground">Pay when delivered</span>
            </div>
            {paymentMethod === "cod" && (
              <CheckCircle2 className="w-5 h-5 text-accent" />
            )}
          </Label>
        </RadioGroup>
      </div>

      {/* Trust Indicators */}
      <div className="p-4 bg-muted/50 rounded-xl border border-border space-y-3">
        <div className="flex items-center gap-2 text-sm">
          <Lock className="w-4 h-4 text-success" />
          <span>256-bit SSL Encrypted Payment</span>
        </div>
        <div className="flex items-center gap-2 text-sm">
          <Shield className="w-4 h-4 text-success" />
          <span>100% Secure Transactions</span>
        </div>
      </div>

      {/* What Happens Next */}
      <div className="p-4 bg-accent/5 border border-accent/20 rounded-xl">
        <h5 className="font-medium text-sm mb-2">What happens next?</h5>
        <ul className="text-xs text-muted-foreground space-y-1">
          <li>• You'll receive a booking confirmation via SMS & Email</li>
          <li>• Our delivery partner will be assigned within 15 minutes</li>
          <li>• Track your delivery in real-time</li>
        </ul>
      </div>

      {/* Action Buttons */}
      <div className="flex gap-3 pt-4">
        <Button type="button" variant="outline" onClick={onBack} className="flex-1" disabled={isProcessing}>
          Back
        </Button>
        <Button type="submit" variant="hero" size="xl" className="flex-[2]" disabled={isProcessing}>
          {isProcessing ? (
            <>
              <span className="animate-spin mr-2">⏳</span>
              Processing...
            </>
          ) : paymentMethod === "online" ? (
            `Pay ₹${total} & Confirm`
          ) : (
            "Confirm Booking"
          )}
        </Button>
      </div>
    </form>
  );
};

export default CheckoutForm;
