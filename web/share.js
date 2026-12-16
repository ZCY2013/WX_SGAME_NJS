for (const button of document.querySelectorAll('button.share')) {
  const link = button.parentElement.querySelector('a');
  const title = link.querySelector('h2')?.textContent || '小小游乐场';
  const label = button.textContent;
  let reset;
  button.addEventListener('click', async () => {
    const url = link.href;
    if (navigator.share) {
      try {
        await navigator.share({ title, url });
        return;
      } catch (error) {
        if (error.name === 'AbortError') return;
      }
    }
    try {
      await navigator.clipboard.writeText(url);
      button.textContent = '链接已复制';
      clearTimeout(reset);
      reset = setTimeout(() => { button.textContent = label; }, 2000);
    } catch {
      window.prompt('复制链接后即可转发', url);
    }
  });
}
