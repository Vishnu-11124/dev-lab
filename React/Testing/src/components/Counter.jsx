import React, { useState } from "react";

const Counter = () => {
  const [counter, setCounter] = useState(0);
  return (
    <div>
      <div>
        <div>{counter}</div>
        <div>
          <button type="button" onClick={() => setCounter((p) => p - 1)}>
            Decrease
          </button>
          <button type="button" onClick={() => setCounter((p) => p + 1)}>
            Increase
          </button>
        </div>
      </div>
    </div>
  );
};

export default Counter;
