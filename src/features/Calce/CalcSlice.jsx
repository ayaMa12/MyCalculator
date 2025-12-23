import { createSlice } from "@reduxjs/toolkit";
const initialState = {
  result: 0, //const [result, dispatch] = useReducer(ReduserFunction,0) دي يعني القيمة الابتدائية بصفر شبة دي
};
export const CalcSlice = createSlice({
  name: "calc",
  initialState,
  //CalcSlice اللي خارج من  reducer  وهنا ال
  reducers: {
    // action اللي هنا بيكون ال
    sum: (currentState, action) => {
      console.log("call reduser to sum action");
      currentState.result =
        Number(action.payload.fristNum) + Number(action.payload.secondNum);
    },
    sub: (currentState, action) => {
      console.log("call reduser to sub action");
      currentState.result =
        Number(action.payload.fristNum) - Number(action.payload.secondNum);
    },
    dev: (currentState, action) => {
      console.log("call reduser to dev action");
      currentState.result =
        Number(action.payload.fristNum) / Number(action.payload.secondNum);
    },
    Multi: (currentState, action) => {
      console.log("call reduser to Multi action");
      currentState.result =
        Number(action.payload.fristNum) * Number(action.payload.secondNum);
    },
    inCrimal: (currentState) => {
      console.log("call reduser to inCriman action");
      currentState.result += 1;
    },
    deCrimal: (currentState) => {
      console.log("call reduser to deCriman action");
      currentState.result -= 1;
    },
  },
});
export const { sum, sub, dev, Multi, inCrimal, deCrimal } = CalcSlice.actions; //action هنا بصدر ال
export default CalcSlice.reducer; //reducer هنا بصدر ال
//   عشان اقدر استدعيها من هناك باي اسم ولكن المهم يكون اسم الملف صح اللي هو المسارexport default عملتها
