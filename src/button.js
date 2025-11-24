// Reusable Button Component
export class Button {
    constructor(text, variant = 'primary') {
        this.text = text;
        this.variant = variant;
    }

    render() {
        return `<button class="btn btn-${this.variant}">${this.text}</button>`;
    }
}
