import { useState, useEffect } from "react";
import { MapPin, User, Phone, FileText, AlertCircle, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Address } from "@/types/booking";

interface AddressFormProps {
  type: "pickup" | "drop";
  initialData?: Address | null;
  onSubmit: (address: Address) => void;
  onBack?: () => void;
}

const SERVICEABLE_PINCODES = ["122001", "122002", "122003", "122004", "122018", "110001", "110002", "110003", "201301", "201302"];

const AddressForm = ({ type, initialData, onSubmit, onBack }: AddressFormProps) => {
  const [address, setAddress] = useState<Address>({
    fullAddress: initialData?.fullAddress || "",
    landmark: initialData?.landmark || "",
    pincode: initialData?.pincode || "",
    city: initialData?.city || "",
    contactName: initialData?.contactName || "",
    contactPhone: initialData?.contactPhone || "",
    instructions: initialData?.instructions || "",
  });

  const [errors, setErrors] = useState<Partial<Record<keyof Address, string>>>({});
  const [isCheckingPincode, setIsCheckingPincode] = useState(false);
  const [pincodeError, setPincodeError] = useState<string | null>(null);

  const validatePincode = async (pincode: string) => {
    if (pincode.length !== 6) return;
    
    setIsCheckingPincode(true);
    setPincodeError(null);
    
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 500));
    
    if (!SERVICEABLE_PINCODES.includes(pincode)) {
      setPincodeError("Sorry, we don't service this area yet. Try a different pincode.");
      setAddress((prev) => ({ ...prev, city: "" }));
    } else {
      // Set city based on pincode
      const cityMap: Record<string, string> = {
        "122001": "Gurugram",
        "122002": "Gurugram",
        "122003": "Gurugram",
        "122004": "Gurugram",
        "122018": "Gurugram",
        "110001": "New Delhi",
        "110002": "New Delhi",
        "110003": "New Delhi",
        "201301": "Noida",
        "201302": "Noida",
      };
      setAddress((prev) => ({ ...prev, city: cityMap[pincode] || "" }));
    }
    
    setIsCheckingPincode(false);
  };

  useEffect(() => {
    if (address.pincode.length === 6) {
      validatePincode(address.pincode);
    }
  }, [address.pincode]);

  const validateForm = (): boolean => {
    const newErrors: Partial<Record<keyof Address, string>> = {};

    if (!address.fullAddress.trim()) {
      newErrors.fullAddress = "Address is required";
    }

    if (!address.pincode.trim()) {
      newErrors.pincode = "Pincode is required";
    } else if (!/^\d{6}$/.test(address.pincode)) {
      newErrors.pincode = "Invalid pincode format";
    }

    if (!address.contactName.trim()) {
      newErrors.contactName = "Contact name is required";
    }

    if (!address.contactPhone.trim()) {
      newErrors.contactPhone = "Phone number is required";
    } else if (!/^\d{10}$/.test(address.contactPhone)) {
      newErrors.contactPhone = "Invalid phone number (10 digits required)";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0 && !pincodeError;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validateForm()) {
      onSubmit(address);
    }
  };

  const handleChange = (field: keyof Address, value: string) => {
    setAddress((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const isPickup = type === "pickup";

  return (
    <form onSubmit={handleSubmit} className="space-y-6 animate-fade-in">
      <div className="flex items-center gap-3 mb-6">
        <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${isPickup ? 'bg-success/10' : 'bg-destructive/10'}`}>
          <MapPin className={`w-5 h-5 ${isPickup ? 'text-success' : 'text-destructive'}`} />
        </div>
        <div>
          <h3 className="font-semibold font-heading text-lg">
            {isPickup ? "Pickup" : "Drop-off"} Address
          </h3>
          <p className="text-sm text-muted-foreground">
            Enter the {isPickup ? "pickup" : "delivery"} location details
          </p>
        </div>
      </div>

      {/* Full Address */}
      <div className="input-group">
        <Label htmlFor="fullAddress" className="input-label">
          Full Address *
        </Label>
        <Textarea
          id="fullAddress"
          value={address.fullAddress}
          onChange={(e) => handleChange("fullAddress", e.target.value)}
          placeholder="Enter complete address with building name, floor, etc."
          className={`resize-none ${errors.fullAddress ? 'border-destructive' : ''}`}
          rows={3}
        />
        {errors.fullAddress && (
          <p className="text-xs text-destructive flex items-center gap-1 mt-1">
            <AlertCircle className="w-3 h-3" />
            {errors.fullAddress}
          </p>
        )}
      </div>

      {/* Pincode and City */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="input-group">
          <Label htmlFor="pincode" className="input-label">
            Pincode *
          </Label>
          <div className="relative">
            <Input
              id="pincode"
              value={address.pincode}
              onChange={(e) => handleChange("pincode", e.target.value.replace(/\D/g, "").slice(0, 6))}
              placeholder="Enter 6-digit pincode"
              className={errors.pincode || pincodeError ? 'border-destructive' : ''}
            />
            {isCheckingPincode && (
              <Loader2 className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 animate-spin text-muted-foreground" />
            )}
          </div>
          {errors.pincode && (
            <p className="text-xs text-destructive flex items-center gap-1 mt-1">
              <AlertCircle className="w-3 h-3" />
              {errors.pincode}
            </p>
          )}
          {pincodeError && (
            <div className="mt-2 p-3 bg-warning/10 border border-warning/20 rounded-lg">
              <p className="text-xs text-warning flex items-center gap-1">
                <AlertCircle className="w-3 h-3" />
                {pincodeError}
              </p>
            </div>
          )}
        </div>

        <div className="input-group">
          <Label htmlFor="city" className="input-label">
            City
          </Label>
          <Input
            id="city"
            value={address.city}
            readOnly
            placeholder="Auto-detected from pincode"
            className="bg-muted"
          />
        </div>
      </div>

      {/* Landmark */}
      <div className="input-group">
        <Label htmlFor="landmark" className="input-label">
          Landmark (Optional)
        </Label>
        <Input
          id="landmark"
          value={address.landmark}
          onChange={(e) => handleChange("landmark", e.target.value)}
          placeholder="Nearby landmark for easy navigation"
        />
      </div>

      {/* Contact Details */}
      <div className="border-t border-border pt-6">
        <h4 className="font-medium text-sm mb-4 flex items-center gap-2">
          <User className="w-4 h-4 text-muted-foreground" />
          Contact at {isPickup ? "Pickup" : "Drop-off"}
        </h4>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="input-group">
            <Label htmlFor="contactName" className="input-label">
              Contact Name *
            </Label>
            <Input
              id="contactName"
              value={address.contactName}
              onChange={(e) => handleChange("contactName", e.target.value)}
              placeholder="Person to contact"
              className={errors.contactName ? 'border-destructive' : ''}
            />
            {errors.contactName && (
              <p className="text-xs text-destructive flex items-center gap-1 mt-1">
                <AlertCircle className="w-3 h-3" />
                {errors.contactName}
              </p>
            )}
          </div>

          <div className="input-group">
            <Label htmlFor="contactPhone" className="input-label">
              Phone Number *
            </Label>
            <div className="flex">
              <span className="inline-flex items-center px-3 rounded-l-lg border border-r-0 border-input bg-muted text-sm text-muted-foreground">
                +91
              </span>
              <Input
                id="contactPhone"
                value={address.contactPhone}
                onChange={(e) => handleChange("contactPhone", e.target.value.replace(/\D/g, "").slice(0, 10))}
                placeholder="10-digit number"
                className={`rounded-l-none ${errors.contactPhone ? 'border-destructive' : ''}`}
              />
            </div>
            {errors.contactPhone && (
              <p className="text-xs text-destructive flex items-center gap-1 mt-1">
                <AlertCircle className="w-3 h-3" />
                {errors.contactPhone}
              </p>
            )}
          </div>
        </div>
      </div>

      {/* Delivery Instructions */}
      <div className="input-group">
        <Label htmlFor="instructions" className="input-label flex items-center gap-2">
          <FileText className="w-4 h-4 text-muted-foreground" />
          {isPickup ? "Pickup" : "Delivery"} Instructions (Optional)
        </Label>
        <Textarea
          id="instructions"
          value={address.instructions}
          onChange={(e) => handleChange("instructions", e.target.value)}
          placeholder={`Special instructions for ${isPickup ? "pickup" : "delivery"}...`}
          rows={2}
          className="resize-none"
        />
      </div>

      {/* Action Buttons */}
      <div className="flex gap-3 pt-4">
        {onBack && (
          <Button type="button" variant="outline" onClick={onBack} className="flex-1">
            Back
          </Button>
        )}
        <Button type="submit" variant="cta" className="flex-1" disabled={!!pincodeError}>
          Continue
        </Button>
      </div>
    </form>
  );
};

export default AddressForm;
