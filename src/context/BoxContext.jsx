import { useReducer } from "react";
import { boxReducer } from "./BoxReducer";
import { BoxContext } from "./BoxCreateContext";
import { getBoxes, saveBox } from "../services/boxService";

export const BoxProvider = ({ children }) => {
  const initialState = {
    boxes: [],
  };
  const [state, dispatch] = useReducer(boxReducer, initialState);

  const loadBoxes = async () => {
    try {
      const boxes = await getBoxes();
      dispatch({ type: "GET_BOXES", payload: boxes });
    } catch (error) {
      dispatch({ type: "SET_ERROR", payload: error.message });
    }
  };

  const addBox = async (box) => {
    try {
      await saveBox(box);
      dispatch({ type: "ADD_BOX", payload: box });
    } catch (error) {
      dispatch({ type: "SET_ERROR", payload: error.message });
      throw error;
    }
  };

  const resetError = async () => {
    dispatch({ type: "SET_ERROR", payload: "" });
  };

  return (
    <BoxContext.Provider
      value={{
        boxes: state.boxes,
        error: state.error,
        addBox,
        loadBoxes,
        resetError,
      }}
    >
      {children}
    </BoxContext.Provider>
  );
};
