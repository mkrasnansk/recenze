"use client";
import React, { useCallback } from "react";

export const ValidateTextInput = ({ state, name }) => {
  console.log(state);

  const validating = useCallback(() => {
    if (!state?.issues) {
      return;
    }
    const input = state.issues.find((e) => e.path[0] === name);
    if (!!input) {
      return (
        <div className="text-xs text-red-300 font-light">{input.message}</div>
      );
    } else {
      return;
    }
  }, [state]);

  return validating();
};
