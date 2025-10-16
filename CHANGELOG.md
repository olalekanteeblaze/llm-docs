# Changelog

All notable changes to AI Doc Helper will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [2.0.0] - 2025-01-XX

### Added

#### Dark Theme Interface

**Minimalist Popup**
- **Dark color scheme** (#0a0a0a background, #1a1a1a containers, #2a2a2a borders)
- **Sharp edges** - no rounded corners, clean rectangular design
- **Professional typography** using system fonts
- **Enhanced input fields** with white border on focus
- **Clean status notifications** with color coding (green for success, red for error)
- **No emojis** - text-only for professional aesthetic
- **Uppercase labels** with increased letter spacing

**Sharp Floating Button**
- **White on dark** default state (#ffffff background, #0a0a0a text)
- **Inverted on hover** (black background, white text)
- **Sharp rectangular edges** - no border radius
- **Uppercase text** with letter spacing
- **Minimal design** - "EXTRACT DOCS" text only
- **Quick transition** (0.15s) for responsive feel

**Loading Progress Indicator**
- **Dark themed** with #1a1a1a background
- **Real-time progress bar** showing extraction phases:
  1. Extracting content (20%)
  2. Analyzing page context (40%)
  3. Sending to AI (60%)
  4. Processing complete (100%)
- **White progress bar** on dark background (#0a0a0a)
- **Animated spinner** - minimalist spinning border
- **Status messages** update at each step
- **Sharp rectangular design** with 1px borders

**Clean Notifications**
- **Dark background** with colored accents
- **Success**: Dark green background (#0a2a0a) with bright green text (#4ade80)
- **Error**: Dark red background (#2a0a0a) with bright red text (#f87171)
- **Info**: Dark background (#1a1a1a) with white text
- **Uppercase text** for consistency
- **Left border accent** (2px) for visual indicator
- **No animations** - instant show/fade

**Dark Preview Modal**
- **Dark backdrop** (85% black opacity)
- **Dark modal** (#1a1a1a background, #2a2a2a border)
- **Sharp edges** throughout
- **Header** with dark background (#0a0a0a)
- **Two-button layout**: COPY (white) and CLOSE (dark)
- **Button hover states** with inverted colors
- **Monospace code font** on dark background
- **Uppercase labels** and text
- **No emojis** in title or buttons
- **Click outside to close** functionality

#### Smart Content Extraction

**Intelligent Filtering**
Automatically excludes:
- Navigation menus, headers, footers
- Sidebars and complementary content
- Ads, banners, cookie notices
- Social sharing buttons
- Comment sections
- Related articles widgets
- Newsletter signups
- Breadcrumbs and pagination
  
**Content Scoring System**
Prioritizes content by importance:
- **Code blocks**: 6 points (highest)
- **Headings**: 5 points
- **Substantial paragraphs**: 4 points
- **Lists & blockquotes**: 3 points
- **Inline code**: 3 points

**Context-Aware Processing**
Extracts and sends to AI:
- Page URL and hostname
- Page title
- Meta description
- OpenGraph data
- Helps AI understand page topic and relevance

**Enhanced AI Prompt**
- **Clear guidelines** for focusing on core documentation
- **Explicit exclusion rules** for peripheral content
- **Context utilization** for better understanding
- **Increased token limit** (4000) for comprehensive extraction
- **Better output formatting** instructions

### Changed

1. **Professional Dark Interface**
   - Reduces eye strain in low-light environments
   - Clean, minimalist aesthetic
   - Sharp, modern design language
   - Consistent visual style throughout

2. **Clear Visual Feedback**
   - Progress bar shows exactly where processing is
   - Color-coded status messages
   - Always know what's happening

3. **Smarter Extraction**
   - Only captures relevant documentation content
   - Filters out noise and navigation elements
   - Uses page context for better AI understanding
   - Prioritizes the most important information

4. **More Efficient**
   - Less noise means better token efficiency
   - Faster processing with focused content
   - Lower API costs due to reduced token usage
   - Higher quality output from AI

### Technical Details

**Color Palette:**
- Background: #0a0a0a
- Container: #1a1a1a
- Border: #2a2a2a
- Text: #e0e0e0 / #ffffff
- Accent Gray: #888888
- Success: #4ade80
- Error: #f87171

**Typography:**
- Font: System font stack (SF Pro, Inter, Segoe UI)
- Labels: 11px, uppercase, letter-spacing 1px
- Body: 13px
- Code: 12px monospace

**Design Philosophy:**
- No rounded corners (border-radius: 0)
- Sharp rectangular forms
- Minimal animations (0.15s transitions)
- High contrast for readability
- No decorative elements or emojis
- Function over form

---

## [1.0.0] - 2025-01-XX

### Added
- Basic content extraction
- Simple floating button
- OpenAI API integration
- Clipboard copy functionality
