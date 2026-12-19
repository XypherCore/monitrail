import { identity } from "../../../shared/identity";

export function InviteAccess() {
	const hosted = process.env.APP_URL?.replace(/\/$/, "") === identity.hostedOrigin;

	return (
		<div className="invite-access">
			<p>{hosted ? "Hosted access is invite-only." : "This instance is invite-only."}</p>
			{hosted ? (
				<a href={identity.inviteRequestHref}>Request a code at {identity.inviteContactEmail}</a>
			) : (
				<p>Ask this instance’s maintainer for an invitation code.</p>
			)}
		</div>
	);
}
