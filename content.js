/**
 * Helper function to safely get className as a string
 * Handles both regular HTML elements and SVG elements
 */
function getElementClassName(el) {
  if (!el || !el.className) return '';
  
  if (typeof el.className === 'string') {
    return el.className;
  } else if (el.className.baseVal !== undefined) {
    // SVG elements have className as SVGAnimatedString
    return el.className.baseVal;
  }
  
  return '';
}

/**
 * Extracts page context and metadata to help AI understand what's important
 */
function extractPageContext() {
  const url = window.location.href;
  const title = document.title;
  const metaDescription = document.querySelector('meta[name="description"]')?.content || '';
  const ogTitle = document.querySelector('meta[property="og:title"]')?.content || '';
  const ogDescription = document.querySelector('meta[property="og:description"]')?.content || '';
  
  return {
    url,
    title,
    description: metaDescription || ogDescription,
    ogTitle: ogTitle || title,
    hostname: window.location.hostname,
    pathname: window.location.pathname
  };
}

/**
 * Check if an element should be excluded from documentation extraction
 */
function shouldExcludeElement(el) {
  if (!el || !el.tagName) return true;
  
  const tag = el.tagName.toLowerCase();
  const role = el.getAttribute('role');
  const id = el.id?.toLowerCase() || '';
  const classNames = getElementClassName(el).toLowerCase();
  
  if (['script', 'style', 'noscript', 'iframe', 'svg'].includes(tag)) return true;
  
  if (tag === 'nav' || role === 'navigation' || role === 'banner' || role === 'complementary') return true;
  const excludePatterns = [
    'nav', 'sidebar', 'menu', 'header', 'footer', 'breadcrumb',
    'advertisement', 'ad-', 'banner', 'cookie', 'popup', 'modal',
    'share', 'social', 'comment', 'related', 'recommended',
    'toolbar', 'pagination', 'subscribe', 'newsletter'
  ];
  
  const fullText = (id + ' ' + classNames).toLowerCase();
  const matchesExcludePattern = excludePatterns.some(pattern => fullText.includes(pattern));
  
  if (matchesExcludePattern) return true;
  let isHidden = false;
  try {
    const style = window.getComputedStyle(el);
    isHidden = style.display === 'none' || style.visibility === 'hidden' || style.opacity === '0';
  } catch (e) {
    return false;
  }
  
  if (isHidden) {
    const keepHiddenPatterns = [
      'code', 'example', 'snippet', 'sample', 'lang', 'language',
      'tab', 'panel', 'content', 'python', 'javascript', 'java', 'ruby',
      'php', 'go', 'rust', 'typescript', 'bash', 'shell', 'curl',
      'toggle', 'collapse', 'expand', 'accordion'
    ];
    
    if (keepHiddenPatterns.some(pattern => fullText.includes(pattern))) {
      return false;
    }
    
    return true;
  }
  
  return false;
}

/**
 * Score content elements by importance for documentation
 */
function scoreElement(el) {
  if (!el || !el.tagName) return 0;
  
  const tag = el.tagName.toLowerCase();
  let score = 0;
  
  if (['article', 'main', 'section'].includes(tag)) score += 3;
  if (['h1', 'h2', 'h3', 'h4', 'h5', 'h6'].includes(tag)) score += 5;
  if (['pre', 'code'].includes(tag)) score += 5;
  if (['p', 'ul', 'ol', 'dl', 'blockquote'].includes(tag)) score += 2;
  
  const classNames = getElementClassName(el).toLowerCase();
  const id = el.id?.toLowerCase() || '';
  const docPatterns = ['doc', 'content', 'article', 'tutorial', 'guide', 'example'];
  
  if (docPatterns.some(p => classNames.includes(p) || id.includes(p))) {
    score += 3;
  }
  
  return score;
}

/**
 * Extract structured documentation content with smart filtering
 */
function extractDocContent() {
  const selectors = [
    'main', 
    'article', 
    '[role="main"]', 
    '.content', 
    '.docs-content',
    '.documentation',
    '#content', 
    '.markdown-body',
    '.doc-content',
    '[class*="documentation"]'
  ];
  
  let mainContainer = null;
  for (const s of selectors) {
    mainContainer = document.querySelector(s);
    if (mainContainer) break;
  }
  if (!mainContainer) mainContainer = document.body;

  const contentParts = [];
  const seenText = new Set();
  
  function extractFromElement(element, depth = 0) {
    if (depth > 50 || shouldExcludeElement(element)) return;
    
    const tag = element.tagName?.toLowerCase();
    
    if (['h1', 'h2', 'h3', 'h4', 'h5', 'h6'].includes(tag)) {
      const text = element.textContent.trim();
      if (text && text.length > 2 && !seenText.has(text)) {
        const level = '#'.repeat(parseInt(tag[1]));
        contentParts.push({ type: 'heading', text: `${level} ${text}`, score: 5 });
        seenText.add(text);
      }
      return;
    }
    
    if (tag === 'pre') {
      const code = element.textContent.trim();
      if (code && code.length > 5 && !seenText.has(code)) {
        const className = getElementClassName(element);
        const langMatch = className.match(/language-(\w+)|lang-(\w+)/);
        const lang = langMatch ? (langMatch[1] || langMatch[2]) : '';
        contentParts.push({ type: 'code', text: `\`\`\`${lang}\n${code}\n\`\`\``, score: 6 });
        seenText.add(code);
      }
      return;
    }
    
    if (tag === 'code' && element.parentElement?.tagName !== 'PRE') {
      const code = element.textContent.trim();
      if (code && !seenText.has(code)) {
        contentParts.push({ type: 'inline-code', text: `\`${code}\``, score: 3 });
        seenText.add(code);
      }
      return;
    }
    
    if (tag === 'p') {
      const text = element.textContent.trim();
      if (text && text.length > 20 && !seenText.has(text)) {
        const score = text.length > 100 ? 4 : 2;
        contentParts.push({ type: 'paragraph', text, score });
        seenText.add(text);
      }
      return;
    }
    
    if (['ul', 'ol'].includes(tag)) {
      const items = Array.from(element.children)
        .filter(li => li.tagName === 'LI')
        .map(li => li.textContent.trim())
        .filter(text => text && text.length > 5);
      
      if (items.length > 0) {
        const listText = items.map(item => `- ${item}`).join('\n');
        if (!seenText.has(listText)) {
          contentParts.push({ type: 'list', text: listText, score: 3 });
          seenText.add(listText);
        }
      }
      return;
    }
    
    if (tag === 'blockquote') {
      const text = element.textContent.trim();
      if (text && text.length > 20 && !seenText.has(text)) {
        contentParts.push({ type: 'blockquote', text: `> ${text}`, score: 3 });
        seenText.add(text);
      }
      return;
    }
    
    if (element.children && element.children.length > 0) {
      Array.from(element.children).forEach(child => {
        extractFromElement(child, depth + 1);
      });
    }
  }
  
  extractFromElement(mainContainer);
  
  contentParts.sort((a, b) => b.score - a.score);
  
  let finalContent = '';
  const maxLength = 100000;
  
  for (const part of contentParts) {
    if (finalContent.length + part.text.length > maxLength) break;
    finalContent += part.text + '\n\n';
  }
  
  if (!finalContent || finalContent.length < 50) {
    finalContent = mainContainer.innerText || document.body.innerText || '';
  }
  
  finalContent = finalContent
    .replace(/\n{3,}/g, '\n\n')
    .trim()
    .slice(0, 150000);
  
  return finalContent;
}

function injectButton() {
  if (document.getElementById('ai-doc-btn')) return;
  
  const btn = document.createElement('button');
  btn.id = 'ai-doc-btn';
  btn.textContent = 'EXTRACT DOCS';
  
  Object.assign(btn.style, {
    position: 'fixed',
    bottom: '24px',
    right: '24px',
    background: '#ffffff',
    color: '#0a0a0a',
    border: '1px solid #ffffff',
    padding: '12px 20px',
    cursor: 'pointer',
    zIndex: 2147483647,
    fontSize: '11px',
    fontWeight: '500',
    fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
    transition: 'all 0.15s ease',
    letterSpacing: '1px',
    textTransform: 'uppercase'
  });
  
  // Hover effect
  btn.addEventListener('mouseenter', () => {
    btn.style.background = '#0a0a0a';
    btn.style.color = '#ffffff';
  });
  
  btn.addEventListener('mouseleave', () => {
    btn.style.background = '#ffffff';
    btn.style.color = '#0a0a0a';
  });
  
  btn.addEventListener('click', sendToAI);
  document.body.appendChild(btn);
  
  if (!document.getElementById('ai-doc-animations')) {
    const style = document.createElement('style');
    style.id = 'ai-doc-animations';
    style.textContent = `
      @keyframes spin {
        to { transform: rotate(360deg); }
      }
    `;
    document.head.appendChild(style);
  }
}

function showTemporaryNotification(text, timeout = 2500, type = 'info') {
  const id = 'ai-doc-helper-toast';
  let el = document.getElementById(id);
  if (!el) {
    el = document.createElement('div');
    el.id = id;
    Object.assign(el.style, {
      position: 'fixed',
      bottom: '90px',
      right: '24px',
      padding: '12px 16px',
      zIndex: 2147483647,
      fontSize: '11px',
      fontWeight: '500',
      fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
      transition: 'opacity 0.15s ease',
      maxWidth: '320px',
      textTransform: 'uppercase',
      letterSpacing: '0.5px'
    });
    document.body.appendChild(el);
  }
  
  // Set colors based on type
  const colors = {
    info: { bg: '#1a1a1a', color: '#ffffff', border: '#2a2a2a' },
    success: { bg: '#0a2a0a', color: '#4ade80', border: '#4ade80' },
    error: { bg: '#2a0a0a', color: '#f87171', border: '#f87171' }
  };
  
  const color = colors[type] || colors.info;
  el.style.background = color.bg;
  el.style.color = color.color;
  el.style.border = `1px solid ${color.border}`;
  el.style.borderLeft = `2px solid ${color.border}`;
  
  el.textContent = text;
  el.style.display = 'block';
  el.style.opacity = '1';
  
  if (timeout > 0) {
    setTimeout(() => {
      el.style.opacity = '0';
      setTimeout(() => { el.style.display = 'none'; }, 150);
    }, timeout);
  }
}

function showLoadingIndicator() {
  const id = 'ai-doc-loading';
  let existing = document.getElementById(id);
  if (existing) return;
  
  const loader = document.createElement('div');
  loader.id = id;
  Object.assign(loader.style, {
    position: 'fixed',
    bottom: '90px',
    right: '24px',
    background: '#1a1a1a',
    color: '#e0e0e0',
    padding: '16px',
    zIndex: 2147483647,
    fontSize: '11px',
    fontWeight: '500',
    fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
    minWidth: '280px',
    border: '1px solid #2a2a2a'
  });
  
  loader.innerHTML = `
    <div style="display: flex; align-items: center; gap: 12px; margin-bottom: 12px;">
      <div style="
        width: 16px;
        height: 16px;
        border: 2px solid #2a2a2a;
        border-top-color: #ffffff;
        border-radius: 50%;
        animation: spin 0.6s linear infinite;
      "></div>
      <div>
        <div style="color: #ffffff; font-weight: 500; margin-bottom: 4px; text-transform: uppercase; letter-spacing: 0.5px; font-size: 11px;">Processing</div>
        <div id="ai-doc-progress" style="color: #888888; font-size: 10px; font-weight: 400;">
          Extracting content
        </div>
      </div>
    </div>
    <div style="
      height: 2px;
      background: #0a0a0a;
      overflow: hidden;
    ">
      <div id="ai-doc-progress-bar" style="
        height: 100%;
        background: #ffffff;
        width: 10%;
        transition: width 0.3s ease;
      "></div>
    </div>
  `;
  
  document.body.appendChild(loader);
}

function updateLoadingProgress(message, progress) {
  const progressText = document.getElementById('ai-doc-progress');
  const progressBar = document.getElementById('ai-doc-progress-bar');
  
  if (progressText) progressText.textContent = message;
  if (progressBar) progressBar.style.width = progress + '%';
}

function hideLoadingIndicator() {
  const loader = document.getElementById('ai-doc-loading');
  if (loader) {
    loader.remove();
  }
}

function sendToAI() {
  showLoadingIndicator();
  updateLoadingProgress('Extracting content', 20);
  
  setTimeout(() => {
    const text = extractDocContent();
    
    if (!text || text.length < 10) {
      hideLoadingIndicator();
      showTemporaryNotification('No documentation content found', 3000, 'error');
      return;
    }
    
    updateLoadingProgress('Analyzing page context', 40);
    const context = extractPageContext();
    
    setTimeout(() => {
      updateLoadingProgress('Sending to AI', 60);
      
      chrome.runtime.sendMessage({ 
        type: 'MAKE_AI_COMPATIBLE', 
        text,
        context 
      }, (response) => {
        if (response?.success) {
          updateLoadingProgress('Processing complete', 100);
          
          setTimeout(() => {
            hideLoadingIndicator();
            
            navigator.clipboard.writeText(response.result).then(() => {
              showTemporaryNotification('Copied to clipboard', 2500, 'success');
              openPreview(response.result);
            }).catch(() => {
              showTemporaryNotification('Content ready', 2500, 'success');
              openPreview(response.result);
            });
          }, 500);
        } else {
          hideLoadingIndicator();
          showTemporaryNotification('Error: ' + (response?.error || 'Unknown'), 4000, 'error');
        }
      });
    }, 300);
  }, 100);
}

function openPreview(text) {
  const id = 'ai-doc-helper-modal';
  let modal = document.getElementById(id);
  if (modal) modal.remove();

  const backdrop = document.createElement('div');
  backdrop.id = id + '-backdrop';
  Object.assign(backdrop.style, {
    position: 'fixed',
    top: '0',
    left: '0',
    right: '0',
    bottom: '0',
    background: 'rgba(0, 0, 0, 0.85)',
    zIndex: 2147483646
  });
  backdrop.onclick = () => {
    modal.remove();
    backdrop.remove();
  };
  
  modal = document.createElement('div');
  modal.id = id;
  Object.assign(modal.style, {
    position: 'fixed',
    top: '50%',
    left: '50%',
    transform: 'translate(-50%, -50%)',
    width: '90%',
    maxWidth: '900px',
    maxHeight: '85vh',
    background: '#1a1a1a',
    color: '#e0e0e0',
    zIndex: 2147483647,
    border: '1px solid #2a2a2a',
    fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
    display: 'flex',
    flexDirection: 'column'
  });

  // Header
  const header = document.createElement('div');
  Object.assign(header.style, {
    padding: '16px 20px',
    borderBottom: '1px solid #2a2a2a',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    background: '#0a0a0a'
  });
  
  const title = document.createElement('div');
  title.textContent = 'AI-COMPATIBLE DOCUMENTATION';
  Object.assign(title.style, {
    fontSize: '11px',
    fontWeight: '500',
    textTransform: 'uppercase',
    letterSpacing: '1px',
    color: '#ffffff'
  });
  
  const buttonGroup = document.createElement('div');
  Object.assign(buttonGroup.style, {
    display: 'flex',
    gap: '8px'
  });
  
  const copyBtn = document.createElement('button');
  copyBtn.textContent = 'COPY';
  Object.assign(copyBtn.style, {
    padding: '8px 16px',
    background: '#ffffff',
    border: '1px solid #ffffff',
    color: '#0a0a0a',
    fontSize: '10px',
    fontWeight: '500',
    cursor: 'pointer',
    transition: 'all 0.15s ease',
    fontFamily: 'inherit',
    textTransform: 'uppercase',
    letterSpacing: '0.5px'
  });
  copyBtn.onmouseenter = () => {
    copyBtn.style.background = '#0a0a0a';
    copyBtn.style.color = '#ffffff';
  };
  copyBtn.onmouseleave = () => {
    copyBtn.style.background = '#ffffff';
    copyBtn.style.color = '#0a0a0a';
  };
  copyBtn.onclick = () => {
    navigator.clipboard.writeText(text);
    const orig = copyBtn.textContent;
    copyBtn.textContent = 'COPIED';
    setTimeout(() => { copyBtn.textContent = orig; }, 2000);
  };

  const closeBtn = document.createElement('button');
  closeBtn.textContent = 'CLOSE';
  Object.assign(closeBtn.style, {
    padding: '8px 16px',
    background: '#0a0a0a',
    border: '1px solid #2a2a2a',
    color: '#ffffff',
    fontSize: '10px',
    fontWeight: '500',
    cursor: 'pointer',
    transition: 'all 0.15s ease',
    fontFamily: 'inherit',
    textTransform: 'uppercase',
    letterSpacing: '0.5px'
  });
  closeBtn.onmouseenter = () => {
    closeBtn.style.background = '#ffffff';
    closeBtn.style.color = '#0a0a0a';
    closeBtn.style.borderColor = '#ffffff';
  };
  closeBtn.onmouseleave = () => {
    closeBtn.style.background = '#0a0a0a';
    closeBtn.style.color = '#ffffff';
    closeBtn.style.borderColor = '#2a2a2a';
  };
  closeBtn.onclick = () => {
    modal.remove();
    backdrop.remove();
  };
  
  buttonGroup.appendChild(copyBtn);
  buttonGroup.appendChild(closeBtn);
  header.appendChild(title);
  header.appendChild(buttonGroup);

  const contentArea = document.createElement('div');
  Object.assign(contentArea.style, {
    padding: '20px',
    overflowY: 'auto',
    flex: '1',
    background: '#0a0a0a'
  });

  const pre = document.createElement('pre');
  pre.textContent = text;
  Object.assign(pre.style, {
    whiteSpace: 'pre-wrap',
    wordBreak: 'break-word',
    background: '#1a1a1a',
    padding: '16px',
    fontSize: '12px',
    lineHeight: '1.7',
    color: '#e0e0e0',
    border: '1px solid #2a2a2a',
    fontFamily: '"SF Mono", "Monaco", "Cascadia Code", "Roboto Mono", monospace',
    margin: '0'
  });

  contentArea.appendChild(pre);
  modal.appendChild(header);
  modal.appendChild(contentArea);
  
  document.body.appendChild(backdrop);
  document.body.appendChild(modal);
}

(function init() {
  try {
    injectButton();
  } catch (err) {
    // Silently fail to avoid interfering with page
  }
})();
