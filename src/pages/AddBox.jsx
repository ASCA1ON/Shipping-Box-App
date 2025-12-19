import { useContext, useEffect, useState } from "react";
import BoxForm from "../components/BoxForm/BoxForm";
import { BoxContext } from "../context/BoxCreateContext";
import { COUNTRY_RATES } from "../config/countries";
import { hexToRgb } from "../utils/colorUtils";

const AddBox = () => {
  const { addBox, error, resetError } = useContext(BoxContext);
  const [successMsg, setSuccessMsg] = useState("");
  useEffect(() => {
    resetError();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleSaveBox = async (formData) => {
    const rgbColor = hexToRgb(formData.color);

    const boxData = {
      id: Date.now(),
      receiverName: formData.receiverName,
      weight: Number(formData.weight),
      colorHex: formData.color,
      colorRgb: rgbColor,
      destination: formData.destination,
      shippingCost: COUNTRY_RATES[formData.destination] * formData.weight || 0,
    };

    try {
      await addBox(boxData);
      setSuccessMsg("Box added successfully!");
      setTimeout(() => {
        setSuccessMsg("");
      }, 4000);
    } catch (err) {
      console.log(err.message);
    }
  };

  return (
    <>
      {successMsg && <p className="success-banner">{successMsg}</p>}
      {error && <p className="error-banner">{error}</p>}
      <BoxForm addBox={handleSaveBox} />;
    </>
  );
};

export default AddBox;
