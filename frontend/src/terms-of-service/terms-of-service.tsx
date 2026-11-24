import OrdexLogo from "./ordex-logo";

export default function TermsOfService() {
    return (
        <>
            <header className="mx-auto max-w-4xl">
                <OrdexLogo />
            </header>
            <main className="mx-auto max-w-4xl px-6 py-12">
                <header className="mb-10">
                    <h1 className="text-4xl font-bold tracking-tight">Terms of Service</h1>
                    <p className="mt-3 text-muted-foreground">Last updated: 2026-11-24</p>
                    <p className="mt-3 text-muted-foreground">Operator: RESTAURANT MANAGER</p>
                    <p className="mt-3 text-muted-foreground">Contact: help@ordex.com</p>
                </header>
                <article className="space-y-8">
                    <section>
                        <h2 className="text-2xl font-semibold mb-3">1. About the service</h2>
                        <p className="text-muted-foreground leading-7">Ordex provides tools for restaurant menu browsing, order handling, kitchen and cashier workflows, staff accounts, inventory management, and reporting. The service is operated by <span className="font-bold">RESTAURANT MANAGE</span>.</p>
                        <p className="text-muted-foreground leading-7">These terms apply to customers using the restaurant’s ordering interface and staff using authorized accounts.</p>
                    </section>

                    <section>
                        <h2 className="text-2xl font-semibold mb-3">2. Restaurant orders</h2>
                        <p className="text-muted-foreground leading-7">The app lets you select menu items, quantities, add-ons, and order notes, and submit a dine-in or takeaway order. Submitting an order sends it to the restaurant; it does not by itself guarantee that the restaurant has accepted it. The restaurant confirms availability, preparation, and service.</p>
                        <p className="text-muted-foreground leading-7">Menu items, descriptions, availability, and prices may change. The restaurant will confirm the applicable order total and resolve questions about an order. To change or cancel an order, contact restaurant staff as soon as possible. Cancellations, refunds, and other remedies are subject to the restaurant’s policies and applicable consumer law.</p>
                    </section>

                    <section>
                        <h2 className="text-2xl font-semibold mb-3">3. Food and order notes</h2>
                        <p className="text-muted-foreground leading-7">The restaurant is responsible for preparing and providing the food. Order notes are a way to communicate a request, but they do not guarantee that the kitchen can accommodate it. <span className="font-bold">Do not rely on an order note alone to communicate an allergy or other urgent dietary safety concern. Tell restaurant staff directly and confirm they can accommodate it before ordering.</span></p>
                    </section>

                    <section>
                        <h2 className="text-2xl font-semibold mb-3">4. Payment</h2>
                        <p className="text-muted-foreground leading-7">The app records payment status and amounts for restaurant operations. It does not currently process customer card payments. Pay the restaurant using the method it provides, and contact restaurant staff if you have a question about a charge or recorded payment.</p>
                    </section>

                    <section>
                        <h2 className="text-2xl font-semibold mb-3">5. Customer use</h2>
                        <p className="text-muted-foreground leading-7">You agree to submit accurate order selections and use the app lawfully. Do not misuse the service, interfere with its operation, attempt unauthorized access, or submit harmful or unlawful content.</p>
                    </section>

                    <section>
                        <h2 className="text-2xl font-semibold mb-3">6. Staff accounts</h2>
                        <p className="text-muted-foreground leading-7">Staff accounts are created and managed by the restaurant. Staff must keep their login details and PIN private, use only the access assigned to them, and promptly report suspected unauthorized access to a manager. The restaurant may change, suspend, or remove accounts and permissions when operationally necessary.</p>
                    </section>

                    <section>
                        <h2 className="text-2xl font-semibold mb-3">7. App content and availability</h2>
                        <p className="text-muted-foreground leading-7">The restaurant or its licensors retain rights to the app, its branding, and its content. The app may be temporarily unavailable due to maintenance, network issues, or other operational problems. The operator may update or discontinue features as needed.</p>
                    </section>

                    <section>
                        <h2 className="text-2xl font-semibold mb-3">8. Responsibility and consumer rights</h2>
                        <p className="text-muted-foreground leading-7">The restaurant is responsible for its menu, pricing, food preparation, order acceptance, and service. To the extent permitted by law, the operator is not responsible for losses caused by outages, inaccurate information supplied to the app, or circumstances outside its reasonable control.</p>
                        <p className="text-muted-foreground leading-7">Nothing in these terms removes rights or remedies that cannot be excluded under applicable consumer law.</p>
                    </section>

                    <section>
                        <h2 className="text-2xl font-semibold mb-3">9. Privacy</h2>
                        <p className="text-muted-foreground leading-7">Use of the app is also covered by the {" "}
                            <a className="text-primary  hover:opacity-80"
                                href="/privacy-and-policy"
                            >
                                Privacy Policy
                            </a>
                            
                            . It explains what information the app handles and how the operator uses it.</p>
                    </section>

                    <section>
                        <h2 className="text-2xl font-semibold mb-3">10. Changes and contact</h2>
                        <p className="text-muted-foreground leading-7">The operator may update these terms when the service or applicable requirements change.</p>
                        <p className="text-muted-foreground leading-7">Questions about an order or these terms can be sent to <span className="font-bold">help@ordex.com</span></p>
                    </section>

                </article>
            </main>
        </>
    );
}