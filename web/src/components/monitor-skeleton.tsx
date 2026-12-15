import { LoadingStatus } from "./loading-status";

export function MonitorSkeleton() {
	return (
		<div className="section-panel monitor-skeleton">
			<LoadingStatus>Loading monitor form…</LoadingStatus>
			<div className="skeleton-block" />
			<div className="skeleton-block" />
		</div>
	);
}
