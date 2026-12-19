import Link from "next/link";
import { redirect } from "next/navigation";
import { identity } from "../../../../shared/identity";
import { sanitizeNextPath } from "../../auth/redirect";
import { getCurrentUser } from "../../auth/session";
import { InviteAccess } from "../../components/invite-access";
import { LoginButtons } from "../../components/login-buttons";

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ next?: string; error?: string }>;
}) {
  const params = await searchParams;
  const nextPath = sanitizeNextPath(params.next);
  const user = await getCurrentUser().catch(() => null);
  if (user) redirect(nextPath);
  const inviteOnly = process.env.SIGNUP_MODE !== "open";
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
      <main className="login-main" id="main-content">
        <div className="login-card">
          <h1>Sign in to {identity.brandName}</h1>
          <p className="login-description">
            If you already have an account, choose the provider you used before.
            {inviteOnly && " You can sign in without a code."}
          </p>
          <LoginButtons
            nextPath={nextPath}
            initialError={
              params.error === "invite" || params.error === "account_conflict"
                ? params.error
                : params.error
                  ? "oauth"
                  : null
            }
            inviteOnly={inviteOnly}
          />
          {inviteOnly && <InviteAccess />}
        </div>
      </main>
      <footer className="public-footer">{identity.footerText}</footer>
    </div>
  );
}
