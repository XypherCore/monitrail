import { identity } from "../../../shared/identity";

export function LoadingStatus({ children }: { children: string }) {
	return (
		<p className="loading-status" role="status">
			<span className="brand-mark" aria-hidden="true">{identity.monogram}</span>
			{children}
		</p>
	);
}
