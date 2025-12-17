import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  users: [
    { id: 1, name: "Anna", age: 25 },
    { id: 2, name: "Max", age: 30 },
    { id: 3, name: "Kate", age: 22 },
  ],
  selectedUser: null,
};

const userSlice = createSlice({
  name: "user",
  initialState,
  reducers: {
    selectUser(state, action) {
      state.selectedUser = action.payload;
    },
    addUser(state, action) {
      const newUser = {
        id: Math.max(...state.users.map(u => u.id), 0) + 1,
        ...action.payload,
      };
      state.users.push(newUser);
      state.selectedUser = newUser;
    },
    deleteUser(state, action) {
      state.users = state.users.filter(u => u.id !== action.payload);
      state.selectedUser = null;
    },
  },
});

export const { selectUser, addUser, deleteUser } = userSlice.actions;
export default userSlice.reducer;

