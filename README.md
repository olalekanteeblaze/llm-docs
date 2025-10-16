# AI Doc Helper

A Chrome extension that intelligently extracts and formats documentation pages for AI/LLM consumption.

![Chrome Extension](https://img.shields.io/badge/Chrome-Extension-green)
![Manifest V3](https://img.shields.io/badge/Manifest-V3-blue)
![License](https://img.shields.io/badge/license-MIT-blue.svg)

## Overview

AI Doc Helper transforms messy documentation pages into clean, structured markdown that's optimized for feeding into AI coding assistants. It intelligently filters out navigation, ads, and clutter while preserving all the important content including code examples, even those hidden in language tabs.

## Features

### 🧠 Smart Content Extraction
- **Intelligent filtering** removes navigation, sidebars, footers, ads, and UI chrome
- **Preserves hidden content** like code examples in language tabs (Python, JavaScript, Ruby, etc.)
- **Content prioritization** scores elements by importance (code blocks, headings, documentation text)
- **Context-aware** uses page URL, title, and metadata to understand relevance

### 🎨 Clean Dark UI
- Minimalist dark theme with sharp, professional design
- Real-time progress indicator showing extraction phases
- Loading progress bar (20% → 40% → 60% → 100%)
- Smooth animations and responsive feedback

### ⚡ Developer-Friendly
- One-click extraction from any documentation page
- Automatic clipboard copy
- Preview modal for reviewing extracted content
- Support for multiple programming languages in tabs

## Installation

### From Source

1. Clone this repository:
   ```bash
   git clone https://github.com/yourusername/ai-doc-helper.git
   cd ai-doc-helper
   ```

2. Open Chrome and navigate to `chrome://extensions/`

3. Enable **Developer mode** (toggle in top-right corner)

4. Click **Load unpacked** and select the `ai-doc-helper` folder

5. Click the extension icon and enter your OpenAI API key

### Requirements

- Chrome 88+ (Manifest V3 support)
- OpenAI API key ([get one here](https://platform.openai.com/api-keys))

## Usage

1. **Navigate to any documentation page** (React docs, MDN, API references, etc.)

2. **Click the extension icon** and click "Enable on This Page"

3. **Click the "EXTRACT DOCS" button** that appears in the bottom-right of the page

4. **Wait for processing** - You'll see a progress indicator showing:
   - Extracting content (20%)
   - Analyzing page context (40%)
   - Sending to AI (60%)
   - Processing complete (100%)

5. **Review and copy** - The formatted content is automatically copied to your clipboard and shown in a preview modal

## Configuration

### API Settings

Open the extension popup to configure:
- **OpenAI API Key**: Your API key (stored in Chrome sync storage)
- **Model**: Choose the model (default: `gpt-4o-mini`)

### Customization

Edit `background.js` to customize:
- AI prompts and instructions
- Token limits
- Output formatting preferences

Replace OpenAI with your own endpoint:
```javascript
// In background.js, modify the fetch URL
const resp = await fetch('http://localhost:11434/api/generate', {
  // Your local LLM configuration
});
```

## How It Works

### Content Extraction Process

1. **Identifies main content** area using smart selectors (main, article, .content, etc.)
2. **Filters out unwanted elements**:
   - Navigation menus and sidebars
   - Ads and social widgets
   - Cookie notices and popups
   - Comments and related articles
3. **Preserves valuable hidden content**:
   - Code examples in language tabs
   - Collapsible sections
   - Accordion panels
4. **Scores content** by importance (code blocks = 6, headings = 5, paragraphs = 4)
5. **Sends to AI** with page context (URL, title, description)
6. **Returns clean markdown** optimized for AI consumption

### Smart Hidden Content Detection

The extension intelligently handles hidden elements:

✅ **Keeps** hidden content with:
- `code`, `example`, `snippet`, `language-*`
- `tab`, `panel`, `collapse`, `accordion`
- Programming language names (python, javascript, ruby, etc.)

❌ **Skips** hidden content with:
- `nav`, `sidebar`, `menu`, `footer`
- `ad`, `banner`, `cookie`, `popup`
- `social`, `comment`, `subscribe`

## Security & Privacy

⚠️ **Important Security Notes:**

1. **API Key Storage**: Your OpenAI API key is stored in Chrome's sync storage. For production use, consider:
   - Using a server-side proxy
   - Implementing OAuth authentication
   - Using environment-specific keys

2. **Permissions**: The extension requests `<all_urls>` for convenience. You can narrow this to specific domains in `manifest.json`

3. **Data Privacy**: Documentation content is sent to OpenAI for processing. Avoid using on pages with sensitive information.

## Development

### Project Structure

```
ai-doc-helper/
├── manifest.json         # Extension manifest (Manifest V3)
├── background.js         # Service worker, handles AI API calls
├── content.js           # Content script, extracts and filters docs
├── popup/
│   ├── popup.html       # Extension popup UI
│   └── popup.js         # Popup logic and settings
├── icons/               # Extension icons
├── README.md
├── CHANGELOG.md
└── LICENSE
```

### Building

No build step required! This is vanilla JavaScript.

To test changes:
1. Make your edits
2. Go to `chrome://extensions/`
3. Click the reload icon on the AI Doc Helper card
4. Refresh any open documentation pages

### Contributing

Contributions are welcome! Please read [CONTRIBUTING.md](CONTRIBUTING.md) for details on our code of conduct and the process for submitting pull requests.

## Roadmap

- [ ] Support for Firefox and Edge
- [ ] Local LLM integration (Ollama, LM Studio)
- [ ] Custom extraction rules per domain
- [ ] Export to multiple formats (PDF, EPUB)
- [ ] Batch processing multiple pages
- [ ] Browser extension settings sync

## Known Limitations

- Requires internet connection for OpenAI API
- Max content size ~150KB (token limits)
- Some dynamic content may not be captured
- Works best on standard documentation sites

## Changelog

See [CHANGELOG.md](CHANGELOG.md) for version history and updates.

## License

MIT License - see [LICENSE](LICENSE) file for details.

## Acknowledgments

- Built with Chrome Extension Manifest V3
- Powered by OpenAI's GPT models
- Inspired by the need for better documentation-to-AI workflows

## Support

- 🐛 [Report bugs](https://github.com/yourusername/ai-doc-helper/issues)
- 💡 [Request features](https://github.com/yourusername/ai-doc-helper/issues)
- 📖 [Documentation](https://github.com/yourusername/ai-doc-helper/wiki)

---

**Made with ❤️ for developers who love AI-assisted coding**
