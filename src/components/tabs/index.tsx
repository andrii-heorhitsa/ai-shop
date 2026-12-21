"use client";

import { useId, useRef, useState } from "react";
import { TabsView, type TabItem } from "./tabs.view";

export type { TabItem };

type TabsProps = {
  tabs: TabItem[];
  label: string;
};

export function Tabs({ tabs, label }: TabsProps) {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const idPrefix = useId();

  function selectAndFocus(index: number) {
    setSelectedIndex(index);
    tabRefs.current[index]?.focus();
  }

  function handleKeyDown(event: React.KeyboardEvent<HTMLButtonElement>) {
    const last = tabs.length - 1;
    const keyToIndex: Record<string, number> = {
      ArrowRight: selectedIndex === last ? 0 : selectedIndex + 1,
      ArrowLeft: selectedIndex === 0 ? last : selectedIndex - 1,
      Home: 0,
      End: last,
    };
    const next = keyToIndex[event.key];
    if (next === undefined) return;

    event.preventDefault();
    selectAndFocus(next);
  }

  return (
    <TabsView
      tabs={tabs}
      label={label}
      idPrefix={idPrefix}
      selectedIndex={selectedIndex}
      onSelect={setSelectedIndex}
      onKeyDown={handleKeyDown}
      setTabRef={(index, element) => {
        tabRefs.current[index] = element;
      }}
    />
  );
}
