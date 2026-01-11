export interface Address {
  fullAddress: string;
  landmark?: string;
  pincode: string;
  city: string;
  contactName: string;
  contactPhone: string;
  instructions?: string;
}

export interface PackageDetails {
  type: 'document' | 'parcel' | 'fragile' | 'electronics';
  weight: number; // in kg
  dimensions?: {
    length: number;
    width: number;
    height: number;
  };
  description?: string;
  declaredValue?: number;
}

export interface VehicleDetails {
  type: 'bike' | 'auto' | 'mini-truck' | 'truck';
  loadType: 'light' | 'medium' | 'heavy';
  helpers?: number;
}

export type DeliveryType = 'express' | 'normal';

export interface PricingBreakdown {
  baseFare: number;
  distanceCharge: number;
  weightCharge: number;
  expressCharge?: number;
  gst: number;
  total: number;
  estimatedTime: string;
  distance: string;
}

export interface BookingData {
  pickupAddress: Address | null;
  dropAddress: Address | null;
  deliveryType: DeliveryType;
  packageDetails: PackageDetails | null;
  vehicleDetails: VehicleDetails | null;
  pricing: PricingBreakdown | null;
  paymentMethod: 'online' | 'cod';
  bookingId?: string;
}

export interface BookingContextType {
  bookingData: BookingData;
  updateBookingData: (data: Partial<BookingData>) => void;
  resetBooking: () => void;
  currentStep: number;
  setCurrentStep: (step: number) => void;
  serviceType: 'package' | 'vehicle';
  setServiceType: (type: 'package' | 'vehicle') => void;
}
