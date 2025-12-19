import "./BoxTable.css";

const BoxTable = ({ boxes }) => {
  if (!boxes || boxes.length === 0) {
    return <p className="empty-state">No boxes added yet.</p>;
  }

  return (
    <div className="table-wrapper">
      <table className="box-table">
        <thead>
          <tr>
            <th>Receiver Name</th>
            <th>Weight (kg)</th>
            <th>Box Colour</th>
            <th>Destination</th>
            <th>Shipping Cost (₹)</th>
          </tr>
        </thead>

        <tbody>
          {boxes.map((box) => (
            <tr key={box.id}>
              <td title={box.receiverName}>{box.receiverName}</td>

              <td title={box.weight}>{box.weight}</td>

              <td>
                <div
                  className="color-box"
                  style={{ backgroundColor: box.colorHex }}
                  title={box.colorRgb}
                />
                <span className="rgb-text">{box.colorRgb}</span>
              </td>

              <td title={box.destination}>{box.destination}</td>

              <td title={box.shippingCost}>₹ {box.shippingCost.toFixed(2)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default BoxTable;
