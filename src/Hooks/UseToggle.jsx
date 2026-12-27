import { useDebugValue, useState } from "react";

export default function useToggle(initialValue) {
  const [isAction, setIsisAction] = useState(initialValue);

  const toggle = () => {
    setIsisAction((content) => !content);
  };
  useDebugValue("this hook for useToggle");

  return { isAction, toggle };
}
