/**
 * This file was generated from OnPageSwap.xml
 * WARNING: All changes made to this file will be overwritten
 * @author Mendix Widgets Framework Team
 */
import { CSSProperties } from "react";
import { ActionValue, DynamicValue } from "mendix";

export interface OnPageSwapContainerProps {
    name: string;
    class: string;
    style?: CSSProperties;
    tabIndex?: number;
    onSwapAction?: ActionValue;
    enabled: DynamicValue<boolean>;
}

export interface OnPageSwapPreviewProps {
    /**
     * @deprecated Deprecated since version 9.18.0. Please use class property instead.
     */
    className: string;
    class: string;
    style: string;
    styleObject?: CSSProperties;
    readOnly: boolean;
    renderMode: "design" | "xray" | "structure";
    translate: (text: string) => string;
    onSwapAction: {} | null;
    enabled: string;
}
