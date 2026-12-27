
import { createSlice } from "@reduxjs/toolkit";

const quizSlice = createSlice({
  name: "quiz",

  initialState: {
    score: 0,
    category: "",
    history: JSON.parse(localStorage.getItem("Quize")) ||{},
  },

  reducers: {
    setCategory: (state, action) => {
      state.category = action.payload;
    },

    setScore: (state, action) => {
      state.score = action.payload;
    },  

   saveGame: (state, action) => {
  const { userId, game } = action.payload;

  if (!state.history[userId]) {
    state.history[userId] = [];
  }

  state.history[userId].push(game);
    let userquizehistory = JSON.parse(
  localStorage.getItem("Quize")
) || {};

userquizehistory[userId] = state.history[userId];

localStorage.setItem(
  "Quize",
  JSON.stringify(userquizehistory)
);
},
  },
});



export const { setCategory, setScore, saveGame } =
  quizSlice.actions;
export default quizSlice.reducer;
