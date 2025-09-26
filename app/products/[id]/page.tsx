import Image from "next/image";
import { Product } from "@/lib/types";
import { CtaButton } from "@/app/components/Button";
import { useState } from "react";
const Page = async ({ params }: { params: Promise<{ id: string }> }) => {
        const { id } = await params;
        return (
                <div>
                        <div>
                                <Image />
                                <div id="details">
                                        <h1 id="prod-name"></h1>
                                        <h3 id="prod-price"></h3>
                                        <p id="prod-desc-long"></p>

                                        <CtaButton content="add to cart" styleType="primary" />
                                </div>
                        </div>
                </div>
        );
};

function QuanttitySelector() {
        const [quantity, setQuantity] = useState(0);
        return (
                <div className="flex">
                        <p>Quantity: </p>{" "}
                        <CtaButton
                                content="-"
                                styleType="primary"
                                onClick={() => setQuantity(quantity - 1)}
                        />
                </div>
        );
}

export default Page;
