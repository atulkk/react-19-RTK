import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";

/* API CALL */
export const fetchProducts = createAsyncThunk(
  "products/fetchProducts",
  async () => {
    const response = await fetch("https://dummyjson.com/products");
    return response.json();
  }
);

const productSlice = createSlice({
  name: "products",
  initialState: {
    list: [],
    loading: false,
    error: null, 
  },
  extraReducers: (builder) => {
    builder
      // API START
      .addCase(fetchProducts.pending, (state) => {
        state.loading = true;
        state.error = null;
      })

      // API SUCCESS ✅ FIX HERE
      .addCase(fetchProducts.fulfilled, (state, action) => {
        state.loading = false;
        state.list = action.payload.products; // ✅ correct
      })

      // API FAIL
      .addCase(fetchProducts.rejected, (state) => {
        state.loading = false;
        state.error = "Failed to load data";
      });
  },
});

export default productSlice.reducer;
