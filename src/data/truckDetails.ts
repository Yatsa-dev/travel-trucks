export interface TruckDetailItem {
  label: string;
  key: string;
}

export const truckDetails: TruckDetailItem[] = [
  { label: "Form", key: "form" },
  { label: "Length", key: "length" },
  { label: "Width", key: "width" },
  { label: "Height", key: "height" },
  { label: "Tank", key: "tank" },
  { label: "Consumption", key: "consumption" },
];
