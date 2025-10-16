# Contributing to AI Doc Helper

Thank you for your interest in contributing to AI Doc Helper! This document provides guidelines and instructions for contributing.

## Code of Conduct

- Be respectful and inclusive
- Focus on constructive feedback
- Help others learn and grow
- Maintain a welcoming environment

## How to Contribute

### Reporting Bugs

Before creating a bug report:
1. Check if the issue already exists in [Issues](https://github.com/yourusername/ai-doc-helper/issues)
2. Test with the latest version
3. Verify it's reproducible

When creating a bug report, include:
- Chrome version
- Extension version
- Steps to reproduce
- Expected vs actual behavior
- Console errors (if any)
- Example URL where the bug occurs

### Suggesting Features

Feature requests are welcome! Please:
- Check existing feature requests first
- Explain the use case clearly
- Describe the expected behavior
- Consider implementation complexity

### Pull Requests

1. **Fork the repository**
   ```bash
   git clone https://github.com/yourusername/ai-doc-helper.git
   cd ai-doc-helper
   ```

2. **Create a feature branch**
   ```bash
   git checkout -b feature/your-feature-name
   ```

3. **Make your changes**
   - Follow the existing code style
   - Test your changes thoroughly
   - Update documentation if needed

4. **Test the extension**
   - Load the extension in Chrome
   - Test on multiple documentation sites
   - Check browser console for errors
   - Verify UI/UX works as expected

5. **Commit your changes**
   ```bash
   git add .
   git commit -m "feat: add your feature description"
   ```
   
   Use conventional commits:
   - `feat:` for new features
   - `fix:` for bug fixes
   - `docs:` for documentation changes
   - `style:` for formatting changes
   - `refactor:` for code refactoring
   - `test:` for adding tests
   - `chore:` for maintenance tasks

6. **Push to your fork**
   ```bash
   git push origin feature/your-feature-name
   ```

7. **Create a Pull Request**
   - Provide a clear description
   - Reference related issues
   - Include screenshots for UI changes
   - List breaking changes (if any)

## Development Guidelines

### Code Style

- Use **2 spaces** for indentation
- Use **camelCase** for variables and functions
- Use **PascalCase** for classes
- Add **comments** for complex logic
- Keep functions **small and focused**

### File Structure

```
ai-doc-helper/
├── manifest.json      # Extension configuration
├── background.js      # Service worker (API calls)
├── content.js        # Content script (page manipulation)
└── popup/            # Extension popup
    ├── popup.html
    └── popup.js
```

### Content Script (`content.js`)

When modifying content extraction:
- Test on diverse documentation sites (MDN, React Docs, etc.)
- Preserve code examples in all languages
- Avoid breaking existing functionality
- Consider performance impact

### Background Script (`background.js`)

When modifying AI integration:
- Handle API errors gracefully
- Respect token limits
- Provide clear error messages
- Consider rate limiting

### UI/UX (`popup/`)

When modifying the interface:
- Maintain dark theme consistency
- Keep design minimal and sharp
- Ensure accessibility
- Test different screen sizes

## Testing Checklist

Before submitting a PR, verify:

- [ ] Extension loads without errors
- [ ] Works on multiple documentation sites
- [ ] Hidden content (tabs) is extracted
- [ ] Progress indicator shows correctly
- [ ] Clipboard copy works
- [ ] Preview modal displays properly
- [ ] No console errors
- [ ] Code follows project style
- [ ] Documentation is updated

## Testing Sites

Test your changes on these documentation sites:
- [MDN Web Docs](https://developer.mozilla.org/)
- [React Documentation](https://react.dev/)
- [Next.js Documentation](https://nextjs.org/docs)
- [Tailwind CSS](https://tailwindcss.com/docs)
- [Python Docs](https://docs.python.org/)

## Project Goals

Keep these goals in mind when contributing:

1. **Smart Extraction**: Capture relevant content, ignore noise
2. **Language Support**: Handle multiple programming languages
3. **Performance**: Fast extraction, minimal overhead
4. **User Experience**: Clean, intuitive interface
5. **Privacy**: Respect user data and security

## Questions?

- Create an issue for technical questions
- Join discussions in existing issues
- Check the [wiki](https://github.com/yourusername/ai-doc-helper/wiki) for documentation

## Recognition

Contributors will be:
- Listed in CHANGELOG.md
- Credited in release notes
- Mentioned in the README (for significant contributions)

## License

By contributing, you agree that your contributions will be licensed under the MIT License.

---

Thank you for helping make AI Doc Helper better! 🎉

