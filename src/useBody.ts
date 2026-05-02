import { useState } from "react";

export const useBody = () => {
  const [count, setCount] = useState<number>(0);

  const increase = () => {
    setCount(prev => prev + 1);
  };

  const decrease = () => {
    setCount(prev => prev - 1);
  };

  return {
    increase,
    decrease,
    count,
  };
};
