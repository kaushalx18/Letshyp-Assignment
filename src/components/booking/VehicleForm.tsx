import { useState } from "react";
import { Bike, Car, Truck, AlertCircle, Users, Info } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { VehicleDetails, DeliveryType } from "@/types/booking";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";

interface VehicleFormProps {
  initialData?: VehicleDetails | null;
  deliveryType: DeliveryType;
  onSubmit: (details: VehicleDetails, deliveryType: DeliveryType) => void;
  onBack: () => void;
}

const vehicleTypes = [
  { 
    id: "bike", 
    name: "Bike", 
    icon: Bike, 
    description: "Small items up to 20kg",
    capacity: "20 kg",
    baseFare: 49,
  },
  { 
    id: "auto", 
    name: "Auto Rickshaw", 
    icon: Car, 
    description: "Medium loads up to 100kg",
    capacity: "100 kg",
    baseFare: 149,
  },
  { 
    id: "mini-truck", 
    name: "Mini Truck", 
    icon: Truck, 
    description: "Large items up to 500kg",
    capacity: "500 kg",
    baseFare: 499,
  },
  { 
    id: "truck", 
    name: "Truck", 
    icon: Truck, 
    description: "Heavy loads up to 2000kg",
    capacity: "2000 kg",
    baseFare: 1499,
  },
] as const;

const loadTypes = [
  { id: "light", name: "Light Load", description: "Easy to handle" },
  { id: "medium", name: "Medium Load", description: "Normal items" },
  { id: "heavy", name: "Heavy Load", description: "May need helpers" },
] as const;

const VehicleForm = ({ initialData, deliveryType: initialDeliveryType, onSubmit, onBack }: VehicleFormProps) => {
  const [vehicleType, setVehicleType] = useState<VehicleDetails["type"]>(initialData?.type || "bike");
  const [loadType, setLoadType] = useState<VehicleDetails["loadType"]>(initialData?.loadType || "light");
  const [helpers, setHelpers] = useState(initialData?.helpers || 0);
  const [deliveryType, setDeliveryType] = useState<DeliveryType>(initialDeliveryType);

  const selectedVehicle = vehicleTypes.find((v) => v.id === vehicleType);
  const needsHelpers = vehicleType === "mini-truck" || vehicleType === "truck";
  const showHelperWarning = loadType === "heavy" && helpers === 0 && needsHelpers;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(
      {
        type: vehicleType,
        loadType,
        helpers: needsHelpers ? helpers : undefined,
      },
      deliveryType
    );
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6 animate-fade-in">
      <div className="flex items-center gap-3 mb-6">
        <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center">
          <Truck className="w-5 h-5 text-accent" />
        </div>
        <div>
          <h3 className="font-semibold font-heading text-lg">Vehicle Selection</h3>
          <p className="text-sm text-muted-foreground">
            Choose the right vehicle for your delivery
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
            htmlFor="v-normal"
            className={`flex flex-col items-center p-4 rounded-lg border-2 cursor-pointer transition-all ${
              deliveryType === "normal"
                ? "border-primary bg-primary/5"
                : "border-border hover:border-primary/50"
            }`}
          >
            <RadioGroupItem value="normal" id="v-normal" className="sr-only" />
            <span className="font-semibold">Normal</span>
            <span className="text-xs text-muted-foreground mt-1">2-4 hours</span>
            <span className="text-sm font-medium text-success mt-2">Standard Price</span>
          </Label>
          <Label
            htmlFor="v-express"
            className={`flex flex-col items-center p-4 rounded-lg border-2 cursor-pointer transition-all ${
              deliveryType === "express"
                ? "border-accent bg-accent/5"
                : "border-border hover:border-accent/50"
            }`}
          >
            <RadioGroupItem value="express" id="v-express" className="sr-only" />
            <div className="flex items-center gap-1">
              <span className="font-semibold">Express</span>
              <span className="px-1.5 py-0.5 text-[10px] font-bold bg-accent text-accent-foreground rounded">FAST</span>
            </div>
            <span className="text-xs text-muted-foreground mt-1">45-90 mins</span>
            <span className="text-sm font-medium text-accent mt-2">+30%</span>
          </Label>
        </RadioGroup>
      </div>

      {/* Vehicle Type Selection */}
      <div>
        <Label className="input-label mb-3 block">Select Vehicle</Label>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {vehicleTypes.map((vehicle) => {
            const Icon = vehicle.icon;
            const isSelected = vehicleType === vehicle.id;
            return (
              <button
                key={vehicle.id}
                type="button"
                onClick={() => setVehicleType(vehicle.id)}
                className={`p-4 rounded-xl border-2 text-left transition-all flex items-center gap-4 ${
                  isSelected
                    ? "border-accent bg-accent/5 shadow-md"
                    : "border-border hover:border-accent/50 hover:bg-muted/50"
                }`}
              >
                <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${
                  isSelected ? "bg-accent text-accent-foreground" : "bg-muted text-muted-foreground"
                }`}>
                  <Icon className="w-6 h-6" />
                </div>
                <div className="flex-1">
                  <span className={`font-semibold block ${isSelected ? "text-accent" : ""}`}>
                    {vehicle.name}
                  </span>
                  <span className="text-xs text-muted-foreground">{vehicle.description}</span>
                  <div className="flex items-center gap-2 mt-1">
                    <span className="text-xs font-medium text-foreground">
                      Capacity: {vehicle.capacity}
                    </span>
                    <span className="text-xs text-muted-foreground">•</span>
                    <span className="text-xs font-semibold text-accent">
                      From ₹{vehicle.baseFare}
                    </span>
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Load Type */}
      <div>
        <Label className="input-label mb-3 block">Load Type</Label>
        <div className="grid grid-cols-3 gap-3">
          {loadTypes.map((load) => {
            const isSelected = loadType === load.id;
            return (
              <button
                key={load.id}
                type="button"
                onClick={() => setLoadType(load.id)}
                className={`p-3 rounded-xl border-2 text-center transition-all ${
                  isSelected
                    ? "border-accent bg-accent/5"
                    : "border-border hover:border-accent/50"
                }`}
              >
                <span className={`font-medium text-sm block ${isSelected ? "text-accent" : ""}`}>
                  {load.name}
                </span>
                <span className="text-xs text-muted-foreground">{load.description}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Helpers Selection (for trucks) */}
      {needsHelpers && (
        <div className="p-4 bg-muted/50 rounded-xl border border-border">
          <Label className="input-label mb-3 flex items-center gap-2">
            <Users className="w-4 h-4" />
            Loading/Unloading Helpers
          </Label>
          <div className="flex items-center gap-3">
            <Button
              type="button"
              variant="outline"
              size="icon"
              onClick={() => setHelpers(Math.max(0, helpers - 1))}
              disabled={helpers === 0}
            >
              -
            </Button>
            <span className="w-12 text-center font-semibold text-lg">{helpers}</span>
            <Button
              type="button"
              variant="outline"
              size="icon"
              onClick={() => setHelpers(Math.min(4, helpers + 1))}
              disabled={helpers === 4}
            >
              +
            </Button>
            <span className="text-sm text-muted-foreground ml-2">
              +₹200 per helper
            </span>
          </div>
          {showHelperWarning && (
            <p className="text-xs text-warning flex items-center gap-1 mt-3">
              <AlertCircle className="w-3 h-3" />
              Heavy loads usually require helpers. Consider adding at least 1 helper.
            </p>
          )}
        </div>
      )}

      {/* Vehicle Info */}
      {selectedVehicle && (
        <div className="p-4 bg-accent/5 border border-accent/20 rounded-xl">
          <p className="text-sm flex items-start gap-2">
            <Info className="w-4 h-4 mt-0.5 flex-shrink-0 text-accent" />
            <span>
              <strong>{selectedVehicle.name}</strong> can carry up to {selectedVehicle.capacity} of goods.
              Base fare starts at <strong>₹{selectedVehicle.baseFare}</strong>.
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

export default VehicleForm;
