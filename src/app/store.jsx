import {configureStore } from '@reduxjs/toolkit';
import CalculatorSlice from '../features/Calce/CalcSlice'
 export const store =configureStore({ //Redux الخاص بال store لكي تبني ال  store في  configureStore هنا فك ال 
reducer:{
CalcSlice:CalculatorSlice,
// fileSlice دا لابد ان يكون بنفس اسم  Key =>CalcSlice ال  
} //البراميتر دا اساسي 
}) 