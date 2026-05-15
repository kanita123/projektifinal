import { createSlice } from "@reduxjs/toolkit";
import { v4 as uuid } from "uuid";

const initialState = [];

const alertSlice = createSlice({
  name: "alert",
  initialState,
  reducers: {
    addAlert: {
      reducer(state, action) {
        state.push(action.payload);
      },
    },
    removeAlert(state, action) {
      return state.filter((a) => a.id !== action.payload);
    },
  },
});

export const { addAlert, removeAlert } = alertSlice.actions;
export default alertSlice.reducer;

export const setAlert =
  (msg, alertType, timeout = 5000) =>
  (dispatch) => {
    const id = uuid();

    dispatch(addAlert({ id, msg, alertType }));
    setTimeout(() => dispatch(removeAlert(id)), timeout);
  };
