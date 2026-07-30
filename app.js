// ==========================================
// Easy English Landing Page Interactive JS
// ==========================================

document.addEventListener('DOMContentLoaded', () => {
  // 1. Feature Tabs Logic
  const tabBtns = document.querySelectorAll('.tab-btn');
  const tabPanes = document.querySelectorAll('.tab-pane');

  tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const targetTab = btn.getAttribute('data-tab');

      tabBtns.forEach(b => b.classList.remove('active'));
      tabPanes.forEach(p => p.classList.remove('active'));

      btn.classList.add('active');
      const activePane = document.getElementById(`tab-${targetTab}`);
      if (activePane) {
        activePane.classList.add('active');
      }
    });
  });

  // 2. Interactive AI Demo Evaluator
  const samples = {
    tech: {
      text: "In the modern era, technology has transformed traditional education. While some argue that computers could completely replace human teachers, I firmly believe that teachers remain indispensable. Computers provide vast data, but teachers offer emotional intelligence, mentorship, and critical thinking guidance that AI cannot replicate.",
      score: 7.5,
      breakdown: {
        taskResponse: 8.0,
        coherence: 7.5,
        lexical: 7.5,
        grammar: 7.0
      },
      feedback: "Strong thesis statement and clear paragraph progression. Excellent lexical resource ('indispensable', 'emotional intelligence'). To reach Band 8.0+, vary your complex clause connectors."
    },
    env: {
      text: "Climate change is one of the most pressing challenges facing humanity today. Both individual actions and government policies play crucial roles in mitigating environmental damage. While individuals can reduce carbon footprints through sustainable habits, governments hold the legislative power to enforce strict emission limits on major industries.",
      score: 8.0,
      breakdown: {
        taskResponse: 8.5,
        coherence: 8.0,
        lexical: 8.0,
        grammar: 7.5
      },
      feedback: "Outstanding response addressing both sides of the prompt. High-level academic collocations used naturally ('mitigating environmental damage', 'legislative power')."
    },
    work: {
      text: "The proposal for a four-day work week has gained significant traction worldwide. Proponents argue it enhances employee productivity and mental well-being, whereas critics fear reduced business output. In my opinion, adopting flexible work models improves overall efficiency without sacrificing corporate profitability.",
      score: 7.0,
      breakdown: {
        taskResponse: 7.0,
        coherence: 7.5,
        lexical: 7.0,
        grammar: 6.5
      },
      feedback: "Well-structured argument. Watch out for minor subject-verb agreement consistency in complex sentences."
    }
  };

  const sampleSelect = document.getElementById('essay-sample-select');
  const sampleText = document.getElementById('sample-text');
  const btnAnalyze = document.getElementById('btn-analyze-sample');
  const sampleOutput = document.getElementById('sample-output');

  if (sampleSelect && sampleText) {
    // Initial Load
    sampleText.value = samples[sampleSelect.value].text;

    sampleSelect.addEventListener('change', (e) => {
      sampleText.value = samples[e.target.value].text;
    });

    btnAnalyze.addEventListener('click', () => {
      const data = samples[sampleSelect.value];
      btnAnalyze.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Analyzing with AI...';

      setTimeout(() => {
        btnAnalyze.innerHTML = '<i class="fa-solid fa-bolt"></i> Run AI Analysis';

        sampleOutput.innerHTML = `
          <div class="ai-analysis-result">
            <div class="result-header">
              <div>
                <span class="badge" style="background:rgba(16,185,129,0.15); color:#10B981; border:none;">AI EVALUATION COMPLETE</span>
                <h4 style="font-size:1.3rem; margin-top:6px;">Estimated IELTS Writing Score</h4>
              </div>
              <div style="font-size:2.8rem; font-weight:800; color:#06B6D4;">${data.score}</div>
            </div>

            <div style="display:grid; grid-template-columns:repeat(2,1fr); gap:12px; margin:20px 0;">
              <div style="background:rgba(15,23,42,0.8); padding:10px; border-radius:8px;">
                <span style="font-size:0.75rem; color:#9CA3AF; display:block;">Task Achievement</span>
                <strong style="color:#F9FAFB; font-size:1.1rem;">${data.breakdown.taskResponse}</strong>
              </div>
              <div style="background:rgba(15,23,42,0.8); padding:10px; border-radius:8px;">
                <span style="font-size:0.75rem; color:#9CA3AF; display:block;">Coherence & Cohesion</span>
                <strong style="color:#F9FAFB; font-size:1.1rem;">${data.breakdown.coherence}</strong>
              </div>
              <div style="background:rgba(15,23,42,0.8); padding:10px; border-radius:8px;">
                <span style="font-size:0.75rem; color:#9CA3AF; display:block;">Lexical Resource</span>
                <strong style="color:#F9FAFB; font-size:1.1rem;">${data.breakdown.lexical}</strong>
              </div>
              <div style="background:rgba(15,23,42,0.8); padding:10px; border-radius:8px;">
                <span style="font-size:0.75rem; color:#9CA3AF; display:block;">Grammar Accuracy</span>
                <strong style="color:#F9FAFB; font-size:1.1rem;">${data.breakdown.grammar}</strong>
              </div>
            </div>

            <div style="background:rgba(99,102,241,0.12); padding:14px; border-radius:8px; border-left:4px solid #6366F1; font-size:0.9rem; line-height:1.4;">
              <strong style="color:#818CF8; display:block; margin-bottom:4px;"><i class="fa-solid fa-sparkles"></i> Actionable Feedback:</strong>
              ${data.feedback}
            </div>
          </div>
        `;
      }, 700);
    });
  }

  // 3. FAQ Accordion
  const faqQuestions = document.querySelectorAll('.faq-question');
  faqQuestions.forEach(q => {
    q.addEventListener('click', () => {
      const item = q.parentElement;
      const isOpen = item.classList.contains('open');

      document.querySelectorAll('.faq-item').forEach(i => i.classList.remove('open'));

      if (!isOpen) {
        item.classList.add('open');
      }
    });
  });

  // 4. Early Access Registration Forms
  const heroForm = document.getElementById('hero-register-form');
  const footerForm = document.getElementById('footer-register-form');
  const feedbackMsg = document.getElementById('registration-feedback');

  function handleRegistration(email, name = 'Learner', goal = 'both') {
    const list = JSON.parse(localStorage.getItem('ee_waitlist') || '[]');
    list.push({ email, name, goal, date: new Date().toISOString() });
    localStorage.setItem('ee_waitlist', JSON.stringify(list));

    if (feedbackMsg) {
      feedbackMsg.classList.remove('hidden');
      feedbackMsg.scrollIntoView({ behavior: 'smooth' });
    } else {
      alert(`🎉 Thank you, ${name}! You are registered for Easy English Early Access.`);
    }
  }

  if (heroForm) {
    heroForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const emailInput = document.getElementById('hero-email');
      if (emailInput && emailInput.value) {
        handleRegistration(emailInput.value);
        emailInput.value = '';
      }
    });
  }

  if (footerForm) {
    footerForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const email = document.getElementById('cta-email')?.value;
      const name = document.getElementById('cta-name')?.value;
      const goal = document.getElementById('cta-goal')?.value;
      if (email) {
        handleRegistration(email, name, goal);
        footerForm.reset();
      }
    });
  }
});
