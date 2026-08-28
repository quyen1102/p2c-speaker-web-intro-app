/**
 * P2C Speak — Minimalist Landing Page Interactive Logic
 */

// 1. Screenshot Gallery Tab Switcher
function switchScreenshotTab(tabEl, screenSrc) {
  // Update Tab active styling
  const tabs = document.querySelectorAll('.gallery-tab');
  tabs.forEach(t => {
    t.classList.remove('border-blue-500', 'bg-blue-50/20');
    t.classList.add('hover:border-slate-300');
    const badge = t.querySelector('.w-10');
    if (badge) {
      badge.classList.remove('bg-blue-600', 'text-white');
      badge.classList.add('bg-slate-100', 'text-slate-700');
    }
  });

  tabEl.classList.add('border-blue-500', 'bg-blue-50/20');
  tabEl.classList.remove('hover:border-slate-300');
  const activeBadge = tabEl.querySelector('.w-10');
  if (activeBadge) {
    activeBadge.classList.remove('bg-slate-100', 'text-slate-700');
    activeBadge.classList.add('bg-blue-600', 'text-white');
  }

  // Update Image with Smooth Fade
  const activeImg = document.getElementById('gallery-active-img');
  if (activeImg) {
    activeImg.style.opacity = '0';
    activeImg.style.transform = 'scale(0.97)';
    setTimeout(() => {
      activeImg.src = screenSrc;
      activeImg.style.opacity = '1';
      activeImg.style.transform = 'scale(1)';
    }, 180);
  }
}

// 2. Band Comparison Data & Switcher
const comparisonData = {
  study: {
    question: '"What are you studying at university?"',
    band55: '"I study Accounting at university. I learn about numbers every day. Sometimes it is very difficult and stressful, but I like math so it is fine for me."',
    band85: '"Well, I\'m <strong class=\'text-blue-600 font-bold\'>majoring in Accountancy</strong>, so as you can guess, I deal with numbers and figures <strong class=\'text-emerald-600 font-bold\'>day in, day out</strong>. It can be overwhelming at times, but I\'d like to think that I <strong class=\'text-purple-600 font-bold\'>have a knack for</strong> mathematics."'
  },
  work: {
    question: '"Do you enjoy your current job?"',
    band55: '"Yes, I like my job. My colleagues are nice and my boss is good. I work 8 hours every day. Sometimes I am tired but it is okay."',
    band85: '"To be perfectly honest, I\'m completely <strong class=\'text-blue-600 font-bold\'>in my element</strong> at work. The team dynamics are great, and my supervisors constantly <strong class=\'text-emerald-600 font-bold\'>push me out of my comfort zone</strong>, which keeps the role engaging."'
  },
  hometown: {
    question: '"What do you like most about your hometown?"',
    band55: '"My hometown has many good restaurants and parks. The people are friendly and the weather is nice. I like living there very much."',
    band85: '"What stands out most is definitely the <strong class=\'text-blue-600 font-bold\'>vibrant culinary scene</strong> and the warm, close-knit community. Even though urbanization is booming, the locals have managed to <strong class=\'text-emerald-600 font-bold\'>preserve their authentic charm</strong>."'
  }
};

function switchComparison(topic, btnEl) {
  const buttons = document.querySelectorAll('.comparison-tab');
  buttons.forEach(b => {
    b.classList.remove('bg-blue-600', 'text-white', 'shadow-sm');
    b.classList.add('bg-slate-100', 'text-slate-700');
  });

  btnEl.classList.add('bg-blue-600', 'text-white', 'shadow-sm');
  btnEl.classList.remove('bg-slate-100', 'text-slate-700');

  const data = comparisonData[topic];
  if (!data) return;

  const qEl = document.getElementById('comparison-question');
  const b55El = document.getElementById('comparison-55-text');
  const b85El = document.getElementById('comparison-85-text');

  if (qEl) qEl.innerText = data.question;
  if (b55El) b55El.innerHTML = data.band55;
  if (b85El) b85El.innerHTML = data.band85;
}

// 3. Privacy Policy Modal Functions
function openPrivacyModal() {
  const modal = document.getElementById('privacy-modal');
  if (modal) {
    modal.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
    if (window.lucide) {
      window.lucide.createIcons();
    }
  }
}

function closePrivacyModal() {
  const modal = document.getElementById('privacy-modal');
  if (modal) {
    modal.classList.add('hidden');
    document.body.style.overflow = '';
  }
}

// Close modal on escape key or backdrop click
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    closePrivacyModal();
  }
});

document.addEventListener('DOMContentLoaded', () => {
  const modal = document.getElementById('privacy-modal');
  if (modal) {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) {
        closePrivacyModal();
      }
    });
  }
  if (window.lucide) {
    window.lucide.createIcons();
  }
});
