export const CHECKBOX_COL_WIDTH = "w-12 min-w-12 max-w-12";

export const ACTIONS_COL_CLASSES =
  "w-[1%] min-w-64 shrink-0 whitespace-nowrap overflow-visible max-md:min-w-48";

export const CELL_PADDING = "px-4 py-4 max-md:px-2 max-md:py-2";

export const alignClasses = {
  start: "text-start",
  center: "text-center",
  end: "text-end",
};

export const alignFlexClasses = {
  start: "justify-start",
  center: "justify-center",
  end: "justify-end",
};

export const tableStyles = {
  root: "w-full",
  scroll: "w-full overflow-x-auto max-md:overflow-x-scroll",
  table:
    "w-full min-w-full table-auto border-collapse bg-bander-card-bg text-sm leading-normal",
  thead: "bg-bander-background rounded-t-2xl font-bold ",
  headerCell:
    "sticky top-0 z-10 border-b-2 border-bander-border-light bg-bander-background-gray font-semibold text-bander-text-secondary transition-colors duration-200",
  headerSortable:
    "cursor-pointer select-none hover:bg-bander-background-secondary",
  bodyRow:
    "border-b border-bander-border-light transition-colors duration-200 hover:bg-bander-background-gray",
  bodyRowSelected: "bg-bander-primary-light",
  bodyRowClickable: "cursor-pointer",
  bodyCell: "text-bander-text-primary align-middle",
  checkbox: "size-4 cursor-pointer accent-primary",
  sortIcon: "inline-flex shrink-0 items-center text-bander-text-tertiary",
  emptyCell: "p-12 text-center",
  emptyState: "text-bander-text-secondary",
  pagination:
    "mt-6 flex items-center justify-center gap-4 border-t border-bander-border-light pt-4",
  pageButton:
    "cursor-pointer rounded-xl border border-bander-border bg-bander-card-bg px-4 py-2 text-sm text-bander-text-primary transition-colors hover:border-primary hover:bg-bander-primary-light hover:text-primary disabled:cursor-not-allowed disabled:opacity-50",
  pageInfo: "text-sm text-bander-text-secondary",
};
