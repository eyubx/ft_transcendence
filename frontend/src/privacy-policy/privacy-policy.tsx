import OrdexLogo from "./ordex-logo";

export default function PrivacyPolicy() {
	return (
		<>
			<header className="mx-auto max-w-4xl">
				<OrdexLogo />
			</header>
			<main className="mx-auto max-w-4xl px-6 py-12">
				<header className="mb-10">
					<h1 className="text-4xl font-bold tracking-tight">Privacy Policy</h1>
					<p className="mt-3 text-muted-foreground">Last updated: 2026-11-24</p>
					<p className="mt-3 text-muted-foreground">Operator: RESTAURANT MANAGER</p>
					<p className="mt-3 text-muted-foreground">Contact: help@ordex.com</p>
				</header>

				<article className="space-y-8">
					<section>
						<h2 className="text-2xl font-semibold mb-3">1. Who is responsible for your information</h2>
						<p className="text-muted-foreground">Ordex is used by <span className="font-bold">RESTAURANT MANAGE</span> to manage restaurant orders and daily operations. That operator is responsible for deciding how personal information is used. Contact <span className="font-bold">help@ordex.com</span> with questions or requests about your information.</p>
					</section>

					<section>
						<h2 className="text-2xl font-semibold mb-3">2. Information the app handles</h2>
						
							<ul className="list-none pl-6 space-y-2 text-muted-foreground">
							<li><span className="font-bold">Restaurant customers:</span> When you place an order, Ordex handles the items and add-ons selected, quantities, order notes, dine-in or takeaway type, table or session reference, order status, timestamps, and order totals. In the current app, the order form does not request your name, email address, phone number, or payment card details. An order may be associated with the table, session, and staff account handling it. Notes you add to an order are visible to restaurant staff and may be kept with the order.</li>

							<li><span className="font-bold">Restaurant staff:</span> Staff accounts may include a name, username, email address, role, and profile photo. The app also handles authentication records, such as password and PIN hashes, account setup tokens, refresh-token records, and account activity used to maintain a session.</li>

							<li><span className="font-bold">Restaurant operations:</span> The app stores operational records such as menu and product details, stock levels and movements, supplier names, orders, payment status and recorded amounts, and sales reports. These records may relate to staff members who create or update them.</li>
							<li><span className="font-bold">Browser and device data:</span> The app uses browser storage for order and session state, and cookies for staff authentication and interface preferences. The hosting environment and external resources loaded by the app may receive ordinary connection information, such as an IP address, browser type, and requested resource. What the operator logs depends on the deployment.</li>
							</ul>

					</section>

					<section>
						<h2 className="text-2xl font-semibold mb-3">3. How information is used</h2>
						<p className="text-muted-foreground ">The operator uses information handled by Ordex to:</p>

						<ul className="list-disc pl-6 text-muted-foreground">
							<li>Receive and manage restaurant orders.</li>
							<li>Display orders to kitchen and cashier staff and update their status.</li>
							<li>Record payments and prepare sales reports.</li>
							<li>Manage staff accounts, roles, and access.</li>
							<li>Manage menus, inventory, and supplier records.</li>
							<li>Send staff account setup emails.</li>
							<li>Maintain the app, troubleshoot errors, and protect accounts and systems.</li>
						</ul>

						<p className="text-muted-foreground">The current app does not use order information for advertising.</p>
					</section>

					<section>
						<h2 className="text-2xl font-semibold mb-3">4. Who may access information</h2>
						<p className="text-muted-foreground">Order and operational information may be available to restaurant staff whose roles require it, such as kitchen, cashier, or manager staff. The operator may also use hosting, database, email-delivery, or maintenance providers to run the app. Those providers should receive access only as needed to provide their services and should be subject to appropriate protections.</p>
					</section>

					<section>
						<h2 className="text-2xl font-semibold mb-3">5. Payments</h2>
						<p className="text-muted-foreground">Ordex records payment-related operational information, such as payment status, amounts, and payment time. The current code does not include a customer card-payment gateway or collect card numbers through the app. Customers should use the payment method provided by the restaurant.</p>
					</section>

					<section>
						<h2 className="text-2xl font-semibold mb-3">6. Storage and retention</h2>
						<p className="text-muted-foreground">Order, payment, and sales records are kept as needed to operate the restaurant, reconcile transactions, address disputes, and meet applicable record-keeping requirements. Staff account information is kept while the account remains active or is otherwise needed for legitimate operational or legal purposes. Technical logs and backups are retained according to the operator’s and hosting provider’s retention schedules. The operator should apply and document retention periods appropriate to its location and business obligations.</p>
					</section>

					<section>
						<h2 className="text-2xl font-semibold mb-3">7. Security</h2>
						<p className="text-muted-foreground">The app hashes staff passwords and PINs and restricts staff features by account role. The operator and its hosting providers are responsible for configuring appropriate protections for the deployed service, database, backups, and network. No online service can guarantee absolute security.</p>
					</section>

					<section>
						<h2 className="text-2xl font-semibold mb-3">8. Your choices and requests</h2>
						<p className="text-muted-foreground">Depending on applicable law, you may have rights to request access to, correction of, or deletion of your personal information, or to object to certain uses. Contact <span className="font-bold">help@ordex.com</span> to make a request. The operator may need to retain some information where required for accounting, security, or legal reasons. Restaurant customers with questions about a particular order should contact the restaurant directly.</p>
					</section>

					<section>
						<h2 className="text-2xl font-semibold mb-3">9. Changes</h2>
						<p className="text-muted-foreground">The operator may update this policy when the app or its data practices change. The current version and its effective date should be made available in the app.</p>
						<p className="text-muted-foreground mt-3">Use of the app is also governed by the{" "}
							<a className="text-primary hover:opacity-80" href="/terms-of-service">
								Terms of Service
							</a>
							.</p>
					</section>
				</article>
			</main>
		</>
	);
}