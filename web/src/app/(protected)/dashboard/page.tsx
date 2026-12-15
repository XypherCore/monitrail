import Link from "next/link";
import { getCurrentDataAccess, requireUser } from "../../../auth/session";
import { AccountTime } from "../../../components/account-time";
import { MonitorRefresh } from "../../../components/monitor-refresh";
import { MonitorStatus } from "../../../components/monitor-status";
import type { MonitorDto } from "../../../data/access";
import {
	availabilityRequirement,
	formatAvailability,
	formatCoverage,
	formatResponseTime,
} from "../../../monitors/insight-format";

const relativeTime = new Intl.RelativeTimeFormat("en");
const stateGuidance = {
	up: { note: "Latest check passed.", action: "View monitor", anchor: "" },
	down: { note: "", action: "View incident log", anchor: "#incident-log" },
	pending: { note: "Waiting for first check", action: "View monitor", anchor: "" },
	confirming: { note: "A recheck runs in about 60 seconds.", action: "View monitor", anchor: "" },
	paused: { note: "Checks are paused.", action: "Manage monitor", anchor: "#monitor-actions-heading" },
	blocked: { note: "Save a valid address before resuming.", action: "Review URL", anchor: "#monitor-form-heading" },
	unknown: { note: "No recent checks.", action: "View status", anchor: "#check-history" },
} satisfies Record<MonitorDto["status"], { note: string; action: string; anchor: string }>;

function formatLastCheck(checkedAt: Date, now: number) {
	const minutes = Math.max(0, Math.floor((now - checkedAt.getTime()) / 60_000));
	if (minutes < 1) return "Just now";
	if (minutes < 60) return relativeTime.format(-minutes, "minute");
	if (minutes < 1_440)
		return relativeTime.format(-Math.floor(minutes / 60), "hour");
	return relativeTime.format(-Math.floor(minutes / 1_440), "day");
}

export default async function DashboardPage() {
	await requireUser("/dashboard");
	const access = await getCurrentDataAccess();
	const monitors = await access.listMonitorSummaries();
	const now = Date.now();
	return (
		<>
			<MonitorRefresh />
			<div className="page-heading">
				<h1>Dashboard</h1>
			</div>
			<section className="section-panel" aria-labelledby="monitors-heading">
				<div className="panel-heading">
					<h2 id="monitors-heading">
						Monitors <span className="monitor-count" aria-hidden="true">{monitors.length}</span>
					</h2>
					{monitors.length > 0 && (
						<Link className="button button-primary" href="/monitors/new">
							Add monitor
						</Link>
					)}
				</div>
				{monitors.length === 0 ? (
					<div className="empty-state">
						<span className="empty-symbol" aria-hidden="true">
							＋
						</span>
						<h3>No monitors yet</h3>
						<p>Your monitors and their current status will appear here.</p>
						<Link className="button button-primary" href="/monitors/new">
							Add monitor
						</Link>
					</div>
				) : (
					<>
						{monitors.some(({ availability }) => availability.percent === null) && (
							<p className="monitor-availability-note dashboard-availability-note">{availabilityRequirement}</p>
						)}
						<ul className="monitor-list">
							{monitors.map((monitor) => {
								const { note, action, anchor } = stateGuidance[monitor.status];
								return (
									<li className="monitor-row" key={monitor.id}>
										<Link
											className="monitor-row-link"
											href={`/monitors/${monitor.id}${anchor}`}
											prefetch={false}
										>
											<div className="monitor-description">
												<p className="monitor-name">{monitor.name}</p>
												<p className="monitor-url">{monitor.url}</p>
												<span className="monitor-row-status-link">{action}</span>
											</div>
											<div className="monitor-row-state">
												<MonitorStatus status={monitor.status} />
												{note && <span className="monitor-state-note">{note}</span>}
												{monitor.status === "down" && monitor.openIncidentStartedAt && (
													<span className="monitor-state-note">Since <AccountTime value={monitor.openIncidentStartedAt} /></span>
												)}
												<span className="monitor-state-note">
													{monitor.lastCheckedAt ? (
														<>Last checked <AccountTime value={monitor.lastCheckedAt}>{formatLastCheck(monitor.lastCheckedAt, now)}</AccountTime></>
													) : "No checks yet"}
												</span>
											</div>
											<dl className="monitor-row-metrics">
												<div>
													<dt>Availability (24 h)</dt>
													<dd>
														<span className="monitor-row-value">{formatAvailability(monitor.availability.percent)}</span>
														<span className="monitor-row-coverage">
															{formatCoverage(monitor.availability.coverage)} coverage
														</span>
													</dd>
												</div>
												<div>
													<dt>Avg response (24 h)</dt>
													<dd><span className="monitor-row-value">{formatResponseTime(monitor.averageMs)}</span></dd>
												</div>
											</dl>
										</Link>
									</li>
								);
							})}
						</ul>
					</>
				)}
			</section>
		</>
	);
}
