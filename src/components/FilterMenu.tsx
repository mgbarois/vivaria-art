import { useLayoutEffect, useId, useRef, useState } from "react";
import { ChevronIcon } from "./icons";
import type { Theme } from "../data/links";

const symbols: Record<Theme | "", string> = {
  "": "M5 3H19Q21 3 21 5V19Q21 21 19 21H5Q3 21 3 19V5Q3 3 5 3ZM3 12H21M10 7.5H14M10 16.5H14",
  Abstract: "M3 9C5 1 17 2 15 11S2 21 3 9ZM9 13C10 4 22 5 21 15S7 22 9 13Z",
  Aquatic: "M3 12Q10 2 18 12Q10 22 3 12ZM18 12L22 7V17ZM8 11h.5",
  Celestial: "M16 5A8 8 0 1 0 20 16A9 9 0 0 1 16 5ZM19 3V9M16 6H22",
  Entomological:
    "M12 10C2 -3 0 9 6 13C1 20 10 23 12 14C14 23 23 20 18 13C24 9 22 -3 12 10ZM12 15V8L9 4M12 8L15 4",
  Animal:
    "M7 15Q12 6 17 15C22 23 15 20 12 20S2 23 7 15ZM4 8a1.6 2.3 0 1 0 .1 0M9 3a1.6 2.5 0 1 0 .1 0M15 3a1.6 2.5 0 1 0 .1 0M20 8a1.6 2.3 0 1 0 .1 0",
  Fungal:
    "M2 13C2 1 22 1 22 13ZM10 13L9 20Q12 22 15 20L14 13M8 10h.5M12 7h.5M16 10h.5",
  Botanical:
    "M5 18C0 6 14 6 20 3C21 14 16 22 5 18ZM3 21L15 10M10 14V10M10 14H15",
  Microbial:
    "M5 8C8 2 17 4 19 10S17 20 11 19 2 14 5 8ZM8 10a2 2 0 1 0 4 0 2 2 0 1 0-4 0M15 14h.5M10 15h.5M6 6 4 4M12 5V2M18 8l2-2M20 13h2M16 19l1 2M8 18l-1 3M4 13H2",
  Geological:
    "M3 9C5 2 17 0 20 7S22 21 14 21 0 16 3 9ZM6 10C8 5 15 4 17 9S18 18 13 18 4 15 6 10ZM10 11C11 9 14 9 14 12S9 15 10 11Z",
  Bacterial:
    "M5 12L12 5A5 5 0 0 1 19 12L12 19A5 5 0 0 1 5 12ZM7 10L4 7M14 17L17 20M10 14h.5M14 9h.5",
};

type Props = {
  label: string;
  all: string;
  options: readonly string[];
  value: string;
  withIcons: boolean;
  onChange: (value: string) => void;
};

export default function FilterMenu({
  label,
  all,
  options,
  value,
  withIcons,
  onChange,
}: Props) {
  const id = useId();
  const trigger = useRef<HTMLButtonElement>(null);
  const [open, setOpen] = useState(false);
  const items = ["", ...options];
  const menu = useRef<HTMLDivElement>(null);
  const [moreBelow, setMoreBelow] = useState(false);

  useLayoutEffect(() => {
    const list = menu.current;
    if (!open || !list) return;
    function update() {
      if (!list) return;
      setMoreBelow(list.scrollHeight - list.scrollTop > list.clientHeight + 1);
    }
    update();
    const observer = new ResizeObserver(update);
    observer.observe(list);
    list.addEventListener("scroll", update);
    return () => {
      observer.disconnect();
      list.removeEventListener("scroll", update);
    };
  }, [open, options.length]);

  function content(item: string) {
    return (
      <>
        {withIcons && (
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d={symbols[item as keyof typeof symbols]} />
          </svg>
        )}
        {item || all}
      </>
    );
  }

  return (
    <div
      className="filter-field"
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
      }}
      onKeyDown={(event) => {
        if (event.key === "Escape" && open) {
          setOpen(false);
          trigger.current?.focus();
        }
      }}
    >
      <span id={id}>{label}</span>
      <button
        className="filter-trigger"
        ref={trigger}
        aria-labelledby={id + " " + id + "-value"}
        aria-expanded={open}
        aria-haspopup="listbox"
        aria-controls={open ? id + "-menu" : undefined}
        onClick={() => setOpen(!open)}
        onKeyDown={(event) => {
          if (["ArrowDown", "ArrowUp"].includes(event.key)) {
            event.preventDefault();
            setOpen(true);
          }
        }}
      >
        <span id={id + "-value"}>{content(value)}</span>
        <ChevronIcon
          className={open ? "size-4 -rotate-90" : "size-4 rotate-90"}
        />
      </button>
      {open && (
        <div className="filter-popup">
          <div
            ref={menu}
            role="listbox"
            id={id + "-menu"}
            aria-labelledby={id}
            className="filter-menu"
          >
            {items.map((item, index) => (
              <button
                key={item}
                role="option"
                aria-selected={value === item}
                tabIndex={-1}
                autoFocus={value === item}
                onMouseDown={(event) => event.preventDefault()}
                onClick={() => {
                  onChange(item);
                  setOpen(false);
                  trigger.current?.focus();
                }}
                onKeyDown={(event) => {
                  const targets: Record<string, number> = {
                    ArrowDown: (index + 1) % items.length,
                    ArrowUp: (index + items.length - 1) % items.length,
                    Home: 0,
                    End: items.length - 1,
                  };
                  const next =
                    targets[event.key] ??
                    (event.key.length === 1 && event.key !== " "
                      ? items.findIndex((option) =>
                          option
                            .toLowerCase()
                            .startsWith(event.key.toLowerCase()),
                        )
                      : -1);
                  if (next >= 0) {
                    event.preventDefault();
                    event.currentTarget.parentElement
                      ?.querySelectorAll("button")
                      [next]?.focus();
                  }
                }}
              >
                {content(item)}
                {value === item && <span aria-hidden="true">✓</span>}
              </button>
            ))}
          </div>
          {moreBelow && (
            <button
              type="button"
              className="filter-more"
              tabIndex={-1}
              onMouseDown={(event) => event.preventDefault()}
              onClick={(event) => {
                const list = menu.current;
                if (!list) return;
                const edge = event.currentTarget.getBoundingClientRect().top;
                const next = Array.from(list.querySelectorAll("button")).find(
                  (option) => option.getBoundingClientRect().bottom > edge,
                );
                list.scrollBy({ top: list.clientHeight * 0.75 });
                next?.focus({ preventScroll: true });
              }}
            >
              {withIcons ? "More themes" : "More options"}
              <ChevronIcon className="size-4 rotate-90" />
            </button>
          )}
        </div>
      )}
    </div>
  );
}
