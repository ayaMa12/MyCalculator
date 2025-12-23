export default function ReduserFunction( currentValue, {type, payload }) {
  switch (type) {
    case "sum":
      return payload.fristNum + payload.secondNum;
    case "sub":
      return payload.fristNum - payload.secondNum;
    case "multi":
      return payload.fristNum * payload.secondNum;
    case "dev":
      return payload.fristNum / payload.secondNum;
    case "inCriman":
      return currentValue + 1;
    case "deCriman":
      return currentValue - 1;

    default:
      {
        alert(`type ${type}`);
              return currentValue;

      }
   }
}
