import { useState } from "react";
import { Package, FileText, Box, Sparkles, Cpu, AlertCircle, Scale, Info } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { PackageDetails, DeliveryType } from "@/types/booking";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";

interface PackageFormProps {
  initialData?: PackageDetails | null;
  deliveryType: DeliveryType;
  onSubmit: (details: PackageDetails, deliveryType: DeliveryType) => void;
  onBack: () => void;
}

const packageTypes = [
  { id: "document", name: "Document", icon: FileText, description: "Papers, envelopes", maxWeight: 2 },
  { id: "parcel", name: "Parcel", icon: Package, description: "Regular items", maxWeight: 25 },
  { id: "fragile", name: "Fragile", icon: Sparkles, description: "Handle with care", maxWeight: 15 },
  { id: "electronics", name: "Electronics", icon: Cpu, description: "Gadgets, devices", maxWeight: 20 },
] as const;

const PackageForm = ({ initialData, deliveryType: initialDeliveryType, onSubmit, onBack }: PackageFormProps) => {
  const [packageType, setPackageType] = useState<PackageDetails["type"]>(initialData?.type || "parcel");
  const [weight, setWeight] = useState(initialData?.weight?.toString() || "");
  const [description, setDescription] = useState(initialData?.description || "");
  const [declaredValue, setDeclaredValue] = useState(initialData?.declaredValue?.toString() || "");
  const [deliveryType, setDeliveryType] = useState<DeliveryType>(initialDeliveryType);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const selectedType = packageTypes.find((t) => t.id === packageType);
  const maxWeight = selectedType?.maxWeight || 25;

  const validateForm = (): boolean => {
    const newErrors: Record<string, string> = {};

    if (!weight) {
      newErrors.weight = "Weight is required";
    } else if (parseFloat(weight) <= 0) {
      newErrors.weight = "Weight must be greater than 0";
    } else if (parseFloat(weight) > maxWeight) {
      newErrors.weight = `Maximum weight for ${selectedType?.name} is ${maxWeight} kg`;
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validateForm()) {
      onSubmit(
        {
          type: packageType,
          weight: parseFloat(weight),
          description,
          declaredValue: declaredValue ? parseFloat(declaredValue) : undefined,
        },
        deliveryType
      );
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6 animate-fade-in">
      <div className="flex items-center gap-3 mb-6">
        <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center">
          <Box className="w-5 h-5 text-accent" />
        </div>
        <div>
          <h3 className="font-semibold font-heading text-lg">Package Details</h3>
          <p className="text-sm text-muted-foreground">
            Tell us about what you're shipping
          </p>
        </div>
      </div>

      {/* Delivery Type Selection */}
      <div className="p-4 bg-muted/50 rounded-xl border border-border">
        <Label className="input-label mb-3 block">Delivery Speed</Label>
        <RadioGroup
          value={deliveryType}
          onValueChange={(val) => setDeliveryType(val as DeliveryType)}
          className="grid grid-cols-2 gap-3"
        >
          <Label
            htmlFor="normal"
            className={`flex flex-col items-center p-4 rounded-lg border-2 cursor-pointer transition-all ${
              deliveryType === "normal"
                ? "border-primary bg-primary/5"
                : "border-border hover:border-primary/50"
            }`}
          >
            <RadioGroupItem value="normal" id="normal" className="sr-only" />
            <span className="font-semibold">Normal</span>
            <span className="text-xs text-muted-foreground mt-1">4-6 hours</span>
            <span className="text-sm font-medium text-success mt-2">Standard Price</span>
          </Label>
          <Label
            htmlFor="express"
            className={`flex flex-col items-center p-4 rounded-lg border-2 cursor-pointer transition-all ${
              deliveryType === "express"
                ? "border-accent bg-accent/5"
                : "border-border hover:border-accent/50"
            }`}
          >
            <RadioGroupItem value="express" id="express" className="sr-only" />
            <div className="flex items-center gap-1">
              <span className="font-semibold">Express</span>
              <span className="px-1.5 py-0.5 text-[10px] font-bold bg-accent text-accent-foreground rounded">FAST</span>
            </div>
            <span className="text-xs text-muted-foreground mt-1">60-90 mins</span>
            <span className="text-sm font-medium text-accent mt-2">+₹50</span>
          </Label>
        </RadioGroup>
      </div>

      {/* Package Type Selection */}
      <div>
        <Label className="input-label mb-3 block">Package Type</Label>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {packageTypes.map((type) => {
            const Icon = type.icon;
            const isSelected = packageType === type.id;
            return (
              <button
                key={type.id}
                type="button"
                onClick={() => setPackageType(type.id)}
                className={`p-4 rounded-xl border-2 text-center transition-all ${
                  isSelected
                    ? "border-accent bg-accent/5 shadow-md"
                    : "border-border hover:border-accent/50 hover:bg-muted/50"
                }`}
              >
                <Icon className={`w-6 h-6 mx-auto mb-2 ${isSelected ? "text-accent" : "text-muted-foreground"}`} />
                <span className={`font-medium text-sm block ${isSelected ? "text-accent" : ""}`}>
                  {type.name}
                </span>
                <span className="text-xs text-muted-foreground">{type.description}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Weight Input */}
      <div className="input-group">
        <Label htmlFor="weight" className="input-label flex items-center gap-2">
          <Scale className="w-4 h-4 text-muted-foreground" />
          Package Weight (kg) *
        </Label>
        <Input
          id="weight"
          type="number"
          step="0.1"
          min="0"
          max={maxWeight}
          value={weight}
          onChange={(e) => {
            setWeight(e.target.value);
            if (errors.weight) setErrors((prev) => ({ ...prev, weight: "" }));
          }}
          placeholder={`Max ${maxWeight} kg for ${selectedType?.name}`}
          className={errors.weight ? "border-destructive" : ""}
        />
        {errors.weight ? (
          <p className="text-xs text-destructive flex items-center gap-1 mt-1">
            <AlertCircle className="w-3 h-3" />
            {errors.weight}
          </p>
        ) : (
          <p className="text-xs text-muted-foreground flex items-center gap-1 mt-1">
            <Info className="w-3 h-3" />
            Maximum {maxWeight} kg for {selectedType?.name.toLowerCase()} packages
          </p>
        )}
      </div>

      {/* Description */}
      <div className="input-group">
        <Label htmlFor="description" className="input-label">
          Package Description (Optional)
        </Label>
        <Textarea
          id="description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Brief description of contents..."
          rows={2}
          className="resize-none"
        />
      </div>

      {/* Declared Value */}
      <div className="input-group">
        <Label htmlFor="declaredValue" className="input-label">
          Declared Value (Optional)
        </Label>
        <div className="flex">
          <span className="inline-flex items-center px-3 rounded-l-lg border border-r-0 border-input bg-muted text-sm text-muted-foreground">
            ₹
          </span>
          <Input
            id="declaredValue"
            type="number"
            value={declaredValue}
            onChange={(e) => setDeclaredValue(e.target.value)}
            placeholder="For insurance purposes"
            className="rounded-l-none"
          />
        </div>
        <p className="text-xs text-muted-foreground mt-1">
          Required for high-value items above ₹5,000
        </p>
      </div>

      {/* Fragile Warning */}
      {packageType === "fragile" && (
        <div className="p-4 bg-warning/10 border border-warning/20 rounded-xl">
          <p className="text-sm text-warning flex items-start gap-2">
            <AlertCircle className="w-4 h-4 mt-0.5 flex-shrink-0" />
            <span>
              <strong>Fragile items:</strong> Please ensure proper packaging with bubble wrap
              or foam. We recommend adding insurance for valuable items.
            </span>
          </p>
        </div>
      )}

      {/* Action Buttons */}
      <div className="flex gap-3 pt-4">
        <Button type="button" variant="outline" onClick={onBack} className="flex-1">
          Back
        </Button>
        <Button type="submit" variant="cta" className="flex-1">
          Continue
        </Button>
      </div>
    </form>
  );
};

export default PackageForm;
