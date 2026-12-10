import React, { useState } from "react";

const CreateShipment = () => {
  const [shipment, setShipment] = useState({
    senderName: "",
    senderPhone: "",
    receiverName: "",
    receiverPhone: "",
    pickupAddress: "",
    deliveryAddress: "",
    packageDescription: "",
    weight: 0.01,
    shippingCost: 0.01,
    shipmentStatus: "BOOKED",
    paymentStatus: "PAID",
  });


  const handleOnChange = (e)=>{
        const {name,value} = e.target;

        setShipment({
            ...shipment,
            [name] : value
        })
  }

  const handleSubmit= async(e)=>{
    e.preventDefault();

    try {
        const res = await fetch("http://localhost:7788/shipment/create",
            {
                method : 'POST',
                headers : {
                    "Content-Type": "application/json"
                },
                body : JSON.stringify(shipment),
            }
        );
        if(!res.ok){
             alert('shipment not created....')
            throw new Error("some thing went wrong");
        }
         const data = await res.json();
         alert('shipment created....😁😁')
         console.log(data);
         setShipment({});

    } catch (error) {
        console.log(error);
    }
  }
  return (
    <form onSubmit={handleSubmit}>
        <p>Create New Shipment</p>
        <div className="shipment-details">
                <p>shipment detail</p>
            <div>
                <label>Sender Name</label>
                <input
                    type="text"
                    name="senderName"
                    value={shipment.senderName}
                    placeholder="Enter sender name"
                    onChange={handleOnChange}
                    required
                />
            </div>
            <div>
                <label>Sender Phone</label>
                <input
                    type="text"
                    name="senderPhone"
                    value={shipment.senderPhone}
                    onChange = {handleOnChange}
                    placeholder="Enter Phone Number"
                    required
                />
            </div>
            <div>
                <label>Receiver Name</label>
                <input
                    type="text"
                    name="receiverName"
                    value={shipment.receiverName}
                    placeholder="Enter Recevier name"
                    onChange={handleOnChange}
                />
            </div>
            <div>
                <label>Receiver phone</label>
                <input
                    type="text"
                    name="receiverPhone"
                    value ={shipment.receiverPhone}
                    placeholder="Enter Phone Number"
                    onChange={handleOnChange}
                />
            </div>

            {/* address details*/}

            <div className="address-block">
                <div>
                    <label>pickup address</label>
                    <input
                    type="text"
                    name="pickupAddress"
                    value={shipment.pickupAddress}
                    placeholder="Enter Pickup Address"
                    onChange={handleOnChange}
                    />
                </div>
                <div>
                    <label>Delivery Address</label>
                    <input
                    type="text"
                    name="deliveryAddress"
                    value={shipment.deliveryAddress}
                    placeholder="Enter delivery address"
                     onChange={handleOnChange}
                    />
                </div>
            </div>

            
            {/* PACKAGE DETAILS */}

          <div>
            <div>
              <label>Package description</label>
              <textarea
                placeholder="Describe your package"
                name="packageDescription"
                value={shipment.packageDescription}
                onChange={handleOnChange}
              />
            </div>

            <div>
              <label>Weight(kg)</label>
              <input
                type="number"
                name="weight"
                value={shipment.weight}
                min= '0.01'
                step= '0.01'
                placeholder="e.g. 5.5"
                onChange={handleOnChange}
              />
            </div>
            <div>
              <label>Shipping cost(kg)</label>
              <input
                type="number"
                name="shippingCost"
                value={shipment.shippingCost}
                placeholder="e.g. 250"
                onChange={handleOnChange}
              />
            </div>
          </div>

          {/* payemnt status */}

            <div>
                <p>payment & status</p>
                <div>
                    <label>Shipment Status</label>
                    <select name='shipmentStatus'
                    value={shipment.shipmentStatus}
                    onChange= {handleOnChange} >
                        <option value="BOOKED">BOOKED</option>
                        <option value="PICKED_UP">PICKED_UP</option>
                        <option value="IN_TRANSIT">IN_TRANSIT</option>
                        <option value="OUT_FOR_DELIVERY"> OUT_FOR_DELIVERY</option>
                        <option value="DELIVERED">DELIVERED</option>
                        <option value="CANCELLED">CANCELLED</option>
                       
                    </select>
                </div>
                <div>
                    <label>payment Status</label>
                    	
                    <select name='paymentStatus'
                    value={shipment.paymentStatus}
                    onChange= {handleOnChange} >
                        <option value="PENDING">PENDING</option>
                        <option value="PAID">PAID</option>
                        <option value="FAILED">FAILED</option>
                        <option value="REFUNDED"> REFUNDED</option>
                       
                    </select>
                </div>
            </div>


        </div>

        <button type= 'submit'> Create Shipment</button>
    </form>
  );
};

export default CreateShipment;
