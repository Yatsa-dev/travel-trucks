import { createAsyncThunk } from "@reduxjs/toolkit";
import { API } from "../../api/trucksAPI";
import { Camper } from "../../types";

interface FetchTrucksResponse {
  items: Camper[];
  total: number;
}

export const fetchTrucks = createAsyncThunk<FetchTrucksResponse, void, { rejectValue: string }>(
  "trucks/fetchAll",
  async (_, thunkApi) => {
    try {
      const response = await API.get<FetchTrucksResponse>("/campers");
      console.log(response.data);
      return response.data;
    } catch (error: any) {
      return thunkApi.rejectWithValue(error.message || "Failed to fetch trucks");
    }
  }
);

export const fetchTruckDetails = createAsyncThunk<Camper, string, { rejectValue: string }>(
  "trucks/fetchById",
  async (id, thunkApi) => {
    try {
      const response = await API.get<Camper>(`/campers/${id}`);
      console.log(response);
      return response.data;
    } catch (error: any) {
      return thunkApi.rejectWithValue(error.message || "Failed to fetch truck details");
    }
  }
);
