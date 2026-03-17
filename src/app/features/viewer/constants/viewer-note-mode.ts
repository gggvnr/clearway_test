export const ViewerNoteMode = {
  idle: 'idle',
  edit: 'edit',
} as const;

export type ViewerNoteMode = (typeof ViewerNoteMode)[keyof typeof ViewerNoteMode];
