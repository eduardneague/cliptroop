import Link from "next/link";
import { colorForId } from "@/lib/avatar";
import { onFill } from "@/lib/contrast";
import { wordColor } from "@/lib/word-color";
import { ExternalIcon, PlayIcon, ShortsIcon, VideoIcon } from "@/components/ui/icons";
import { domainOf, initialOf, KIND_COLOR, KIND_HINT, KIND_LABEL, pathOf, STATUS_COLOR, STATUS_HINT, STATUS_LABEL, type AffiliateStatus, type DealKind, type LinkedVideo } from "../lib/rules";

/*
 * The small parts the Sponsorships list is drawn with (1.56.0), on the server and in the browser alike: a brand's
 * initial, its status and kind (1.57.0), a link shown as where it goes, a linked video (the team's, or one only on the
 * channel: 1.57.0).
 */

/**
 * The brand's initial in its own colour (where the number is on the shorts list: picking puts a tick box there; not
 * on a company's heading, `pick` false: its tick box goes before it).
 */
export function BrandBadge({ id, name, className = "w-7 h-7 text-[12px]", pick = true }: { id: string; name: string; className?: string; pick?: boolean }) {
  const c = colorForId(id);
  return (
    <span data-row-num={pick ? "" : undefined} className={`${className} rounded-lg flex items-center justify-center font-bold flex-shrink-0 select-none`} style={{ background: c, color: onFill(c) }} aria-hidden>
      {initialOf(name)}
    </span>
  );
}

export function StatusPill({ status }: { status: AffiliateStatus }) {
  const c = STATUS_COLOR[status];
  return (
    <span
      className="inline-flex items-center gap-1.5 rounded-md font-bold whitespace-nowrap text-[10.5px] px-2 py-0.5"
      style={{ color: wordColor(c), background: `color-mix(in srgb, ${c} 14%, rgb(var(--surface)))` }}
      title={STATUS_HINT[status]}
    >
      <span className="w-1.5 h-1.5 rounded-[2px]" style={{ background: c }} aria-hidden />
      {STATUS_LABEL[status]}
    </span>
  );
}

/** What kind of deal (1.57.0): Affiliate, Review, Paid, each in its colour. */
export function KindPill({ kind }: { kind: DealKind }) {
  const c = KIND_COLOR[kind];
  return (
    <span
      className="inline-flex items-center rounded-md font-bold whitespace-nowrap text-[10.5px] px-1.5 py-0.5"
      style={{ color: wordColor(c), background: `color-mix(in srgb, ${c} 14%, rgb(var(--surface)))` }}
      title={KIND_HINT[kind]}
    >
      {KIND_LABEL[kind]}
    </span>
  );
}

/**
 * A link shown as where it goes ("gravastar.com" and, quieter, the rest), opening in a new tab. Short of room, the
 * rest goes first, then the domain gets its "…": the ↗ always stays inside (1.58.0: a long shop name pushed it into
 * the next column).
 */
export function OutLink({ url, label, className = "" }: { url: string; label?: string; className?: string }) {
  const rest = pathOf(url);
  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer nofollow"
      title={url}
      className={`relative z-10 group/link inline-flex items-center gap-1 min-w-0 max-w-full text-[12.5px] hover:underline decoration-ink-faint/60 underline-offset-2 ${className}`}
    >
      {/* The domain whole while the rest gives way; never wider than leaves room for the ↗ (a "…" then). */}
      <span className="font-semibold text-ink truncate flex-shrink-0 max-w-[calc(100%-1rem)]">{label ?? domainOf(url)}</span>
      {!label && rest && <span className="text-ink-faint truncate min-w-0">{rest}</span>}
      <ExternalIcon className="w-3 h-3 flex-shrink-0 text-ink-faint opacity-0 group-hover/link:opacity-100 transition-opacity" aria-hidden />
    </a>
  );
}

/**
 * A linked long video or Short: its number and title, to its page; YouTube beside it once it's out. One only on the
 * channel (1.57.0) opens on YouTube.
 */
export function VideoChip({ video, wide = false }: { video: LinkedVideo; wide?: boolean }) {
  const Icon = video.kind === "short" ? ShortsIcon : VideoIcon;
  if (video.source === "channel")
    return (
      <span className={`relative z-10 inline-flex items-center gap-1 min-w-0 ${wide ? "max-w-full" : "max-w-[min(15rem,100%)]"}`}>
        <a
          href={video.watchUrl ?? undefined}
          target="_blank"
          rel="noopener noreferrer"
          title={`${video.kind === "short" ? "Short" : "Video"} on the channel: ${video.title} (${video.stageLabel})`}
          className="group/yt inline-flex items-center gap-1.5 min-w-0 rounded-md bg-surface-2 hover:bg-line/10 px-2 h-6 text-[11.5px] font-semibold text-ink-soft hover:text-ink transition-colors"
        >
          <Icon className={`w-3.5 h-3.5 flex-shrink-0 ${video.kind === "short" ? "text-short" : "text-long"}`} />
          <span className="truncate">{video.title}</span>
          <ExternalIcon className="w-3 h-3 flex-shrink-0 text-ink-faint group-hover/yt:text-red" aria-hidden />
        </a>
      </span>
    );
  return (
    <span className={`relative z-10 inline-flex items-center gap-1 min-w-0 ${wide ? "max-w-full" : "max-w-[min(15rem,100%)]"}`}>
      <Link
        href={video.kind === "short" ? `/shorts/${video.id}` : `/videos/${video.id}`}
        title={`${video.kind === "short" ? "Short" : "Long video"}${video.number !== null ? ` #${video.number}` : ""}: ${video.title} (${video.stageLabel})`}
        className="inline-flex items-center gap-1.5 min-w-0 rounded-md bg-surface-2 hover:bg-line/10 px-2 h-6 text-[11.5px] font-semibold text-ink-soft hover:text-ink transition-colors"
      >
        <Icon className={`w-3.5 h-3.5 flex-shrink-0 ${video.kind === "short" ? "text-short" : "text-long"}`} />
        {video.number !== null && <span className="font-mono text-[10.5px] text-ink-faint tabular-nums">#{video.number}</span>}
        <span className="truncate">{video.title}</span>
      </Link>
      {video.watchUrl && (
        <a
          href={video.watchUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Watch “${video.title}” on YouTube`}
          title="Watch it on YouTube"
          className="w-6 h-6 flex-shrink-0 rounded-md flex items-center justify-center text-ink-faint hover:text-red hover:bg-red/10 transition-colors"
        >
          <PlayIcon className="w-3 h-3" />
        </a>
      )}
    </span>
  );
}
