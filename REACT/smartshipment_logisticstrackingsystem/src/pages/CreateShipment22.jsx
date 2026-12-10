import { useState } from "react";

const CreateShipment22 = () => {
  const [senderName, setSenderName] = useState("");
  const [senderPhone, setSenderPhone] = useState("");
  const [recevierName, setReceiverName] = useState("");
  const [receiverPhone, setReceiverPhone] = useState("");
  const [pickupAddress, setPickupAddress] = useState("");
  const [deliveryAddress, setDeliveryAddress] = useState("");

  const [packageDescription, setPackageDescription] = useState("");
  const [weight, setWeight] = useState(0);
  const [shippingCost, setShippingCost] = useState(0);
  const [shipmentStatus, setShipmentStatus] = useState("");
  const [paymentStatus, setPaymentStatus] = useState("");

  const submitHandler = (e) => {
    e.preventDefault();
    console.log("senderName: ", senderName);
    console.log("senderPhone: ", senderPhone);
    console.log("receiverName: ", recevierName);
    console.log("receiverPhone: ", receiverPhone);
  };

  return (
    <div>
      <p>Create New Shipment</p>
      <p>shipment detail</p>
      <div className="form-container">
        <div>
          <label>Sender Name</label>
          <input
            type="text"
            placeholder="Enter sender name"
            onChange={(e) => setSenderName(e.value)}
          />
        </div>
        <div>
          <label>Sender Phone</label>
          <input
            type="text"
            placeholder="Enter Phone Number"
            onChange={(e) => setSenderPhone(e.target.value)}
          />
        </div>
        <div>
          <label>Receiver Name</label>
          <input
            type="text"
            placeholder="Enter Recevier name"
            onChange={(e) => setReceiverName(e.target.value)}
          />
        </div>
        <div>
          <label>Receiver phone</label>
          <input
            type="text"
            placeholder="Enter Phone Number"
            onChange={(e) => setReceiverPhone(e.target.value)}
          />
        </div>
        {/* ADDRESS */}
        <div className="address-block">
          <div>
            <label>pickup address</label>
            <input
              type="text"
              placeholder="Enter Pickup Address"
              onChange={(e) => setPickupAddress(e.target.value)}
            />
          </div>
          <div>
            <label>Delivery Address</label>
            <input
              type="text"
              placeholder="Enter delivery address"
              onChange={(e) => setDeliveryAddress(e.target.value)}
            />
          </div>
          {/* PACKAGE DETAILS */}

          <div>
            <div>
              <label>Package description</label>
              <textarea
                placeholder="Describe your package"
                onChange={(e) => setPackageDescription(e.target.value)}
              />
            </div>

            <div>
              <label>Weight(kg)</label>
              <input
                type="number"
                placeholder="e.g. 5.5"
                onChange={(e) => setWeight(e.target.value)}
              />
            </div>
            <div>
              <label>Shipping cost(kg)</label>
              <input
                type="number"
                placeholder="e.g. 250"
                onChange={(e) => setShippingCost(e.target.value)}
              />
            </div>
          </div>
        </div>
      </div>

      <button type="submit" onClick={submitHandler}>
        Create Shipment
      </button>
    </div>
  );
};

export default CreateShipment22;
