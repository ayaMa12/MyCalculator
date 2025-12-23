import { Button, TextField } from "@mui/material";
import { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { sum, sub, dev, Multi, inCrimal, deCrimal } from "../Calce/CalcSlice";

export default function CalcRedux() {
  const [fristNum, setFristNum] = useState(null);
  const [secondNum, setSecondNum] = useState(null);
  const dispatch = useDispatch();
  const ResultRedux = useSelector((state) => {
    return state.CalcSlice.result;
  });

  // state.CalcSlice.result Slice اللي في ال Name اسم ال
  console.log("state Redux", ResultRedux);

  function HandelSum() {
    dispatch(sum({ fristNum: fristNum, secondNum: secondNum }));
  }
  function HandelSub() {
    dispatch(sub({ fristNum: fristNum, secondNum: secondNum }));
  }
  function HandelMulti() {
    dispatch(Multi({ fristNum: fristNum, secondNum: secondNum }));
  }
  function HandelDev() {
    dispatch(dev({ fristNum: fristNum, secondNum: secondNum }));
  }
  function HandelinCrimal() {
    dispatch(inCrimal({ResultRedux:ResultRedux}));
  }
  function HandeldeCrimal() {
    dispatch(deCrimal({ResultRedux:ResultRedux}));
  }

  return (
    <>
      <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
        <h1>Redux</h1>
        <TextField
          type="number"
          onChange={(e) => setFristNum(Number(e.target.value))}
        />
        <TextField
          type="number"
          onChange={(e) => setSecondNum(Number(e.target.value))}
        />
        <Button variant="contained" color="success" onClick={HandelSum}>
          Sum & Redux
        </Button>
        <Button variant="contained" color="success" onClick={HandelSub}>
          Sub & Redux
        </Button>
        <Button variant="contained" color="success" onClick={HandelMulti}>
          Multi & Redux
        </Button>
        <Button variant="contained" color="success" onClick={HandelDev}>
          dev & Redux
        </Button>
        <Button variant="contained" color="success" onClick={HandelinCrimal}>
          inCriman & Redux
        </Button>
        <Button variant="contained" color="success" onClick={HandeldeCrimal}>
          deCriman&Redux
        </Button>
        <div>{ResultRedux}</div>
      </div>
    </>
  );
}
