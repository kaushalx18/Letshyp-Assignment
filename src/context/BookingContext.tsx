import { createContext, useContext, useState, ReactNode } from "react";
import { BookingData, BookingContextType } from "@/types/booking";

const initialBookingData: BookingData = {
  pickupAddress: null,
  dropAddress: null,
  deliveryType: "normal",
  packageDetails: null,
  vehicleDetails: null,
  pricing: null,
  paymentMethod: "online",
};

const BookingContext = createContext<BookingContextType | undefined>(undefined);

export const BookingProvider = ({ children }: { children: ReactNode }) => {
  const [bookingData, setBookingData] = useState<BookingData>(initialBookingData);
  const [currentStep, setCurrentStep] = useState(1);
  const [serviceType, setServiceType] = useState<'package' | 'vehicle'>('package');

  const updateBookingData = (data: Partial<BookingData>) => {
    setBookingData((prev) => ({ ...prev, ...data }));
  };

  const resetBooking = () => {
    setBookingData(initialBookingData);
    setCurrentStep(1);
  };

  return (
    <BookingContext.Provider
      value={{
        bookingData,
        updateBookingData,
        resetBooking,
        currentStep,
        setCurrentStep,
        serviceType,
        setServiceType,
      }}
    >
      {children}
    </BookingContext.Provider>
  );
};

export const useBooking = () => {
  const context = useContext(BookingContext);
  if (context === undefined) {
    throw new Error("useBooking must be used within a BookingProvider");
  }
  return context;
};
