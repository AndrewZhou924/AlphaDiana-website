export default function initializeHomepage(root: HTMLElement) {
  const controller = new AbortController();
  const timers = new Set<number>();
  const gliders: HTMLElement[] = [];
  const bars: Array<{bar: HTMLElement; move: () => void}> = [];
  const find = <T extends HTMLElement = HTMLElement>(selector: string, within: ParentNode = root) => within.querySelector<T>(selector);
  const all = (selector: string, within: ParentNode = root) => within.querySelectorAll<HTMLElement>(selector);
  const listen = (target: EventTarget, type: string, handler: EventListener, options: AddEventListenerOptions = {}) => {
    target.addEventListener(type, handler, {...options, signal: controller.signal});
  };
  const later = (callback: () => void, delay: number) => {
    const id = window.setTimeout(() => {timers.delete(id); callback();}, delay);
    timers.add(id);
  };

  all('.idiag-card').forEach(card => {
    const nodes = all('.dnode', card);
    const codeId = card.getAttribute('data-sync-code');
    const code = codeId ? find(`#${CSS.escape(codeId)}`) : null;
    function select(node: HTMLElement) {
      card.classList.add('has-selection');
      nodes.forEach(item => {
        item.classList.toggle('is-selected', item === node);
        item.setAttribute('aria-pressed', String(item === node));
      });
      for (const [selector, attribute] of [['.insp-kicker', 'data-kicker'], ['.insp-title', 'data-title'], ['.insp-desc', 'data-desc'], ['.insp-meta', 'data-meta']]) {
        const field = find(selector, card);
        if (field) {
          field.textContent = node.getAttribute(attribute) || '';
          if (selector === '.insp-meta') field.style.display = field.textContent ? 'flex' : 'none';
        }
      }
      const link = find<HTMLAnchorElement>('.insp-link', card);
      if (link) {
        const href = node.getAttribute('data-href');
        link.style.display = href ? 'inline-block' : 'none';
        if (href) {
          link.href = href;
          link.textContent = node.getAttribute('data-href-label') || 'Documentation →';
        }
      }
      const pane = node.getAttribute('data-detail-pane');
      if (pane) all('[data-pane-id]', card).forEach(item => {item.style.display = item.getAttribute('data-pane-id') === pane ? 'block' : 'none';});
      if (code) {
        // Keep the highlighted API example visible after another tab was selected.
        const shell = code.closest('.code-shell');
        const codePane = code.closest<HTMLElement>('[data-pane]');
        const tab = codePane && shell?.querySelector<HTMLElement>(`[data-tab="${CSS.escape(codePane.dataset.pane!)}"]`);
        tab?.click();
        const lines = (node.getAttribute('data-hl-lines') || '').split(',');
        all('.code-line', code).forEach(line => line.classList.toggle('is-hl', lines.includes(line.dataset.line!)));
      }
    }
    nodes.forEach(node => listen(node, 'click', () => {
      select(node);
      all('.darrow', card).forEach(arrow => arrow.classList.add('is-lit'));
      const inspector = find('.insp-body', card);
      if (inspector) {
        inspector.classList.remove('is-animating');
        void inspector.offsetWidth;
        inspector.classList.add('is-animating');
      }
    }));
    const reset = find('.idiag-reset', card);
    if (reset) listen(reset, 'click', () => {
      card.classList.remove('has-selection');
      nodes.forEach(node => {node.classList.remove('is-selected'); node.setAttribute('aria-pressed', 'false');});
      all('.darrow', card).forEach(arrow => arrow.classList.remove('is-lit'));
      if (code) all('.code-line', code).forEach(line => line.classList.remove('is-hl'));
    });
    const initial = find('.dnode[data-default="true"]', card);
    if (initial) select(initial);
  });

  const toastHost = find('#toast-host');
  function toast(message: string) {
    if (!toastHost || controller.signal.aborted) return;
    const item = document.createElement('div');
    item.className = 'toast-item';
    item.textContent = message;
    toastHost.appendChild(item);
    later(() => item.classList.add('is-shown'), 0);
    later(() => {item.classList.remove('is-shown'); later(() => item.remove(), 250);}, 1800);
  }
  function fallbackCopy(text: string) {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.style.cssText = 'position:fixed;opacity:0';
    root.appendChild(textarea);
    try {
      textarea.select();
      if (!document.execCommand('copy')) throw new Error('Clipboard unavailable');
    } finally {textarea.remove();}
  }
  async function copy(text: string, button: HTMLElement, label: string) {
    try {
      if (navigator.clipboard?.writeText) {
        try {await navigator.clipboard.writeText(text);} catch {fallbackCopy(text);}
      } else {fallbackCopy(text);}
      if (controller.signal.aborted) return;
      button.textContent = 'Copied ✓';
      toast(label === 'Copy BibTeX' ? 'Copied BibTeX citation to clipboard' : 'Copied command to clipboard');
    } catch {
      if (controller.signal.aborted) return;
      button.textContent = 'Copy unavailable';
      toast('Copy unavailable. Select and copy the text.');
    }
    later(() => {button.textContent = label;}, 1600);
  }

  const dialog = find<HTMLDialogElement>('#fig-dialog');
  listen(root, 'click', event => {
    if (!(event.target instanceof Element)) return;
    const tab = event.target.closest<HTMLElement>('.code-tab');
    if (tab) {
      const shell = tab.closest('.code-shell');
      if (!shell) return;
      all('.code-tab', shell).forEach(item => {item.classList.toggle('is-active', item === tab); item.setAttribute('aria-pressed', String(item === tab));});
      all('.code-pane', shell).forEach(item => item.classList.toggle('is-active', item.dataset.pane === tab.dataset.tab));
      bars.find(item => item.bar === tab.parentElement)?.move();
      return;
    }
    const button = event.target.closest<HTMLElement>('.copy-btn, [data-copy-text]');
    if (button) {
      const citation = button.getAttribute('data-copy-text');
      const pane = button.closest('.code-shell')?.querySelector<HTMLElement>('.code-pane.is-active');
      if (citation !== null || pane) void copy(citation ?? pane!.innerText, button, citation !== null ? 'Copy BibTeX' : 'Copy');
      return;
    }
    const zoom = event.target.closest<HTMLElement>('.fig-zoom-btn');
    if (zoom && dialog) {
      const source = zoom.querySelector('img');
      const image = find<HTMLImageElement>('#fig-dialog-img');
      const caption = find('#fig-dialog-cap');
      if (source && image && caption) {
        image.src = source.src;
        image.alt = zoom.getAttribute('data-zoom-caption') || source.alt;
        caption.textContent = image.alt;
        dialog.showModal();
        find('#fig-dialog-media')?.scrollTo(0, 0);
      }
    }
  });
  const close = find('#fig-dialog-close');
  if (close && dialog) listen(close, 'click', () => dialog.close());
  if (dialog) listen(dialog, 'click', event => {if (event.target === dialog) dialog.close();});

  all('.code-tabs').forEach(bar => {
    const glider = document.createElement('span');
    glider.className = 'tab-glider';
    glider.setAttribute('aria-hidden', 'true');
    bar.prepend(glider);
    gliders.push(glider);
    const move = () => {
      const active = find('.code-tab.is-active', bar);
      if (active) {
        glider.style.width = `${active.offsetWidth}px`;
        glider.style.height = `${active.offsetHeight}px`;
        glider.style.transform = `translate(${active.offsetLeft}px, ${active.offsetTop}px)`;
      }
    };
    bars.push({bar, move});
    move();
    listen(window, 'resize', move);
  });
  void document.fonts.ready.then(() => {if (!controller.signal.aborted) bars.forEach(item => item.move());});

  const progress = find('#read-progress');
  if (progress) {
    const update = () => {
      const height = document.documentElement.scrollHeight - window.innerHeight;
      progress.style.width = `${height > 0 ? Math.min(100, Math.max(0, window.scrollY / height * 100)) : 0}%`;
    };
    listen(window, 'scroll', update, {passive: true});
    update();
  }
  let observer: IntersectionObserver | undefined;
  if ('IntersectionObserver' in window) {
    observer = new IntersectionObserver(entries => entries.forEach(entry => {
      if (entry.isIntersecting) {entry.target.classList.add('is-visible'); observer!.unobserve(entry.target);}
    }), {threshold: 0.06, rootMargin: '0px 0px -24px 0px'});
    all('.section').forEach(section => {section.classList.add('reveal-ready'); observer!.observe(section);});
  }
  return () => {
    controller.abort();
    observer?.disconnect();
    timers.forEach(id => window.clearTimeout(id));
    gliders.forEach(glider => glider.remove());
    if (dialog?.open) dialog.close();
  };
}
