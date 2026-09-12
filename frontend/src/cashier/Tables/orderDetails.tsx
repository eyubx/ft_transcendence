export default function OrderDetails() {
    return (
        <section className="flex flex-row items-center justify-between ml-6 mr-2">
            <div className="flex flex-row items-center justify-start gap-3 ">
                <span className="bg-(--color-background) border border-(--color-background) w-8 h-8 flex 
                    items-center justify-center rounded-lg font-space-mono font-bold text-sm " >2</span>{/*how many order */}
                <div> 
                    <p className="font-geist font-semibold text-base text-[#16232F]">Tagen Bel L7am </p> {/* Name of food */}
                    <p className="font-space-mono font-regular text-xs text-[#5A6A76]">$50.50 each</p> {/*Price */}
                </div>
            </div>
            <p className="font-space-mono font-bold text-base text-[#16232F]">$101.00</p>
        </section>
        
    )
}