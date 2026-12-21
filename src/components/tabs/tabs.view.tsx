import styles from "./tabs.module.css";

export type TabItem = {
  id: string;
  label: string;
  content: React.ReactNode;
};

type TabsViewProps = {
  tabs: TabItem[];
  label: string;
  idPrefix: string;
  selectedIndex: number;
  onSelect: (index: number) => void;
  onKeyDown: (event: React.KeyboardEvent<HTMLButtonElement>) => void;
  setTabRef: (index: number, element: HTMLButtonElement | null) => void;
};

export function TabsView({
  tabs,
  label,
  idPrefix,
  selectedIndex,
  onSelect,
  onKeyDown,
  setTabRef,
}: TabsViewProps) {
  const tabId = (id: string) => `${idPrefix}-tab-${id}`;
  const panelId = (id: string) => `${idPrefix}-panel-${id}`;

  return (
    <div className={styles.tabs}>
      <div role="tablist" aria-label={label} className={styles.tablist}>
        {tabs.map((tab, index) => {
          const isSelected = index === selectedIndex;
          return (
            <button
              key={tab.id}
              ref={(element) => setTabRef(index, element)}
              type="button"
              role="tab"
              id={tabId(tab.id)}
              aria-selected={isSelected}
              aria-controls={panelId(tab.id)}
              // Roving tabindex: only the selected tab is in the Tab order.
              tabIndex={isSelected ? 0 : -1}
              className={`${styles.tab} ${isSelected ? styles.selected : ""}`}
              onClick={() => onSelect(index)}
              onKeyDown={onKeyDown}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      {tabs.map((tab, index) => (
        <div
          key={tab.id}
          role="tabpanel"
          id={panelId(tab.id)}
          aria-labelledby={tabId(tab.id)}
          hidden={index !== selectedIndex}
          tabIndex={0}
          className={styles.panel}
        >
          {tab.content}
        </div>
      ))}
    </div>
  );
}
