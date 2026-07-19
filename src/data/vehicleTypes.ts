export interface VehicleTypeOption {
  value: string;
  icon: string;
  label: string;
}

export const vehicleTypes: VehicleTypeOption[] = [
  { value: "panelTruck", icon: "van", label: "Van" },
  { value: "fullyIntegrated", icon: "fully", label: "Fully Integrated" },
  { value: "alcove", icon: "alcove", label: "Alcove" },
];
