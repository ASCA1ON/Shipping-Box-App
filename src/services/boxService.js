/* eslint-disable no-unused-vars */
let boxesStore = [];

export const saveBox = (box) => {
  return new Promise((resolve, reject) => {
    // if (Math.random() < 0.1) {
    //   reject(new Error("Failed to save box. Please try again."));
    // } else {
      boxesStore.push(box);
      resolve({ success: true });
    // }
  });
};

export const getBoxes = () => {
  return new Promise((resolve, reject) => {
    // if (Math.random() < 0.1) {
    //   reject(new Error("Failed to load boxes."));
    // } else {
      resolve([...boxesStore]);
    // }
  });
};
