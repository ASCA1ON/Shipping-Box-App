import { useContext, useEffect } from "react";
import { BoxContext } from "../context/BoxCreateContext";
import BoxTable from "../components/BoxTable/BoxTable";

const BoxList = () => {
  const { boxes, error, loadBoxes, resetError } = useContext(BoxContext);
  useEffect(() => {
    resetError();
    loadBoxes();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  if (error) {
    return <p className="error-banner">{error}</p>;
  }

  return <BoxTable boxes={boxes} />;
};

export default BoxList;
