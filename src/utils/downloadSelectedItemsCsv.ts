import type { SelectedItem } from '../store/selected-items.store';

export function downloadSelectedItemsCsv(
  items: SelectedItem[],
) {
  const header = 'Name,Description\n';

  const rows = items
    .map(
      (item) =>
        `"${item.name}","${item.description ?? ''}"`,
    )
    .join('\n');

  const csvContent = header + rows;

  const blob = new Blob([csvContent], {
    type: 'text/csv;charset=utf-8;',
  });

  const url = URL.createObjectURL(blob);

  const link = document.createElement('a');

  link.href = url;

  link.download = `${items.length}_items.csv`;

  document.body.append(link);

  link.click();

  link.remove();

  URL.revokeObjectURL(url);
}