export const boxReducer = (state, action) => {
  switch (action.type) {
    case "GET_BOXES":
      return {
        ...state,
        boxes: action.payload,
        error: null,
      };

    case "ADD_BOX":
      return {
        ...state,
        boxes: [...state.boxes, action.payload],
        error: null,
      };

    case "SET_ERROR":
      return {
        ...state,
        error: action.payload,
      };

    default:
      return state;
  }
};
