declare global {
    interface Window {
        mx?: {
            ui: {
                rootElement: HTMLElement;
                getContentForm: () => any;
            };
        }
    }
}

export { };
