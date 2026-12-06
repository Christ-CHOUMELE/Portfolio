/* ============================================================================
   LOGIQUE APPLICATIVE — PROJETS, COMPÉTENCES, SPA, SCROLL HYBRIDE & MODALES
   ============================================================================ */

const TAB_ORDER = ['home', 'about', 'projects', 'skills', 'contact'];
let currentTab = 'home';
let currentProjectFilter = 'all';
let scrollCooldown = false;

/* ============================================================================
   1. PARTIE PROJETS — RENDU & FILTRAGE
   ============================================================================ */
function renderProjects(projectsList = MY_PROJECTS) {
    const container = document.getElementById('projects-grid');
    if (!container) return;

    if (projectsList.length === 0) {
        container.innerHTML = `<div class="col-span-full text-center py-12 text-slate-400 font-mono text-sm">Aucun projet dans cette catégorie pour le moment.</div>`;
        return;
    }

    container.innerHTML = projectsList.map(project => {
        const githubBtnHTML = project.githubAvailable
            ? `<a href="${project.githubUrl}" target="_blank" rel="noopener noreferrer" class="w-full py-2 px-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold flex items-center justify-center gap-2 transition-colors">
                <i class="fa-brands fa-github text-sm"></i> Code GitHub
               </a>`
            : `<button type="button" onclick="alert('Le code source de ce projet sera bientôt disponible sur GitHub !')" class="w-full py-2 px-3 rounded-xl bg-slate-800/60 text-slate-400 text-xs font-medium flex items-center justify-center gap-2 border border-slate-700/50 hover:text-slate-200 transition-colors cursor-pointer">
                <i class="fa-solid fa-clock text-amber-400"></i> Code bientôt disponible
               </button>`;

        return `
            <div class="bg-[#111726] border border-slate-800 rounded-2xl overflow-hidden hover:border-indigo-500/50 transition-all group flex flex-col justify-between">
                <div>
                    <div onclick="openImageModal('${project.image}', '${project.title.replace(/'/g, "\\'")}')" class="relative h-48 bg-slate-900 overflow-hidden border-b border-slate-800 cursor-zoom-in group/img">
                        <img src="${project.image}" alt="${project.title}" class="w-full h-full object-cover group-hover/img:scale-105 transition-transform duration-300" onerror="this.onerror=null; this.parentNode.innerHTML='<div class=\\'w-full h-full flex flex-col items-center justify-center bg-indigo-950/30 text-indigo-400 font-mono text-xs gap-2\\'><i class=\\'fa-solid fa-expand text-xl opacity-70\\'></i><i class=\\'fa-solid fa-code text-3xl\\'></i><span>Cliquez pour agrandir</span></div>';">
                        <span class="absolute top-3 right-3 px-2.5 py-1 rounded-full ${project.badgeColor} text-white text-[10px] font-bold tracking-wide shadow-sm">${project.badgeText || project.category}</span>
                    </div>

                    <div class="p-5 space-y-3">
                        <h3 class="text-lg font-bold text-white group-hover:text-indigo-400 transition-colors">${project.title}</h3>
                        <p class="text-xs text-slate-400 leading-relaxed">${project.shortDesc}</p>
                        
                        <div class="flex flex-wrap gap-1.5 pt-1">
                            ${project.tech.map(t => `<span class="px-2 py-0.5 rounded-md bg-slate-800 text-slate-300 font-mono text-[11px]">${t}</span>`).join('')}
                        </div>
                    </div>
                </div>

                <div class="p-5 pt-0 space-y-2">
                    <button type="button" onclick="openProjectDetails(${project.id})" class="w-full py-2 px-3 rounded-xl bg-indigo-600/20 hover:bg-indigo-600/30 text-indigo-300 border border-indigo-500/30 text-xs font-semibold flex items-center justify-center gap-2 transition-colors cursor-pointer">
                        <i class="fa-solid fa-circle-info"></i> Détails du projet
                    </button>
                    ${githubBtnHTML}
                </div>
            </div>
        `;
    }).join('');
}

function filterProjects(category) {
    currentProjectFilter = category;

    document.querySelectorAll('.project-filter-btn').forEach(btn => {
        if (btn.getAttribute('data-filter') === category) {
            btn.className = "project-filter-btn px-3.5 py-1.5 rounded-xl text-xs font-semibold bg-indigo-600 text-white border border-indigo-500 shadow-md transition-all cursor-pointer";
        } else {
            btn.className = "project-filter-btn px-3.5 py-1.5 rounded-xl text-xs font-semibold bg-[#111726] text-slate-400 border border-slate-800 hover:text-white hover:border-indigo-500 transition-all cursor-pointer";
        }
    });

    const filteredList = category === 'all'
        ? MY_PROJECTS
        : MY_PROJECTS.filter(project => project.category === category);

    renderProjects(filteredList);
}

/* ============================================================================
   2. PARTIE COMPÉTENCES — RENDU
   ============================================================================ */
function renderSkills() {
    const container = document.getElementById('skills-container');
    if (!container) return;

    container.innerHTML = SKILLS_DATA.map(category => {
        const skillsHTML = category.skills.map(s => `
            <div class="space-y-1">
                <div class="flex justify-between text-xs font-semibold">
                    <span class="text-slate-200">${s.name}</span>
                    <span class="text-${category.color}-400 font-mono">${s.tag}</span>
                </div>
                <div class="w-full bg-slate-800 h-2 rounded-full overflow-hidden">
                    <div class="bg-${category.color}-500 h-full rounded-full transition-all duration-500" style="width: ${s.level}"></div>
                </div>
            </div>
        `).join('');

        return `
            <div class="bg-[#111726] border border-slate-800 rounded-2xl p-6 space-y-5 hover:border-${category.color}-500/40 transition-all flex flex-col justify-between">
                <div class="space-y-4">
                    <div class="flex items-center gap-3 border-b border-slate-800/80 pb-4">
                        <div class="w-10 h-10 rounded-xl bg-${category.color}-600/20 text-${category.color}-400 flex items-center justify-center text-lg border border-${category.color}-500/30">
                            <i class="fa-solid ${category.icon}"></i>
                        </div>
                        <div>
                            <h3 class="text-base font-bold text-white">${category.title}</h3>
                            <p class="text-xs text-slate-400">${category.subtitle}</p>
                        </div>
                    </div>
                    <div class="space-y-3.5">
                        ${skillsHTML}
                    </div>
                </div>
            </div>
        `;
    }).join('');
}

/* ============================================================================
   3. NAVIGATION SPA, MENU MOBILE & SCROLL HYBRIDE
   ============================================================================ */
function switchTab(tabId, pushToHistory = true, direction = null) {
    if (!TAB_ORDER.includes(tabId)) tabId = 'home';

    const prevIndex = TAB_ORDER.indexOf(currentTab);
    const nextIndex = TAB_ORDER.indexOf(tabId);
    if (!direction && prevIndex !== -1 && nextIndex !== -1 && prevIndex !== nextIndex) {
        direction = nextIndex > prevIndex ? 'forward' : 'backward';
    }
    currentTab = tabId;

    const formStatus = document.getElementById('form-status');
    if (formStatus) formStatus.classList.add('hidden');

    document.querySelectorAll('.tab-content').forEach(tab => {
        tab.classList.add('hidden');
        tab.classList.remove('active', 'slide-forward', 'slide-backward');
    });

    document.querySelectorAll('.nav-btn').forEach(btn => {
        btn.classList.remove('bg-indigo-600', 'text-white', 'shadow-md');
        btn.classList.add('text-slate-400');
    });

    const selectedTab = document.getElementById('tab-' + tabId);
    if (selectedTab) {
        selectedTab.classList.remove('hidden');
        void selectedTab.offsetWidth;
        selectedTab.classList.add('active');
        if (direction === 'forward') selectedTab.classList.add('slide-forward');
        if (direction === 'backward') selectedTab.classList.add('slide-backward');
    }

    const selectedBtn = document.getElementById('nav-' + tabId);
    if (selectedBtn) {
        selectedBtn.classList.remove('text-slate-400');
        selectedBtn.classList.add('bg-indigo-600', 'text-white', 'shadow-md');
    }

    if (tabId === 'skills') renderSkills();
    if (tabId === 'projects') filterProjects(currentProjectFilter);

    if (pushToHistory) {
        history.pushState({ tabId: tabId }, '', '#' + tabId);
    }

    window.scrollTo({ top: 0, behavior: 'smooth' });

    updatePageDots(tabId);
}

window.addEventListener('popstate', (event) => {
    const tabId = (event.state && event.state.tabId)
        ? event.state.tabId
        : (window.location.hash.replace('#', '') || 'home');
    switchTab(tabId, false);
});

function toggleMobileMenu() {
    const mobileMenu = document.getElementById('mobile-menu');
    const menuBtn = document.getElementById('mobile-menu-btn');
    const menuBtnIcon = document.querySelector('#mobile-menu-btn i');
    if (!mobileMenu) return;

    const isHidden = mobileMenu.classList.toggle('hidden');
    if (menuBtn) menuBtn.setAttribute('aria-expanded', String(!isHidden));
    if (menuBtnIcon) {
        menuBtnIcon.className = isHidden ? 'fa-solid fa-bars' : 'fa-solid fa-xmark';
    }
}

function closeMobileMenu() {
    const mobileMenu = document.getElementById('mobile-menu');
    const menuBtn = document.getElementById('mobile-menu-btn');
    const menuBtnIcon = document.querySelector('#mobile-menu-btn i');
    if (mobileMenu) mobileMenu.classList.add('hidden');
    if (menuBtn) menuBtn.setAttribute('aria-expanded', 'false');
    if (menuBtnIcon) menuBtnIcon.className = 'fa-solid fa-bars';
}

function isAnyModalOpen() {
    const imgModal = document.getElementById('image-modal');
    const detModal = document.getElementById('details-modal');
    const imgOpen = imgModal && !imgModal.classList.contains('hidden');
    const detOpen = detModal && !detModal.classList.contains('hidden');
    return Boolean(imgOpen || detOpen);
}

function setupHybridScrollNavigation() {
    window.addEventListener('wheel', (e) => {
        if (scrollCooldown || isAnyModalOpen() || window.innerWidth < 1024) return;

        const idx = TAB_ORDER.indexOf(currentTab);
        if (idx === -1) return;

        const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 8;
        const atTop = window.scrollY <= 4;

        if (e.deltaY > 30 && atBottom && idx < TAB_ORDER.length - 1) {
            scrollCooldown = true;
            switchTab(TAB_ORDER[idx + 1], true, 'forward');
            setTimeout(() => { scrollCooldown = false; }, 600);
        } else if (e.deltaY < -30 && atTop && idx > 0) {
            scrollCooldown = true;
            switchTab(TAB_ORDER[idx - 1], true, 'backward');
            setTimeout(() => { scrollCooldown = false; }, 600);
        }
    }, { passive: true });
}

/* ============================================================================
   4. MODALES (APERÇU IMAGE & FICHE DÉTAILLÉE PROJET)
   ============================================================================ */
function openImageModal(imgSrc, caption) {
    const modal = document.getElementById('image-modal');
    const container = document.getElementById('modal-img-container');
    const captionElem = document.getElementById('modal-img-caption');

    if (!modal || !container || !captionElem) return;

    container.innerHTML = `<img src="${imgSrc}" alt="${caption}" class="max-w-full max-h-[75vh] object-contain rounded-xl" onerror="this.onerror=null; this.parentNode.innerHTML='<div class=\\'p-10 text-center text-slate-400 font-mono text-sm\\'><i class=\\'fa-solid fa-image text-4xl mb-3 text-indigo-400 opacity-60 flex block\\'></i> Aperçu de : <br><strong class=\\'text-white text-base\\'>${caption}</strong><br><span class=\\'text-xs text-slate-500 mt-2 block\\'>(Fichier : ${imgSrc})</span></div>';">`;
    captionElem.textContent = caption;

    modal.classList.remove('hidden');
    modal.classList.add('flex');
}

function closeImageModal() {
    const modal = document.getElementById('image-modal');
    if (modal) {
        modal.classList.add('hidden');
        modal.classList.remove('flex');
    }
}

function openProjectDetails(id) {
    const data = MY_PROJECTS.find(p => p.id === id);
    if (!data) return;

    const content = document.getElementById('modal-details-content');
    if (!content) return;

    content.innerHTML = `
        <div class="border-b border-slate-800 pb-3">
            <span class="text-xs font-mono text-indigo-400">${data.context}</span>
            <h3 class="text-xl font-bold text-white mt-1">${data.title}</h3>
        </div>
        <div class="space-y-2">
            <h4 class="text-xs font-bold text-slate-400 uppercase tracking-wider">Contexte & Description</h4>
            <p class="text-xs text-slate-300 leading-relaxed">${data.fullDesc}</p>
        </div>
        <div class="space-y-2">
            <h4 class="text-xs font-bold text-slate-400 uppercase tracking-wider">Réalisations Clés</h4>
            <ul class="space-y-1 text-xs text-slate-300">
                ${data.features.map(f => `<li class="flex items-start gap-2"><i class="fa-solid fa-check text-indigo-400 mt-0.5"></i> ${f}</li>`).join('')}
            </ul>
        </div>
        <div class="pt-2">
            <h4 class="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Technologies Utilisées</h4>
            <div class="flex flex-wrap gap-1.5">
                ${data.tech.map(t => `<span class="px-2 py-1 rounded-md bg-slate-800 text-indigo-300 font-mono text-[11px] border border-slate-700">${t}</span>`).join('')}
            </div>
        </div>
    `;

    const modal = document.getElementById('details-modal');
    if (modal) {
        modal.classList.remove('hidden');
        modal.classList.add('flex');
    }
}

function closeDetailsModal() {
    const modal = document.getElementById('details-modal');
    if (modal) {
        modal.classList.add('hidden');
        modal.classList.remove('flex');
    }
}

document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        closeImageModal();
        closeDetailsModal();
        closeMobileMenu();
    }
});

/* ============================================================================
   5. THÈME CLAIR / SOMBRE & FORMULAIRE DE CONTACT
   ============================================================================ */
function toggleTheme() {
    const html = document.documentElement;
    const icon = document.getElementById('theme-icon');

    if (html.classList.contains('dark')) {
        html.classList.remove('dark');
        localStorage.setItem('theme', 'light');
        if (icon) icon.className = 'fa-solid fa-moon text-indigo-600';
    } else {
        html.classList.add('dark');
        localStorage.setItem('theme', 'dark');
        if (icon) icon.className = 'fa-solid fa-sun text-amber-400';
    }
}

function handleSubjectChange() {
    const select = document.getElementById('subject-select');
    const customContainer = document.getElementById('other-subject-container');
    const customInput = document.getElementById('custom-subject');

    if (select && select.value === 'Autre') {
        if (customContainer) customContainer.classList.remove('hidden');
        if (customInput) {
            customInput.setAttribute('required', 'required');
            customInput.focus();
        }
    } else if (customContainer) {
        customContainer.classList.add('hidden');
        if (customInput) {
            customInput.removeAttribute('required');
            customInput.value = '';
        }
    }
}

document.addEventListener('DOMContentLoaded', () => {
    const icon = document.getElementById('theme-icon');
    if (icon) {
        icon.className = document.documentElement.classList.contains('dark')
            ? 'fa-solid fa-sun text-amber-400'
            : 'fa-solid fa-moon text-indigo-600';
    }

    renderProjects();
    renderSkills();
    setupHybridScrollNavigation();

    const initialTab = window.location.hash.replace('#', '') || 'home';
    history.replaceState({ tabId: initialTab }, '', '#' + initialTab);
    if (initialTab !== 'home') {
        switchTab(initialTab, false);
    }

    // Relais de survol BTS -> Stage (Ambre en clair, Indigo en sombre)
    const btsCard = document.getElementById('bts-card');
    const stageCard = document.getElementById('stage-card');
    if (btsCard && stageCard) {
        btsCard.addEventListener('mouseenter', () => {
            stageCard.classList.add(
                '!border-amber-500', 'dark:!border-indigo-500',
                '!bg-amber-100/90', 'dark:!bg-indigo-500/10',
                'shadow-[0_4px_20px_rgba(245,158,11,0.28)]', 'dark:shadow-none'
            );
        });
        btsCard.addEventListener('mouseleave', () => {
            stageCard.classList.remove(
                '!border-amber-500', 'dark:!border-indigo-500',
                '!bg-amber-100/90', 'dark:!bg-indigo-500/10',
                'shadow-[0_4px_20px_rgba(245,158,11,0.28)]', 'dark:shadow-none'
            );
        });
    }

    // Envoi asynchrone du formulaire de contact
    const contactForm = document.getElementById('contact-form');
    const formStatus = document.getElementById('form-status');

    if (contactForm) {
        contactForm.addEventListener('submit', async function(e) {
            e.preventDefault();

            const submitBtn = contactForm.querySelector('button[type="submit"]');
            const originalBtnHTML = submitBtn.innerHTML;

            submitBtn.disabled = true;
            submitBtn.innerHTML = `<span>Envoi en cours...</span> <i class="fa-solid fa-spinner fa-spin text-xs"></i>`;

            const formData = new FormData(contactForm);

            try {
                const response = await fetch(contactForm.action, {
                    method: 'POST',
                    body: formData,
                    headers: { 'Accept': 'application/json' }
                });

                if (response.ok) {
                    formStatus.className = "p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-semibold flex items-center justify-between gap-2 transition-all duration-500";
                    formStatus.innerHTML = `
                        <div class="flex items-center gap-2">
                            <i class="fa-solid fa-circle-check text-base"></i>
                            <span>Votre message a été envoyé avec succès ! Je vous répondrai dans les plus brefs délais.</span>
                        </div>
                    `;
                    formStatus.classList.remove('hidden');
                    contactForm.reset();

                    const customContainer = document.getElementById('other-subject-container');
                    if (customContainer) customContainer.classList.add('hidden');

                    setTimeout(() => { if (formStatus) formStatus.classList.add('hidden'); }, 5000);
                } else {
                    throw new Error("Erreur lors de l'envoi");
                }
            } catch (error) {
                if (formStatus) {
                    formStatus.className = "p-4 rounded-xl bg-red-500/10 border border-red-500/30 text-red-400 text-xs font-semibold flex items-center justify-between gap-2 transition-all duration-500";
                    formStatus.innerHTML = `
                        <div class="flex items-center gap-2">
                            <i class="fa-solid fa-triangle-exclamation text-base"></i>
                            <span>Une erreur est survenue lors de l'envoi. Veuillez réessayer.</span>
                        </div>
                    `;
                    formStatus.classList.remove('hidden');
                    setTimeout(() => { formStatus.classList.add('hidden'); }, 5000);
                }
            } finally {
                if (submitBtn) {
                    submitBtn.disabled = false;
                    submitBtn.innerHTML = originalBtnHTML;
                }
            }
        });
    }
});

function updatePageDots(activeTabId) {
    const dots = document.querySelectorAll('#page-dots .page-dot');
    dots.forEach(dot => {
        dot.classList.toggle('is-active', dot.getAttribute('data-dot') === activeTabId);
    });
}

const initialTab = window.location.hash.replace('#', '') || 'home';
updatePageDots(initialTab);