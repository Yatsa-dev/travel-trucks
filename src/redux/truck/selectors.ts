import { RootState, Camper } from "../../types";

export const selectTrucks = (state: RootState): Camper[] => state.trucks.trucks;
export const selectTruck = (state: RootState): Camper => state.trucks.truck;
export const isLoading = (state: RootState): boolean => state.trucks.isLoading;
