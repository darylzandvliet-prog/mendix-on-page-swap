import { ReactElement, useEffect, useRef } from "react";
import { OnPageSwapContainerProps } from "../typings/OnPageSwapProps";
import "./ui/OnPageSwap.css";

export function OnPageSwap(props: OnPageSwapContainerProps): ReactElement | null {
    // Stores the last page signature (e.g. "mx-page mx-name-Home")
    const lastPageId = useRef<string | undefined>(undefined);

    useEffect(() => {
        if (!props.enabled || props.enabled.value === false || props.enabled.status === "loading") {
            return;
        }

        let debounceTimer: number | undefined;
        let observer: MutationObserver | undefined;

        /**
         * Safely identifies the current page without relying on unstable APIs.
         * Strategy:
         * 1. Try to find the .mx-page element (standard Mendix structure).
         * 2. Use document.title as a backup.
         * 3. Fallback to timestamp (always triggers) if nothing else works.
         */
        const getCurrentPageId = (): string => {
            // 1. Composite Signature Strategy
            // Collect ALL elements with class .mx-page to avoid latching onto static sidebars/headers.
            const pageNodes = document.querySelectorAll(".mx-page");
            if (pageNodes.length > 0) {
                // Create a sorted signature string e.g., "mx-name-Header|mx-name-Home_Web|mx-name-Sidebar"
                // If the main content changes (Home -> Page1), this string WILL change.
                return Array.from(pageNodes)
                    .map(node => node.className)
                    .sort()
                    .join("|");
            }

            // 2. Try Document Title
            if (document.title) {
                return document.title;
            }

            // 3. Fallback: If we can't identify the page, just return a new ID to force Trigger
            return Date.now().toString();
        };

        const handleMutation = () => {
            if (debounceTimer) {
                clearTimeout(debounceTimer);
            }

            // Wait for silence (500ms)
            debounceTimer = window.setTimeout(() => {
                const currentPageId = getCurrentPageId();

                // Only trigger if the Page ID has changed
                if (currentPageId && currentPageId !== lastPageId.current) {
                    if (props.onSwapAction && props.onSwapAction.canExecute && !props.onSwapAction.isExecuting) {
                        console.log("OnPageSwap: Page changed from [" + lastPageId.current + "] to [" + currentPageId + "]. Triggering Action.");

                        props.onSwapAction.execute();

                        lastPageId.current = currentPageId;
                    }
                }
            }, 500);
        };

        const setupObserver = () => {
            const root = window.mx?.ui?.rootElement;
            if (root) {
                console.log("OnPageSwap: Attaching MutationObserver to rootElement.");
                observer = new MutationObserver(handleMutation);

                observer.observe(root, {
                    childList: true,
                    subtree: true,
                });

                handleMutation();
            } else {
                console.warn("OnPageSwap: mx.ui.rootElement not found. Waiting...");
                setTimeout(setupObserver, 100);
            }
        };

        setupObserver();

        return () => {
            if (debounceTimer) {
                clearTimeout(debounceTimer);
            }
            if (observer) {
                observer.disconnect();
            }
        };
    }, [props.enabled, props.onSwapAction]);

    return null;
}
