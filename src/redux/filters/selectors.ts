import { createSelector } from "@reduxjs/toolkit";
import { selectTrucks } from "../truck/selectors";
import { RootState, Camper } from "../../types";

export const selectLocationFilter = (state: RootState): string => state.filters.location;
export const selectFormFilter = (state: RootState): string => state.filters.form;
export const selectFeaturesFilter = (state: RootState): string[] => state.filters.features;
export const selectFilters = (state: RootState) => state.filters;

export const selectFilteredTrucks = createSelector(
  [selectTrucks, selectLocationFilter, selectFormFilter, selectFeaturesFilter],
  (trucks: Camper[], locationFilter: string, formFilter: string, featuresFilter: string[]): Camper[] => {
    return trucks.filter((truck: Camper) => {
      const matchesLocation = truck.location.toLowerCase().includes(locationFilter.toLowerCase());
      const matchesForm = formFilter ? truck.form === formFilter : true;
      const matchesFeatures = featuresFilter.every((feature: string) => {
        if (feature === 'automatic') {
          return truck['transmission'] === 'automatic';
        }
        return truck[feature] === true;
      });
      return matchesLocation && matchesForm && matchesFeatures;
    });
  }
);
