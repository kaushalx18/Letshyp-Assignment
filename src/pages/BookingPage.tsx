import { useEffect } from "react";
import { useParams } from "react-router-dom";
import Layout from "@/components/layout/Layout";
import StepIndicator from "@/components/booking/StepIndicator";
import AddressForm from "@/components/booking/AddressForm";
import PackageForm from "@/components/booking/PackageForm";
import VehicleForm from "@/components/booking/VehicleForm";
import PricingSummary from "@/components/booking/PricingSummary";
import CheckoutForm from "@/components/booking/CheckoutForm";
import BookingConfirmation from "@/components/booking/BookingConfirmation";
import { useBooking } from "@/context/BookingContext";
import { Address, PackageDetails, VehicleDetails, DeliveryType } from "@/types/booking";

const steps = [
  { id: 1, name: "Pickup & Drop", shortName: "Address" },
  { id: 2, name: "Package Details", shortName: "Package" },
  { id: 3, name: "Order Summary", shortName: "Summary" },
  { id: 4, name: "Checkout", shortName: "Pay" },
  { id: 5, name: "Confirmation", shortName: "Done" },
];

const BookingPage = () => {
  const { type } = useParams<{ type: "package" | "vehicle" }>();
  const {
    bookingData,
    updateBookingData,
    currentStep,
    setCurrentStep,
    serviceType,
    setServiceType,
  } = useBooking();

  useEffect(() => {
    if (type === "package" || type === "vehicle") {
      setServiceType(type);
    }
  }, [type, setServiceType]);

  // Update step name based on service type
  const dynamicSteps = steps.map((step) => {
    if (step.id === 2) {
      return {
        ...step,
        name: serviceType === "vehicle" ? "Vehicle Selection" : "Package Details",
        shortName: serviceType === "vehicle" ? "Vehicle" : "Package",
      };
    }
    return step;
  });

  const handlePickupSubmit = (address: Address) => {
    updateBookingData({ pickupAddress: address });
    // Move to drop address - we use a sub-step approach
    if (!bookingData.dropAddress) {
      // Stay on step 1 but show drop form
    }
  };

  const handleDropSubmit = (address: Address) => {
    updateBookingData({ dropAddress: address });
    setCurrentStep(2);
  };

  const handlePackageSubmit = (details: PackageDetails, deliveryType: DeliveryType) => {
    updateBookingData({ packageDetails: details, deliveryType });
    setCurrentStep(3);
  };

  const handleVehicleSubmit = (details: VehicleDetails, deliveryType: DeliveryType) => {
    updateBookingData({ vehicleDetails: details, deliveryType });
    setCurrentStep(3);
  };

  const handlePricingContinue = () => {
    setCurrentStep(4);
  };

  const handleCheckoutSubmit = () => {
    setCurrentStep(5);
  };

  const handleEdit = (step: number) => {
    setCurrentStep(step);
  };

  const handleBack = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const renderStep = () => {
    switch (currentStep) {
      case 1:
        if (!bookingData.pickupAddress) {
          return (
            <AddressForm
              type="pickup"
              initialData={bookingData.pickupAddress}
              onSubmit={(address) => {
                updateBookingData({ pickupAddress: address });
              }}
            />
          );
        }
        return (
          <AddressForm
            type="drop"
            initialData={bookingData.dropAddress}
            onSubmit={handleDropSubmit}
            onBack={() => updateBookingData({ pickupAddress: null })}
          />
        );

      case 2:
        if (serviceType === "vehicle") {
          return (
            <VehicleForm
              initialData={bookingData.vehicleDetails}
              deliveryType={bookingData.deliveryType}
              onSubmit={handleVehicleSubmit}
              onBack={handleBack}
            />
          );
        }
        return (
          <PackageForm
            initialData={bookingData.packageDetails}
            deliveryType={bookingData.deliveryType}
            onSubmit={handlePackageSubmit}
            onBack={handleBack}
          />
        );

      case 3:
        return (
          <PricingSummary
            onContinue={handlePricingContinue}
            onEdit={handleEdit}
            onBack={handleBack}
          />
        );

      case 4:
        return <CheckoutForm onSubmit={handleCheckoutSubmit} onBack={handleBack} />;

      case 5:
        return <BookingConfirmation />;

      default:
        return null;
    }
  };

  return (
    <Layout>
      <div className="min-h-screen bg-background">
        {/* Header */}
        <div className="bg-primary text-primary-foreground py-8 md:py-12">
          <div className="container mx-auto px-4">
            <h1 className="text-2xl md:text-3xl font-bold font-heading text-center">
              {serviceType === "vehicle" ? "Express Vehicle Delivery" : "Package Delivery"}
            </h1>
            <p className="text-center text-primary-foreground/70 mt-2">
              Fast, reliable, and secure delivery at your fingertips
            </p>
          </div>
        </div>

        {/* Step Indicator */}
        {currentStep < 5 && (
          <div className="border-b border-border bg-card">
            <div className="container mx-auto">
              <StepIndicator steps={dynamicSteps} currentStep={currentStep} />
            </div>
          </div>
        )}

        {/* Main Content */}
        <div className="container mx-auto px-4 py-8 md:py-12">
          <div className="max-w-2xl mx-auto">
            <div className="booking-card">{renderStep()}</div>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default BookingPage;
