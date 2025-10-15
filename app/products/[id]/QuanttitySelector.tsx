"use client";

import { useState } from "react";

function QuanttitySelector() {
        const [quantity, setQuantity] = useState(0);

        return (
                <div className="flex space-x-2">
                        <p>Quantity: </p>
                        <div className="flex space-x-2">
                                <button onClick={() => setQuantity(quantity - 1)}> - </button>{" "}
                                <div>{quantity}</div>
                                <button onClick={() => setQuantity(quantity + 1)}> + </button>
                        </div>
                </div>
        );
}

export default QuanttitySelector;
