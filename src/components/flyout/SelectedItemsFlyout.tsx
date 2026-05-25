import { useSelectedItemsStore } from '../../store/selected-items.store';
import { downloadSelectedItemsCsv } from '../../utils/downloadSelectedItemsCsv';
import './SelectedItemsFlyout.css';

export function SelectedItemsFlyout() {
  const {
    selectedItems,
    unselectAll,
  } = useSelectedItemsStore();

  if (selectedItems.length === 0) {
    return null;
  }

  return (
    <div className="flyout">
      <p>{selectedItems.length} selected</p>

      <button onClick={unselectAll}>
        Unselect all
      </button>

      <button
        onClick={() =>
          downloadSelectedItemsCsv(selectedItems)
        }
      >
        Download
      </button>
    </div>
  );
}