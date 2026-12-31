// 文件、交匯與節點說明各自捲動，回頂不改變系譜鏡頭或返回紀錄。
(() => {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  function install(host, ...areas) {
    const dock = document.createElement('div');
    dock.className = 'top-dock';
    const button = document.createElement('button');
    button.type = 'button';
    button.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 4h14M5 15l7-7 7 7M12 9v12"/></svg>';
    dock.append(button);
    function updateLabel() {
      const label = host.closest('[lang|="ja"]') ? '先頭へ戻る' : '回到頂端';
      button.setAttribute('aria-label', label);
      button.title = label;
    }
    function sync() {
      const visible = areas.some(area => area.scrollTop > Math.min(260, area.clientHeight * .65));
      if (visible && !dock.isConnected) host.append(dock); // 比較視窗每次開啟會換掉內容
      if (visible === dock.classList.contains('is-up')) return;
      if (visible) updateLabel();
      dock.classList.toggle('is-up', visible);
      dock.inert = !visible;
    }
    button.addEventListener('click', event => {
      event.stopPropagation(); // 避免交匯視窗的按鈕事件重繪整份清單
      for (const area of areas) {
        if (area.scrollTop > 0) area.scrollTo({top:0,behavior:reduce.matches ? 'instant' : 'smooth'});
      }
    });
    for (const area of areas) {
      const target = area === document.scrollingElement ? window : area;
      target.addEventListener('scroll', sync, {passive:true});
    }
    // 切換語言不一定會觸發新的捲動事件。
    new MutationObserver(updateLabel).observe(host, {attributeFilter:['lang']});
    window.addEventListener('resize', sync);
    window.addEventListener('pageshow', sync);
    sync();
  }
  install(document.body, document.scrollingElement);
  const atlas = document.getElementById('atlas');
  if (atlas) {
    // 橫向矮螢幕的捲軸在對話框，其他尺寸在結果清單。
    install(atlas, atlas, document.getElementById('atlasBody'));
    for (const id of ['crossDialog','panel','ypanel']) {
      const area = document.getElementById(id);
      install(area, area);
    }
  }
})();
