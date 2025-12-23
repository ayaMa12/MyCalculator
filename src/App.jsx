import "./App.css";
// Redux
 // =====
 
import Calculator from "./components/calc";
import Stack from "@mui/material/Stack";
import CalcRedux from "./features/CalcReduxr/CalcReduxr";

function App() {
  return (
    <>
      <Stack   sx={{display:"flex",flexDirection:"row",gap:10}}>
        <Calculator />
        <CalcRedux />
      </Stack>
    </>
  );
}

export default App;
