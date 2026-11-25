import type { Metadata } from "next";

export const metadata: Metadata = {
 title: 'Pricing Page',
 description: 'Esta en la página de precios de mis servicio',
 keywords: ['Pricing Page', 'Magali', 'información', '...']
};

export default function PricingPage(){
    return (
        <>
           <span className="text-7xl">PricingPage</span>
        </>
    )
}