async function callOpenAI(text, context = {}) {
  const data = await chrome.storage.sync.get(['openai_api_key', 'model']);
  const apiKey = data.openai_api_key;
  const model = data.model || 'gpt-4o-mini';

  if (!apiKey) throw new Error('OpenAI API key not set. Open the extension popup and set it in Settings.');
  const contextInfo = `
Page URL: ${context.url || 'Unknown'}
Page Title: ${context.title || 'Unknown'}
Site: ${context.hostname || 'Unknown'}
Description: ${context.description || 'N/A'}
  `.trim();
  const systemPrompt = `You are an intelligent documentation extractor and formatter for LLM consumption.

Your task is to identify and extract ONLY the most important, core documentation content from the provided text. Use the page context to understand what this documentation is about.

Guidelines:
1. FOCUS ON: Main tutorial/guide content, API documentation, code examples, important explanations, setup instructions, and key concepts
2. EXCLUDE: Navigation menus, site headers/footers, "Related Articles" sections, comments sections, social sharing buttons, ads, cookie notices, newsletter signups, breadcrumbs, and other peripheral content
3. Preserve the hierarchical structure with proper markdown headings (# ## ###)
4. Keep ALL code blocks intact with proper syntax highlighting (use \`\`\`language)
5. Maintain the logical flow and order of the documentation
6. Remove redundant or duplicate content
7. Keep important warnings, notes, and tips
8. Use the URL and page context to determine relevance - if something seems off-topic for the documentation page, exclude it

Output should be clean, well-structured Markdown that an AI coding agent can easily parse and understand.`;

  const userPrompt = `${contextInfo}

---EXTRACTED CONTENT---
${text}

Please extract and format only the core documentation content from above.`;

  const resp = await fetch('https://api.openai.com/v1/chat/completions', {
    method: 'POST',
    headers: {
      'Authorization': 'Bearer ' + apiKey,
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({
      model: model,
      messages: [
        { role: 'system', content: systemPrompt },
        { role: 'user', content: userPrompt }
      ],
      temperature: 0.2,
      max_tokens: 4000
    })
  });

  if (!resp.ok) {
    const txt = await resp.text();
    throw new Error('OpenAI error: ' + resp.status + ' ' + txt);
  }
  const dataJson = await resp.json();
  const content = dataJson?.choices?.[0]?.message?.content;
  if (!content) throw new Error('No content in OpenAI response.');
  return content;
}

chrome.runtime.onMessage.addListener((msg, sender, sendResponse) => {
  if (msg?.type === 'MAKE_AI_COMPATIBLE') {
    (async () => {
      try {
        const result = await callOpenAI(msg.text, msg.context);
        sendResponse({ success: true, result });
      } catch (err) {
        sendResponse({ success: false, error: err.message });
      }
    })();
    return true;
  }
});
