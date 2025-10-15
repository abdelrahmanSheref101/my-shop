import Image from "next/image";
import { Product } from "@/lib/types";
import { CtaButton } from "@/app/components/Button";
import { getProduct } from "@/lib/productServices";
import QuanttitySelector from "./QuanttitySelector";
import SubmitToCart from "./SubmitToCart";

const Page = async ({ params }: { params: Promise<{ id: string }> }) => {
        const { id } = await params;

        const item = await getProduct({ id: parseInt(id, 10) });

        console.log(item);

        // <CtaButton content="add to cart" styleType="primary" />

        const imgSrc = `${item?.image !== "" ? "" : item?.image}`;

        return (
                <div className="flex">
                        <Image src={imgSrc} alt={`${item?.name}`} width={200} height={200} />
                        <div id="details">
                                <h1 id="prod-name">{item?.name}</h1>
                                <h3 id="prod-price">{item?.price}</h3>
                                <p id="prod-desc-long">{item?.description_long}</p>
                                <SubmitToCart />
                        </div>
                </div>
        );
};

export default Page;
