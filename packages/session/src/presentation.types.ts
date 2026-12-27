export interface IdlePresentation { mode: "idle" }
export interface BoardPresentation { mode: "board"; public: boolean; page?: number; pages?: number }
export interface FilePresentation {
    mode: "file";
    file: string;
    page: number;
    seconds: number;
    playing: boolean;
    changed_at_ms: number;
}
export type PresentationStage = IdlePresentation | BoardPresentation | FilePresentation;
export type PresentationPoint = [number, number];
export type PresentationInk = "neutral" | "blue" | "red" | "green" | "amber" | "purple" | "teal" | "pink" | "orange" | "gray";
export type PresentationTool = "pen" | "highlighter" | "line" | "arrow" | "rectangle" | "ellipse" | "text";
export type PresentationWidgetKind =
    | "shape" | "segment" | "angle" | "ruler" | "compass" | "setSquare" | "protractor" | "fold" | "fan" | "pegs" | "volume" | "solid"
    | "axis" | "fractionAxis" | "decimalAxis" | "jumps" | "ten" | "counters" | "card" | "hundred" | "array" | "times" | "column"
    | "pattern" | "hand" | "tally" | "division" | "blocks" | "abacus" | "table" | "fraction" | "expression" | "food" | "wall"
    | "area" | "symmetry" | "grid" | "mirror" | "overlay" | "coords" | "clock" | "timer" | "balance" | "thermometer" | "jug"
    | "tape" | "sudoku" | "tangram" | "dice" | "chart" | "coin" | "picture" | "note" | "cover" | "book" | "image" | "paper" | "lens" | "name";
export interface PresentationWidget {
    kind: PresentationWidgetKind;
    variant: number;
    /** Numeric parameters specific to the selected activity. */
    params: Record<string, number>;
    /** Text, selected colors or puzzle values keyed by cell. */
    cells: Record<string, string>;
    /** Ready room file UUID for a book, picture or background. */
    file?: string;
}
export interface PresentationAnchor { id: string; page: number }
export interface PresentationAppearance {
    size?: number;
    color?: string;
    fill?: string;
    hatch?: string;
    angle?: number;
    layer?: number;
    font?: number;
    locked?: boolean;
    closed?: boolean;
    anchor?: PresentationAnchor;
}
export interface PresentationMarkBase {
    id: string;
    ink: PresentationInk;
    /** Normalized integer coordinates from 0 to 10000 inclusive. */
    points: PresentationPoint[];
    style?: PresentationAppearance;
}
export interface PresentationDrawing extends PresentationMarkBase {
    tool: PresentationTool;
    text?: string | null;
}
export interface PresentationObject extends PresentationMarkBase {
    tool: "item";
    widget: PresentationWidget;
    text?: null;
}
export type PresentationMark = PresentationDrawing | PresentationObject;
export interface PresentationTarget { surface: string; page: number }
export interface PresentationDraw extends PresentationTarget { action: "draw"; mark: PresentationDrawing }
export interface PresentationUndo extends PresentationTarget { action: "undo"; id: string }
export interface PresentationChange extends PresentationTarget {
    action: "change";
    before: PresentationMark[];
    after: PresentationMark[];
}
export type PresentationEditInput = PresentationDraw | PresentationUndo | PresentationChange;
export type PresentationPointerMode = "finger" | "mouse" | "laser" | "spotlight" | "fade";
export interface PresentationPointer extends PresentationTarget {
    action: "pointer";
    mode: PresentationPointerMode;
    points: PresentationPoint[];
}
export interface PresentationSheet { action: "sheet"; page: number; insert?: PresentationMark[] }
/** Copy a presented PDF or image and its ink to a fresh teacher board sheet. */
export interface PresentationPlace { action: "place"; file: string; page: number; material: PresentationObject }
export interface PresentationPlayback { action: "playback"; file: string; seconds: number; playing: boolean }
export type PresentationControlInput =
    | { action: "board"; public: boolean; ratio?: number }
    | { action: "present"; file: string }
    | { action: "page"; file: string; page: number }
    | { action: "stop" }
    | (PresentationTarget & { action: "clear" })
    | PresentationSheet | PresentationPlace | PresentationPlayback | PresentationPointer | PresentationChange | PresentationDraw;
