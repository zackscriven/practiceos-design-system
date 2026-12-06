import type * as React from 'react';

export type Layer = 'human' | 'system' | 'foundation';

export interface LogoProps { size?: 'sm' | 'md' | 'lg'; tagline?: boolean; href?: string; kind?: 'lockup' | 'mark' }
export declare function Logo(props: LogoProps): React.ReactElement;
export declare function Mark(props: { size?: number; ground?: 'ink' | 'surface' }): React.ReactElement;

export interface ChipProps { label: string; size?: 'sm' | 'md' | 'lg'; state?: 'idle' | 'open' | 'focused'; title?: string }
export declare function Chip(props: ChipProps): React.ReactElement;

export interface LayerGlyphProps { layer?: Layer; size?: number }
export declare function LayerGlyph(props: LayerGlyphProps): React.ReactElement;

export type IconName = 'tuck' | 'fill' | 'restore' | 'close' | 'copy' | 'check' | 'menu' | 'down' | 'out' | 'search';
export declare function Icon(props: { name: IconName; size?: number; label?: string }): React.ReactElement;

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> { variant?: 'primary' | 'secondary' | 'quiet' | 'human' | 'danger'; size?: 'sm' | 'md' | 'lg'; icon?: IconName }
export declare function Button(props: ButtonProps): React.ReactElement;
export declare function IconButton(props: { icon: IconName; label: string } & React.ButtonHTMLAttributes<HTMLButtonElement>): React.ReactElement;

export interface KickerProps { children?: React.ReactNode; tone?: 'text' | 'signal'; pip?: boolean | string }
export declare function Kicker(props: KickerProps): React.ReactElement;
export declare function Status(props: { tone?: 'live' | 'attention' | 'alert' | 'idle'; children?: React.ReactNode }): React.ReactElement;

export interface FieldProps extends React.InputHTMLAttributes<HTMLInputElement> { label: string; hint?: string; error?: string }
export declare function Field(props: FieldProps): React.ReactElement;

export interface ChoiceGroupProps { legend?: string; name: string; options: string[]; value?: string | null; onChange?: (v: string) => void }
export declare function ChoiceGroup(props: ChoiceGroupProps): React.ReactElement;

export interface WindowProps {
  title: string; layer?: Layer; path?: string; focused?: boolean; id?: string;
  tabs?: string[]; tab?: string; defaultTab?: string; onTab?: (t: string) => void;
  children?: React.ReactNode | ((tab: string) => React.ReactNode); flush?: boolean;
  controls?: boolean; onClose?: () => void; onTuck?: () => void; onFill?: () => void; filled?: boolean;
  draggable?: boolean; resizable?: boolean; lifted?: boolean; style?: React.CSSProperties;
}
export declare function Window(props: WindowProps): React.ReactElement;

export interface TabsProps { tabs: string[]; value: string; onChange: (t: string) => void; idBase?: string }
export declare function Tabs(props: TabsProps): React.ReactElement;
export declare const PRODUCT_TABS: ['Usage', 'Plans', 'How it works'];

export interface DeskWindow { id: string; title: string; stack?: boolean; chip?: string; stackLabel?: string; layer: Layer; path?: string; tabs?: string[]; render: (tab: string) => React.ReactNode; x: number; y: number; w: number; h: number; open?: boolean; z?: number; flush?: boolean }
export declare function useWindows(initial: DeskWindow[], opts?: { minW?: number; minH?: number }): { areaRef: React.RefObject<HTMLDivElement>; wins: DeskWindow[]; focused: string | null; raise: (id: string) => void; windowProps: (w: DeskWindow) => Partial<WindowProps> };

export interface StackItem { id: string; label: string; chip: string; layer?: Layer }
export interface StackProps { items: StackItem[]; openIds?: string[]; focusedId?: string | null; onSelect?: (id: string) => void; label?: string }
export declare function Stack(props: StackProps): React.ReactElement;

export interface LayerBarProps { children?: React.ReactNode; logo?: React.ReactNode }
export declare function LayerBar(props: LayerBarProps): React.ReactElement;
export declare function AccountMenu(props: { initials?: string; email?: string; items?: string[]; onSelect?: (item: string) => void }): React.ReactElement;

export interface MeterProps { label: string; used: number; limit: number; unit?: string }
export declare function Meter(props: MeterProps): React.ReactElement;
export interface PaceMeterProps { meters: MeterProps[]; resetsIn?: string; cooldown?: string; defaultOpen?: boolean; align?: 'left' | 'right' }
export declare function PaceMeter(props: PaceMeterProps): React.ReactElement;

export interface MinutesPart { label: string; sub?: string; value: number; color: string }
export interface MinutesChipProps { parts: MinutesPart[]; onAdd?: () => void; lowAt?: number; defaultOpen?: boolean; align?: 'left' | 'right' }
export declare function MinutesChip(props: MinutesChipProps): React.ReactElement;

export interface CommandLineProps { placeholder?: string; commands?: { cmd: string; hint: string }[]; onRun?: (text: string) => void; inputRef?: React.Ref<HTMLInputElement>; defaultValue?: string }
export declare function CommandLine(props: CommandLineProps): React.ReactElement;

export interface DeskProps { windows: DeskWindow[]; pace?: PaceMeterProps; minutes?: MinutesChipProps; account?: { initials?: string; email?: string; onSelect?: (item: string) => void }; onCommand?: (text: string) => void; footLinks?: (string | { label: string; open?: string; href?: string })[]; emptyText?: string }
export declare function Desk(props: DeskProps): React.ReactElement;
export interface LiveDeskProps { windows: DeskWindow[]; height?: number; minW?: number; minH?: number; ground?: 'window' }
export declare function LiveDesk(props: LiveDeskProps): React.ReactElement;

export interface StatTileProps { label: string; value: string | number; unit?: string; note?: string; tone?: 'signal' }
export declare function StatTile(props: StatTileProps): React.ReactElement;
export declare function StatGrid(props: { stats: StatTileProps[] }): React.ReactElement;

export interface UsageDay { date: string; charged: number; free: number }
export interface UsageChartProps { data: UsageDay[]; unit?: string; height?: number; title?: string; sample?: boolean; compact?: boolean }
export declare function UsageChart(props: UsageChartProps): React.ReactElement;

export interface PlanStripProps { plan?: string; note?: string; cta?: string; onCta?: () => void }
export declare function PlanStrip(props: PlanStripProps): React.ReactElement;

export interface PlanCardProps { name: string; price: string; per?: string; unit?: string; who?: string; points?: string[]; cta?: string; ctaVariant?: ButtonProps['variant']; featured?: boolean; featuredLabel?: string; onCta?: () => void }
export declare function PlanCard(props: PlanCardProps): React.ReactElement;
export declare function Ladder(props: { plans: PlanCardProps[] }): React.ReactElement;

export interface UnitSliderProps { label?: string; steps?: number[]; defaultIndex?: number; unit?: string; price?: (minutes: number) => string; locked?: boolean; lockedText?: string; cta?: string; onCta?: () => void }
export declare function UnitSlider(props: UnitSliderProps): React.ReactElement;

export interface ProductPanelsProps { tab: string; stats: StatTileProps[]; usage: UsageDay[]; plan?: PlanStripProps; pricing?: { headline?: string; sub?: string; slider?: UnitSliderProps; locked?: boolean }; how?: { headline?: string; code?: string; steps?: StepsProps['steps']; docsLabel?: string }; sample?: boolean }
export declare function ProductPanels(props: ProductPanelsProps): React.ReactElement;

export interface CodeBoxProps { label?: string; code: string }
export declare function CodeBox(props: CodeBoxProps): React.ReactElement;

export interface StepsProps { steps: { title: string; body: string }[] }
export declare function Steps(props: StepsProps): React.ReactElement;

export interface ReceiptRow { name: string; detail?: string; amount: string; action?: { label: string; variant?: ButtonProps['variant']; onClick?: () => void } }
export interface ReceiptProps { rows: ReceiptRow[]; total?: { name: string; amount: string } }
export declare function Receipt(props: ReceiptProps): React.ReactElement;
export declare function Box(props: { kicker?: string; children?: React.ReactNode; action?: React.ReactNode }): React.ReactElement;

export interface KeyRowProps { name: string; lastUsed?: string; prefix?: string; last4: string; onRevoke?: () => void }
export declare function KeyRow(props: KeyRowProps): React.ReactElement;
export declare function maskKey(prefix: string, last4: string): string;

export interface MemberRowProps { initials: string; name: string; email: string; role: string; joined: string; lastActive: string }
export declare function MemberRow(props: MemberRowProps): React.ReactElement;

export interface StartHereProps { name?: string; options?: string[]; onBegin?: () => void }
export declare function StartHere(props: StartHereProps): React.ReactElement;

export interface ResourceGridProps { items: { chip: string; label: string; sub?: string; href?: string }[]; size?: 'lg' }
export declare function ResourceGrid(props: ResourceGridProps): React.ReactElement;

export type SiteLink = string | { label: string; href: string }
export interface SiteNavProps { links?: SiteLink[]; current?: string | null; onStart?: () => void; home?: string }
export declare function SiteNav(props: SiteNavProps): React.ReactElement;
export interface SiteHeroProps { kicker?: string; title: string; lede: string; primary?: string; secondary?: string; fine?: string; aside?: string; windows?: DeskWindow[]; stageHeight?: number }
export declare function SiteHero(props: SiteHeroProps): React.ReactElement;
export declare function Section(props: { id?: string; kicker?: string; title?: string; lede?: string; children?: React.ReactNode }): React.ReactElement;
export interface ProofStripProps { items: { label: string; value: string; note?: string }[] }
export declare function ProofStrip(props: ProofStripProps): React.ReactElement;
export interface FaqListProps { items: { q: string; a: string; topic: string }[]; topics?: string[] }
export declare function FaqList(props: FaqListProps): React.ReactElement;
export interface ClosingBandProps { title?: string; lede?: string; cta?: string }
export declare function ClosingBand(props: ClosingBandProps): React.ReactElement;
export interface SiteFooterProps { columns?: Record<string, SiteLink[]>; fine?: string }
export declare function SiteFooter(props: SiteFooterProps): React.ReactElement;
export interface CookieBarProps { onCustomise?: () => void; onReject?: () => void; onAccept?: () => void }
export declare function CookieBar(props: CookieBarProps): React.ReactElement;
export interface NotFoundProps { path?: string; links?: { chip: string; label: string; href?: string }[] }
export declare function NotFound(props: NotFoundProps): React.ReactElement;

declare global { interface Window { PracticeOS: typeof import('./index') & { demo: Record<string, unknown> } } }

/* ---------- app console layer (components/src/app.jsx) ---------- */
export declare const DeskContext: React.Context<{ open: (id: string) => void }>;
/** Inside a Desk window body: `useDesk().open('in-memory')` raises another window. */
export declare function useDesk(): { open: (id: string) => void };
/** The tribute window: credits Adam Robinson and the MoltSets pattern. Human layer, `/desk/in-memory`. */
export declare function InMemory(): JSX.Element;
/** The Resources grid, ending in one quiet "In memory" button. */
export declare function ResourcesBody(): JSX.Element;
/** The demo desk plus the Resources and In memory windows (neither shows in the Stack). */
export declare function consoleWindows(): DeskWindow[];
export declare const TRIBUTE_URL: string;
export interface PlanConfig { status?: string; currency?: string; plans: { id: string; name: string; price: number | 'custom' | null; per?: string; unit?: string; who?: string; points?: string[]; cta?: string; featured?: boolean }[]; addons?: { id: string; label: string; steps: number[] }[] }
/** Turns config/plans.json into `Ladder` / `PlanCard` props. A null price shows as `$XX`. */
export declare function plansFromConfig(cfg: PlanConfig): PlanCardProps[];

export type ReviewState = 'sent' | 'applied' | 'refused';
export interface ReviewCardProps { title: string; meta?: string[]; media?: React.ReactNode; approveLabel?: string; changesLabel?: string; state?: ReviewState; detail?: string; note?: string; busy?: boolean; onApprove?: () => void; onRequestChanges?: () => void }
/** One clip: title, meta row, Approve / Request changes, then a sent, applied or refused status. */
export declare function ReviewCard(props: ReviewCardProps): React.ReactElement;
export interface PickItem { id: string; title: string; meta?: string; state?: string }
export interface PickListProps { items: PickItem[]; makeLabel?: string; dropLabel?: string; empty?: string; onMake?: (id: string) => void; onDrop?: (id: string) => void }
/** Clip ideas, each with Make or Drop. */
export declare function PickList(props: PickListProps): React.ReactElement;
export interface SignInPanelProps { step?: 'email' | 'code'; email?: string; error?: string; busy?: boolean; kicker?: string; invitationNote?: string; onEmail?: (email: string) => void; onCode?: (code: string) => void; onBack?: () => void }
/** Email, then a 6-digit code, with the invitation note. */
export declare function SignInPanel(props: SignInPanelProps): React.ReactElement;
export interface AccountMenuProps { initial?: string; email?: string; client?: string; manageLabel?: string; signOutLabel?: string; onManage?: () => void; onSignOut?: () => void }
export declare function AccountMenu(props: AccountMenuProps): React.ReactElement;
export interface ClientSwitcherProps { clients: { key: string; label: string }[]; value: string; onChange?: (key: string) => void }
/** Renders nothing for fewer than two clients. */
export declare function ClientSwitcher(props: ClientSwitcherProps): React.ReactElement | null;
export interface SetupField { key: string; label: string; kind?: 'text' | 'tick'; placeholder?: string }
export interface SetupStep { title: string; done?: boolean; fields: SetupField[] }
export interface SetupFormProps { steps: SetupStep[]; values?: Record<string, string | boolean>; onChange?: (key: string, value: string | boolean) => void; note?: string; saveLabel?: string; saved?: boolean; onSave?: () => void }
export declare function SetupForm(props: SetupFormProps): React.ReactElement;
