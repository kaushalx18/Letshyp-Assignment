import { Check } from "lucide-react";

interface Step {
  id: number;
  name: string;
  shortName: string;
}

interface StepIndicatorProps {
  steps: Step[];
  currentStep: number;
}

const StepIndicator = ({ steps, currentStep }: StepIndicatorProps) => {
  return (
    <div className="w-full py-4 md:py-6">
      <div className="flex items-center justify-between max-w-3xl mx-auto px-4">
        {steps.map((step, index) => {
          const isCompleted = step.id < currentStep;
          const isActive = step.id === currentStep;
          const isPending = step.id > currentStep;

          return (
            <div key={step.id} className="flex items-center flex-1 last:flex-none">
              {/* Step Circle */}
              <div className="flex flex-col items-center">
                <div
                  className={`step-indicator ${
                    isCompleted
                      ? "step-indicator-completed"
                      : isActive
                      ? "step-indicator-active"
                      : "step-indicator-pending"
                  }`}
                >
                  {isCompleted ? (
                    <Check className="w-4 h-4" />
                  ) : (
                    <span>{step.id}</span>
                  )}
                </div>
                <span
                  className={`mt-2 text-xs font-medium hidden md:block ${
                    isActive
                      ? "text-accent"
                      : isCompleted
                      ? "text-success"
                      : "text-muted-foreground"
                  }`}
                >
                  {step.name}
                </span>
                <span
                  className={`mt-2 text-xs font-medium md:hidden ${
                    isActive
                      ? "text-accent"
                      : isCompleted
                      ? "text-success"
                      : "text-muted-foreground"
                  }`}
                >
                  {step.shortName}
                </span>
              </div>

              {/* Connector Line */}
              {index < steps.length - 1 && (
                <div className="flex-1 mx-2 md:mx-4">
                  <div
                    className={`h-0.5 rounded-full transition-colors ${
                      isCompleted ? "bg-success" : "bg-border"
                    }`}
                  />
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default StepIndicator;
