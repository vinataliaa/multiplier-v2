'use strict';

const programmes = {
  'move-with-purpose': {
    title: 'Move with Purpose',
    sector: 'Logistics · Demo',
    status: 'Ongoing',
    image: 'logistics.webp',
    imageAlt: 'Illustrative image of colleagues working in a warehouse',
    deck: 'A sample Queen Bee programme for logistics SMEs, with a preview of the participant registration flow.',
    overview: 'In this example, a logistics industry leader shares how it engages its workforce, reduces waste and puts its capabilities to work for the community.',
    topics: [
      'Peer learning on workforce development and inclusive hiring',
      'A learning visit focused on reducing waste in warehouse operations',
      'An action plan to try one new practice in your business'
    ]
  },
  'build-with-purpose': {
    title: 'Build with Purpose',
    sector: 'Built Environment Edition',
    status: 'Past programme',
    image: 'programmes/build-cohort.webp',
    imageAlt: 'Build with Purpose participants and speakers at NVPC',
    deck: 'Built environment companies shared how they support their people, contribute to communities and make their operations more sustainable.',
    overview: 'NVPC brought together sector leaders and SMEs for three sessions. The series explored how companies can apply Corporate Purpose across their operations and use their industry networks to help others do the same.',
    topics: [
      'Securing a sustainable talent pipeline and building fair workplace practices',
      'Building communities beyond structures through volunteering and sustained partnerships',
      'Greening skylines through more sustainable practices in the built environment'
    ],
    video: {
      title: 'From 2016 to 2026, 10 Years of Company of Good',
      description: 'A related Company of Good film on how businesses embed purpose in their strategy and operations.',
      youtubeId: 'Q8llDgaVmz4',
      poster: 'built.webp',
      url: 'https://www.youtube.com/watch?v=Q8llDgaVmz4',
      action: 'Watch on YouTube'
    },
    photoDescription: 'The People session on building a sustainable talent pipeline. Photos shared by CPG Facilities Management.',
    photos: [
      {
        image: 'programmes/build-cohort.webp',
        alt: 'Group photo of Build with Purpose participants and speakers',
        caption: 'Participants and speakers at the People session of Build with Purpose.'
      },
      {
        image: 'programmes/build-session.webp',
        alt: 'Participants listening to a speaker at the Build with Purpose People session',
        caption: 'Built environment peers hear from industry speakers during the session.'
      },
      {
        image: 'programmes/build-speaker.webp',
        alt: 'A speaker takes questions during the Build with Purpose People session',
        caption: 'A speaker addresses participants on building a sustainable talent pipeline.'
      }
    ],
    resources: [
      {
        title: 'People session recap',
        description: 'Read CPG Facilities Management’s takeaways on developing people and leaders in facilities management.',
        url: 'https://www.linkedin.com/posts/cpg-facilities-management-pte-ltd_cpgfm-facilitiesmanagement-builtwithpurpose-activity-7500473792880840704-GrcJ',
        action: 'Read the recap'
      },
      {
        title: 'Making inclusive places',
        description: 'See how Lendlease uses its expertise in sustainable spaces to support communities.',
        url: 'https://www.thecompanyofgood.sg/stories/making-inclusive-places-and-creating-thriving-communities',
        action: 'Read the story'
      },
      {
        title: 'Fair employment practices',
        description: 'Explore practical guidance for employers from TAFEP, a programme contributor.',
        url: 'https://www.tal.sg/tafep',
        action: 'Explore TAFEP guidance'
      }
    ]
  },
  'grow-with-purpose': {
    title: 'Grow with Purpose',
    sector: 'Wholesale & Retail Edition',
    status: 'Past programme',
    image: 'programmes/grow-uniqlo.webp',
    imageAlt: 'A UNIQLO Singapore speaker presenting to the Grow with Purpose cohort',
    deck: 'Wholesale and retail SMEs learned from industry peers about weaving Corporate Purpose into everyday business decisions.',
    overview: 'Through peer learning and mentorship, wholesale and retail businesses explored how purpose can inform the way they support employees, source products and contribute to society. By Invite Only took part in the programme as it continued developing its own purpose-led practices.',
    topics: [
      'Developing people and supporting an inclusive workforce',
      'Making operations and supply chains more sustainable',
      'Using social innovation to respond to community needs'
    ],
    video: {
      title: 'A Culture Built on People',
      description: 'A related Company of Good film featuring Sheng Siong, a Grow with Purpose contributor, and its approach to investing in people.',
      youtubeId: 'rrf4UCrbkQc',
      poster: 'programmes/grow-sheng-siong.webp',
      url: 'https://www.youtube.com/watch?v=rrf4UCrbkQc',
      action: 'Watch on YouTube'
    },
    photoDescription: 'Two peer-learning sessions from the Wholesale & Retail edition, photographed for NVPC’s FY2025/26 annual report.',
    photos: [
      {
        image: 'programmes/grow-sheng-siong.webp',
        alt: 'Sheng Siong CEO Lim Hock Chee speaking to Grow with Purpose participants',
        caption: 'Sheng Siong CEO Lim Hock Chee shares his approach to building a sustainable workforce.'
      },
      {
        image: 'programmes/grow-uniqlo.webp',
        alt: 'Hwee Lee from UNIQLO Singapore presenting to Grow with Purpose participants',
        caption: 'Hwee Lee, Senior Director of Sustainability at UNIQLO Singapore, shares the RE.UNIQLO initiative.'
      }
    ],
    resources: [
      {
        title: 'Wholesale & Retail cohort',
        description: 'See the partners and topics covered in NVPC’s FY2025/26 annual report.',
        url: 'https://nvpc.org.sg/wp-content/uploads/2026/09/NVPC_Annual-Report-FY2526.pdf#page=26',
        action: 'Read the annual report'
      },
      {
        title: 'A participant in practice',
        description: 'Read about By Invite Only’s approach in NVPC’s programme coverage.',
        url: 'https://nvpc.org.sg/newsroom/2025-1heart-conferment/',
        action: 'Read NVPC’s coverage'
      }
    ]
  },
  'scale-with-purpose': {
    title: 'Scale with Purpose',
    sector: 'Sustainable Manufacturing',
    status: 'Past programme',
    image: 'scale.webp',
    imageAlt: 'Scale with Purpose participants during a learning visit to HP Singapore',
    deck: 'NVPC and HP Singapore helped manufacturing SMEs take practical steps towards more sustainable operations.',
    overview: 'Eight SMEs received structured mentoring and capability building from HP. With support from HP staff, they turned ideas into proofs of concept that could help advance sustainable manufacturing in their businesses.',
    topics: [
      'Learning from HP’s sustainable manufacturing practices',
      'Building capability through structured coaching and mentorship',
      'Developing proofs of concept to apply in participants’ own operations'
    ],
    video: {
      title: 'Scale with Purpose Highlights',
      description: 'Hear from HP Singapore, the NVPC team and SME participants about the programme and what they learned.',
      file: 'programmes/scale-highlights.mp4',
      captions: 'programmes/scale-highlights.vtt',
      poster: 'programmes/scale-video-poster.webp',
      url: 'https://www.linkedin.com/posts/companyofgood_scalewithpurpose-sustainability-smes-activity-7308661129537277952-YfBs',
      action: 'Watch on LinkedIn'
    },
    photos: [
      {
        image: 'scale.webp',
        alt: 'Scale with Purpose participants touring the HP office',
        caption: 'An SME learning visit to HP Singapore, photographed for NVPC’s FY2024/25 annual report.'
      },
      {
        image: 'programmes/scale-workshop.webp',
        alt: 'Participants attending a Scale with Purpose presentation',
        caption: 'A programme session in the Scale with Purpose highlights video.'
      }
    ],
    resources: [
      {
        title: 'Programme factsheet',
        description: 'Read the original Company of Good programme overview.',
        url: 'https://www.linkedin.com/posts/companyofgood_hp-scale-with-purpose-fact-sheet-activity-7221438962219855872-TsG9',
        action: 'Read the factsheet'
      },
      {
        title: 'NVPC programme recap',
        description: 'Read how NVPC and HP Singapore supported SMEs through structured mentorship.',
        url: 'https://nvpc.org.sg/newsroom/city-of-good-summit-2025/',
        action: 'Read NVPC’s recap'
      }
    ]
  }
};

const landing = document.querySelector('#landing');
const detail = document.querySelector('#detail');
const detailTitle = document.querySelector('#detail-title');
const menu = document.querySelector('.menu-toggle');
const siteLinks = document.querySelector('.site-links');
const landingLinks = [...document.querySelectorAll('#landing-links a')];
const programmeLinks = [...document.querySelectorAll('#programme-links a')];
const programmeSections = {
  overview: document.querySelector('#programme-overview'),
  video: document.querySelector('#programme-video'),
  photos: document.querySelector('#programme-photos'),
  resources: document.querySelector('#programme-resources')
};
const videoPlayer = document.querySelector('#video-player');
const gallery = document.querySelector('#gallery');
const signup = document.querySelector('#signup');
const galleryThumbnails = document.querySelector('#gallery-thumbnails');
const fullscreenPhoto = document.querySelector('#expand-photo');

let currentProgramme = null;
let photos = [];
let photoIndex = 0;

function closeMenu() {
  menu.setAttribute('aria-expanded', 'false');
  siteLinks.classList.remove('open');
}

menu.addEventListener('click', () => {
  const isOpen = menu.getAttribute('aria-expanded') === 'true';
  menu.setAttribute('aria-expanded', String(!isOpen));
  siteLinks.classList.toggle('open', !isOpen);
});

siteLinks.addEventListener('click', (event) => {
  if (event.target.closest('a')) closeMenu();
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && siteLinks.classList.contains('open')) {
    closeMenu();
    menu.focus();
  }
});

document.querySelector('.skip').addEventListener('click', (event) => {
  if (detail.hidden) return;
  event.preventDefault();
  detailTitle.focus();
});

document.querySelector('.filters').addEventListener('click', (event) => {
  const filterButton = event.target.closest('button[data-filter]');
  if (!filterButton) return;
  const { filter } = filterButton.dataset;
  for (const button of document.querySelectorAll('[data-filter]')) {
    button.setAttribute('aria-pressed', String(button === filterButton));
  }
  let visible = 0;
  for (const card of document.querySelectorAll('.programme-card')) {
    card.hidden = filter !== 'all' && filter !== card.dataset.status;
    if (!card.hidden) visible += 1;
  }
  document.querySelector('#programme-count').textContent =
    visible === 1 ? '1 programme shown' : visible + ' programmes shown';
});

function element(tag, text, className) {
  const node = document.createElement(tag);
  node.textContent = text;
  if (className) node.className = className;
  return node;
}

function setImage(image, file, alt) {
  image.src = 'assets/' + file;
  image.alt = alt;
}

function demoForm(dialog) {
  const form = dialog.querySelector('form');
  const confirmation = dialog.querySelector('.demo-complete');

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    form.reset();
    form.hidden = true;
    confirmation.hidden = false;
    confirmation.querySelector('h3').focus();
  });

  dialog.addEventListener('close', () => form.reset());

  return () => {
    form.hidden = false;
    confirmation.hidden = true;
    dialog.showModal();
    form.elements.name.focus();
  };
}

const openSignup = demoForm(signup);
const openEnquiry = demoForm(document.querySelector('#queen-bee-enquiry'));
document.querySelector('#open-queen-bee-form').addEventListener('click', openEnquiry);

for (const dialog of document.querySelectorAll('dialog')) {
  dialog.addEventListener('click', (event) => {
    if (event.target.closest('[data-close]')) dialog.close();
  });
}

function clearVideo() {
  videoPlayer.querySelector('video')?.pause();
  videoPlayer.replaceChildren();
}

function playYouTube(video) {
  const player = document.createElement('iframe');
  player.title = video.title;
  player.src = 'https://www.youtube-nocookie.com/embed/' + video.youtubeId + '?autoplay=1&rel=0';
  player.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
  player.allowFullscreen = true;
  videoPlayer.replaceChildren(player);
  player.focus();
}

function renderVideo(video) {
  clearVideo();
  programmeSections.video.hidden = !video;
  if (!video) return;

  document.querySelector('#video-title').textContent = video.title;
  document.querySelector('#video-description').textContent = video.description;
  const link = document.querySelector('#video-link');
  link.href = video.url;
  link.textContent = video.action;

  if (video.file) {
    const player = document.createElement('video');
    player.preload = 'none';
    player.controls = true;
    player.playsInline = true;
    player.poster = 'assets/' + video.poster;
    player.src = 'assets/' + video.file;
    player.setAttribute('aria-label', video.title);
    const captions = document.createElement('track');
    captions.kind = 'captions';
    captions.label = 'English';
    captions.srclang = 'en';
    captions.src = 'assets/' + video.captions;
    player.append(captions);
    videoPlayer.append(player);
    return;
  }

  const preview = element('button', '', 'video-preview');
  preview.type = 'button';
  preview.setAttribute('aria-label', 'Play ' + video.title);
  const poster = document.createElement('img');
  poster.loading = 'lazy';
  setImage(poster, video.poster, '');
  preview.append(poster, element('span', 'Play video', 'play-label'));
  preview.addEventListener('click', () => playYouTube(video));
  videoPlayer.append(preview);
}

function showGalleryPhoto(index) {
  if (!photos.length) return;
  photoIndex = (index + photos.length) % photos.length;
  const photo = photos[photoIndex];
  setImage(document.querySelector('#active-photo'), photo.image, photo.alt);
  document.querySelector('#photo-caption').textContent = photo.caption;
  fullscreenPhoto.setAttribute('aria-label', 'View photo full size. ' + photo.alt);
  for (const [thumbnailIndex, button] of [...galleryThumbnails.children].entries()) {
    button.setAttribute('aria-pressed', String(thumbnailIndex === photoIndex));
  }
}

function renderPhotos(programme) {
  photos = programme.photos || [];
  programmeSections.photos.hidden = !photos.length;
  galleryThumbnails.replaceChildren();
  if (!photos.length) return;

  const description = document.querySelector('#photos-description');
  description.textContent = programme.photoDescription || '';
  description.hidden = !programme.photoDescription;

  document.querySelector('#gallery-controls').hidden = photos.length < 2;
  for (const [index, photo] of photos.entries()) {
    const thumbnail = document.createElement('button');
    thumbnail.type = 'button';
    thumbnail.setAttribute('aria-label', 'Show photo ' + (index + 1) + '. ' + photo.alt);
    const image = document.createElement('img');
    image.loading = 'lazy';
    setImage(image, photo.image, '');
    thumbnail.append(image);
    thumbnail.addEventListener('click', () => showGalleryPhoto(index));
    galleryThumbnails.append(thumbnail);
  }
  showGalleryPhoto(0);
}

fullscreenPhoto.addEventListener('click', () => {
  const photo = photos[photoIndex];
  if (!photo) return;
  setImage(document.querySelector('#gallery-image'), photo.image, photo.alt);
  document.querySelector('#gallery-caption').textContent = photo.caption;
  gallery.showModal();
});

document.querySelector('#previous-photo').addEventListener('click', () => showGalleryPhoto(photoIndex - 1));
document.querySelector('#next-photo').addEventListener('click', () => showGalleryPhoto(photoIndex + 1));

function renderResources(resources = []) {
  programmeSections.resources.hidden = !resources.length;
  const list = document.querySelector('#resource-list');
  list.replaceChildren();
  for (const resource of resources) {
    const card = element('article', '', 'resource-card');
    const link = element('a', resource.action, 'text-link');
    link.href = resource.url;
    card.append(element('h3', resource.title), element('p', resource.description), link);
    list.append(card);
  }
}

function setProgrammeAside(programme, ongoing) {
  const aside = document.querySelector('#programme-aside');
  const content = document.createElement('div');

  if (ongoing) {
    content.append(
      element('h3', 'Join as a participant'),
      element('p', 'This is an illustrative programme. Use the sample form to see how an SME would register its interest.')
    );
    const button = element('button', 'Try participant sign-up', 'button coral');
    button.type = 'button';
    button.setAttribute('aria-haspopup', 'dialog');
    button.addEventListener('click', openSignup);
    aside.replaceChildren(content, button);
    return;
  }

  content.append(
    element('h3', 'Interested in a future run?'),
    element('p', 'Tell us your industry and what you’d like to learn.')
  );
  const link = element('a', 'Ask about future programmes', 'button coral');
  link.href = 'mailto:contact@companyofgood.sg?subject=' +
    encodeURIComponent('Future Queen Bee programmes · ' + programme.title);
  aside.replaceChildren(content, link);
}

function showProgramme(slug) {
  const programme = programmes[slug];
  const ongoing = programme.status === 'Ongoing';
  document.title = programme.title + ' | Company of Good';
  document.querySelector('#breadcrumb-name').textContent = programme.title;
  document.querySelector('#detail-sector').textContent = programme.sector;
  detailTitle.textContent = programme.title;
  document.querySelector('#detail-deck').textContent = programme.deck;
  document.querySelector('#detail-overview').textContent = programme.overview;
  document.querySelector('#coverage-title').textContent = ongoing
    ? 'What participants could learn'
    : 'What the programme covered';
  setImage(document.querySelector('#detail-image'), programme.image, programme.imageAlt);
  const status = document.querySelector('#detail-status');
  status.textContent = programme.status;
  status.classList.toggle('ongoing', ongoing);
  document.querySelector('#detail-topics').replaceChildren(
    ...programme.topics.map((topic) => element('li', topic))
  );

  renderVideo(programme.video);
  renderPhotos(programme);
  renderResources(programme.resources);
  setProgrammeAside(programme, ongoing);
  document.querySelector('#programme-nav').hidden = ongoing;
  for (const link of programmeLinks) {
    const section = link.dataset.section;
    link.href = '#programme/' + slug + '/' + section;
    link.hidden = programmeSections[section].hidden;
  }

  currentProgramme = slug;
  landing.hidden = true;
  detail.hidden = false;
}

function setActiveLink(links, hash) {
  for (const link of links) {
    const active = link.hash === hash;
    link.classList.toggle('selected', active);
    if (active) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  }
}

function route() {
  const hash = window.location.hash;
  const [routeType, slug, section] = hash.slice(1).split('/');
  const nextProgramme = routeType === 'programme' && Object.hasOwn(programmes, slug)
    ? slug
    : null;
  if (currentProgramme && currentProgramme !== nextProgramme) {
    for (const dialog of [gallery, signup]) {
      if (dialog.open) dialog.close();
    }
  }
  if (nextProgramme) {
    if (slug !== currentProgramme) showProgramme(slug);
    const target = Object.hasOwn(programmeSections, section) && programmeSections[section];
    const activeSection = target && !target.hidden ? section : 'overview';
    setActiveLink(programmeLinks, '#programme/' + slug + '/' + activeSection);
    if (target && !target.hidden) {
      target.querySelector('h2').focus({ preventScroll: true });
      target.scrollIntoView({ block: 'start' });
    } else {
      window.scrollTo(0, 0);
      detailTitle.focus({ preventScroll: true });
    }
    return;
  }

  const returning = landing.hidden;
  if (returning) clearVideo();
  currentProgramme = null;
  detail.hidden = true;
  landing.hidden = false;
  document.title = 'Multiply Good | Company of Good';
  const activeSection = landingLinks.some((link) => link.hash === hash) ? hash : '#queen-bee';
  setActiveLink(landingLinks, activeSection);
  if (returning) {
    const destination = document.getElementById(hash.slice(1) || 'programmes');
    destination?.scrollIntoView();
    destination?.querySelector('[tabindex="-1"]')?.focus({ preventScroll: true });
  }
}

document.querySelector('#programme-links').addEventListener('click', (event) => {
  const link = event.target.closest('a');
  if (link?.hash === window.location.hash) {
    event.preventDefault();
    route();
  }
});

window.addEventListener('hashchange', route);
route();
