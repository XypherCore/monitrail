import Link from "next/link";
import { identity } from "../../../shared/identity";
import { getCurrentUser } from "../auth/session";
import { InviteAccess } from "../components/invite-access";

export default async function Home({
	searchParams,
}: {
	searchParams: Promise<{ account?: string | string[] }>;
}) {
	const deleted = (await searchParams).account === "deleted";
	// Keep the public landing page available during an authentication outage.
	const signedIn = !deleted && Boolean(await getCurrentUser().catch(() => null));
	return (
		<div className="public-page">
			<a className="skip-link" href="#main-content">
				Skip to content
			</a>
			<header className="public-header">
				<Link className="wordmark" href="/">
					<span className="brand-mark" aria-hidden="true">
						{identity.monogram}
					</span>
					{identity.brandName}
				</Link>
			</header>
			<main className="landing-main" id="main-content">
				<div className="landing-copy">
					{deleted && <p role="status">Your account and its data have been deleted.</p>}
					<h1>Website uptime and performance monitoring.</h1>
					<p className="lede">
						Keep your monitors, incident history and public status pages in one
						workspace.
					</p>
					<Link className="button button-primary" href={signedIn ? "/dashboard" : "/login"} prefetch={false}>
						{signedIn ? "Open dashboard" : "Sign in"} <span aria-hidden="true">→</span>
					</Link>
					{!signedIn && process.env.SIGNUP_MODE !== "open" && <InviteAccess />}
				</div>
				<section className="preview-card" aria-labelledby="preview-heading">
					<div className="preview-topline">
						<h2 id="preview-heading">Status preview</h2>
						<span className="quiet-label">Example</span>
					</div>
					<div className="preview-monitor">
						<div>
							<p className="monitor-name">Your website</p>
							<p className="monitor-url">example.com</p>
						</div>
						<span className="status status-up">
							<span className="status-dot" aria-hidden="true" />
							Up
						</span>
					</div>
				</section>
			</main>
			<footer className="public-footer">
				{identity.footerText} · <Link href="/bot">Checker and abuse contact</Link>
			</footer>
		</div>
	);
}
