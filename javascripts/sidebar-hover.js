(() => {
  const initialize = () => {
    const desktopHover = window.matchMedia(
      "(min-width: 76.25em) and (hover: hover) and (pointer: fine)",
    );
    const primarySidebar = document.querySelector(".md-sidebar--primary");
    const secondarySidebar = document.querySelector(".md-sidebar--secondary");

    if (!primarySidebar || !secondarySidebar) {
      return;
    }

    const edgeSize = 12;
    const root = document.documentElement;
    const closeSidebars = () => {
      root.classList.remove(
        "md-sidebar-hover--primary",
        "md-sidebar-hover--secondary",
      );
    };

    const pinIcon =
      '<svg xmlns="http://www.w3.org/2000/svg" class="md-sidebar-edge-button__pin" width="18" height="18" viewBox="0 0 1024 1024" fill="currentColor" aria-hidden="true" focusable="false"><path d="M554.62 781.53A51.69 51.69 0 0 1 518 766.31L274.67 523a52.08 52.08 0 0 1 8.93-80.73c57.57-36.75 116-22.37 171.53-1L594.56 301.9l5.07-60.51a36.51 36.51 0 0 1 62.21-22.78l160.53 160.53a36.52 36.52 0 0 1-22.78 62.21l-60.51 5.07-139.43 139.42c21.4 55.52 35.78 114-1 171.54a52.24 52.24 0 0 1-44.07 24.15zM360.55 464.7a94.71 94.71 0 0 0-52.74 15.52 7.14 7.14 0 0 0-3.32 5.31 6.77 6.77 0 0 0 2 5.67l243.29 243.29a6.77 6.77 0 0 0 5.67 2 7.11 7.11 0 0 0 5.3-3.32c25.79-40.39 17-81.89-8.31-144.34a22.47 22.47 0 0 1 4.94-24.35l150.15-150.15A44.05 44.05 0 0 1 735 401.6l42.62-3.6-134.68-134.64-3.57 42.64a44 44 0 0 1-12.72 27.42L476.5 483.6a22.49 22.49 0 0 1-24.35 4.94c-36.32-14.7-65.55-23.84-91.6-23.84z"/><path d="M242 821.49a22.5 22.5 0 0 1-15.91-38.41l170.22-170.24a22.5 22.5 0 1 1 31.82 31.82L257.9 814.9a22.44 22.44 0 0 1-15.9 6.59z"/></svg>';

    const createCollapseIcon = (side) => {
      const points =
        side === "primary" ? "16 15 13 12 16 9" : "14 9 17 12 14 15";
      return `<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><rect x="3" y="3" width="18" height="18" rx="4" ry="4"/><line x1="9" y1="3" x2="9" y2="21"/><polyline points="${points}"/></svg>`;
    };

    const createButton = () => {
      const button = document.createElement("button");
      button.className = "md-sidebar-edge-button";
      button.type = "button";
      return button;
    };

    const addEdgeButton = (sidebar, side, label) => {
      const edgeButton = createButton();
      edgeButton.classList.add(`md-sidebar-edge-button--${side}`);
      let pinned = true;
      let originalTop = null;

      const updatePinnedState = () => {
        if (pinned) {
          if (originalTop) {
            if (originalTop.value) {
              sidebar.style.setProperty(
                "top",
                originalTop.value,
                originalTop.priority,
              );
            } else {
              sidebar.style.removeProperty("top");
            }
            originalTop = null;
          }
        } else {
          const top = sidebar.getBoundingClientRect().top;
          originalTop = {
            value: sidebar.style.getPropertyValue("top"),
            priority: sidebar.style.getPropertyPriority("top"),
          };
          sidebar.style.setProperty("top", `${top}px`, "important");
        }
        root.classList.toggle(`md-sidebar-auto--${side}`, !pinned);
        edgeButton.setAttribute(
          "aria-label",
          `${pinned ? "Recolher" : "Fixar"} ${label} lateral`,
        );
        edgeButton.title = edgeButton.getAttribute("aria-label");
        edgeButton.setAttribute("aria-pressed", String(pinned));
        edgeButton.innerHTML = pinned ? createCollapseIcon(side) : pinIcon;

        if (!pinned) {
          edgeButton.blur();
        }
        root.classList.remove(`md-sidebar-hover--${side}`);
      };

      edgeButton.addEventListener("click", () => {
        pinned = !pinned;
        updatePinnedState();
      });

      sidebar.append(edgeButton);
      updatePinnedState();
    };

    addEdgeButton(
      primarySidebar,
      "primary",
      "navegação",
    );
    addEdgeButton(
      secondarySidebar,
      "secondary",
      "índice",
    );

    document.addEventListener("pointermove", (event) => {
      if (!desktopHover.matches || event.pointerType !== "mouse") {
        closeSidebars();
        return;
      }

      root.classList.toggle(
        "md-sidebar-hover--primary",
        event.clientX <= edgeSize ||
          primarySidebar.contains(event.target),
      );
      root.classList.toggle(
        "md-sidebar-hover--secondary",
        root.clientWidth - event.clientX <= edgeSize ||
          secondarySidebar.contains(event.target),
      );
    });

    document.addEventListener("pointerleave", closeSidebars);
    window.addEventListener("blur", closeSidebars);
    desktopHover.addEventListener("change", closeSidebars);
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initialize, { once: true });
  } else {
    initialize();
  }
})();
