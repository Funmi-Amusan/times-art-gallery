export type GridSize = {
  rows: number;
  columns: number;
  cell: number;
};

export function gridForViewport(width: number, height: number): GridSize {
  const cell = width < 768 ? 60 : width < 1024 ? 80 : 100;
  return {
    cell,
    columns: Math.max(1, Math.ceil(width / cell)),
    rows: Math.max(1, Math.ceil(height / cell)),
  };
}
