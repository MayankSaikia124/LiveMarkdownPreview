document.addEventListener('DOMContentLoaded', () => {
    const markdownInput = document.getElementById('markdown-input');
    const previewOutput = document.getElementById('preview-output');
    const copyBtn = document.getElementById('copy-btn');
    const pdfBtn = document.getElementById('pdf-btn');

    // Initial default content
    const defaultMarkdown = `# Welcome to Live Markdown Previewer!

This is a real-time Markdown editor.

## Features:
- **Live Preview**: See changes as you type.
- **Sanitized Output**: Safe HTML rendering.
- **Copy HTML**: One-click to copy rendered HTML.
- **Export to PDF**: Save your work as a PDF file.

\`\`\`javascript
function helloWorld() {
  console.log("Hello, Markdown!");
}
\`\`\`

> "Markdown is a lightweight markup language with plain text formatting syntax." - Wikipedia
`;

    markdownInput.value = defaultMarkdown;
    updatePreview();

    // Event listeners
    markdownInput.addEventListener('input', updatePreview);

    copyBtn.addEventListener('click', () => {
        const htmlContent = previewOutput.innerHTML;
        navigator.clipboard.writeText(htmlContent).then(() => {
            const originalText = copyBtn.innerText;
            copyBtn.innerText = 'Copied!';
            setTimeout(() => {
                copyBtn.innerText = originalText;
            }, 2000);
        });
    });

    pdfBtn.addEventListener('click', () => {
        const element = previewOutput;
        const opt = {
            margin:       1,
            filename:     'markdown-preview.pdf',
            image:        { type: 'jpeg', quality: 0.98 },
            html2canvas:  { scale: 2 },
            jsPDF:        { unit: 'in', format: 'letter', orientation: 'portrait' }
        };

        // New Promise-based usage:
        html2pdf().set(opt).from(element).save();
    });

    function updatePreview() {
        const rawValue = markdownInput.value;
        const htmlContent = marked.parse(rawValue);
        const cleanHTML = DOMPurify.sanitize(htmlContent);
        previewOutput.innerHTML = cleanHTML;
    }
});
