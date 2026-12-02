async function loadMediaGallery() {
  const gallery = document.getElementById('mediaGrid');
  const section = document.getElementById('media');
  const response = await fetch('./media-list.json');
  if (!response.ok) throw new Error('无法读取作品列表');
  const works = await response.json();
  const cards = document.createDocumentFragment();
  for (const work of works) {
    const url = work.path.split('/').map(encodeURIComponent).join('/');
    const card = document.createElement('article');
    const title = document.createElement('h3');
    title.textContent = work.title;
    card.append(title);

    if (work.kind === 'image') {
      const image = document.createElement('img');
      image.src = url;
      image.alt = work.title;
      image.loading = 'lazy';
      const link = document.createElement('a');
      link.href = url;
      link.append(image);
      card.append(link);
    } else {
      const player = document.createElement(work.kind === 'audio' ? 'audio' : 'video');
      player.controls = true;
      player.preload = 'none';
      player.setAttribute('aria-label', work.title);
      if (work.kind === 'video') player.playsInline = true;
      player.src = url;
      card.append(player);
    }
    cards.append(card);
  }
  gallery.replaceChildren(cards);
  section.hidden = works.length === 0;
}

loadMediaGallery().catch(error => console.error('加载影音作品失败', error));
