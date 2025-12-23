import { useReducer, useState } from "react";
import TextField from "@mui/material/TextField";
import { Button } from "@mui/material";
import ReduserFunction from "./Reduser";

export default function Calculator() {
  const [fristNum, setFristNum] = useState(null);
  const [secondNum, setSecondNum] = useState(null);

  const [result, dispatch] = useReducer(ReduserFunction, 0);
  function sum() {
    dispatch({ type: "sum", payload: { fristNum, secondNum } });
  }
  function sub() {
    dispatch({ type: "sub", payload: { fristNum, secondNum } });
  }
  function multi() {
    dispatch({ type: "multi", payload: { fristNum, secondNum } });
  }
  function dev() {
    dispatch({ type: "dev", payload: { fristNum, secondNum } });
  }
  function inCriman() {
    dispatch({ type: "inCriman" });
  }
  function deCriman() {
    dispatch({ type: "deCriman" });
  }

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
      <h1>Reducer</h1>
      <TextField
        type="number"
        onChange={(e) => setFristNum(Number(e.target.value))}
      />

      <TextField
        type="number"
        onChange={(e) => setSecondNum(Number(e.target.value))}
      />

      <Button variant="contained" color="success" onClick={sum}>
        sum
      </Button>
      <Button variant="contained" color="success" onClick={sub}>
        sub
      </Button>
      <Button variant="contained" color="success" onClick={multi}>
        multi
      </Button>
      <Button variant="contained" color="success" onClick={dev}>
        dev
      </Button>
      <Button variant="contained" color="success" onClick={inCriman}>
        inCriman
      </Button>
      <Button variant="contained" color="success" onClick={deCriman}>
        deCriman
      </Button>

      <div>{result}</div>
    </div>
  );
}
