(() => {
  const form = document.getElementById('project-form');
  const summary = document.getElementById('project-summary');
  const messageBox = document.getElementById('project-message');
  const copyStatus = document.getElementById('project-copy-status');
  const groups = [...form.querySelectorAll('[data-answer]')];
  const controls = [...form.querySelectorAll('[aria-describedby]')];
  const toggles = ['en', 'ar'].map(code => document.getElementById(`btn-${code}`));
  const language = () => document.documentElement.lang;
  const translations = {
    en: {
      required: 'Please complete this field.',
      choice: 'Please choose an option.',
      email: 'Enter a valid email address.',
      phone: 'Enter a phone number with 7 to 15 digits.',
      description: 'Describe your project in at least 20 characters.',
      website: 'Enter a valid website URL starting with https:// or http://.',
      consent: 'Please agree before continuing.',
      consentLabel: 'Consent to contact',
      yes: 'Agreed',
      shortened: '… (description shortened)',
      subject: 'New project enquiry for Gulfline Digital',
      copied: 'Message copied.',
      copyFailed: 'Automatic copying is unavailable. Use your device’s copy command to copy the selected message.'
    },
    ar: {
      required: 'يرجى إكمال هذا الحقل.',
      choice: 'يرجى تحديد أحد الخيارات.',
      email: 'أدخل عنوان بريد إلكتروني صالحًا.',
      phone: 'أدخل رقم هاتف يتكوّن من ٧ إلى ١٥ رقمًا.',
      description: 'صِف مشروعك في ٢٠ حرفًا على الأقل.',
      website: 'أدخل رابطًا صالحًا يبدأ بـ https:// أو http://.',
      consent: 'يرجى الموافقة قبل المتابعة.',
      consentLabel: 'الموافقة على التواصل',
      yes: 'تمت الموافقة',
      shortened: '… (تم اختصار الوصف)',
      subject: 'استفسار عن مشروع جديد لدى جلف لاين ديجيتال',
      copied: 'تم نسخ الرسالة.',
      copyFailed: 'تعذّر النسخ تلقائيًا. استخدم أمر النسخ في جهازك لنسخ الرسالة المحددة.'
    }
  };
  const strings = () => translations[language()];

  function isWebsite(value) {
    try {
      const url = new URL(value);
      return /^https?:\/\//i.test(value) && Boolean(url.hostname);
    } catch {
      return false;
    }
  }

  function validate(control) {
    const value = control.value.trim();
    let error = '';
    if (control.id === 'consent' && !control.checked) {
      error = 'consent';
    } else if (control.required && !value) {
      error = control.tagName === 'SELECT' ? 'choice' : 'required';
    } else if (control.id === 'email' && control.validity.typeMismatch) {
      error = 'email';
    } else if (control.id === 'phone' && !/^(?:[+().\s-]*\p{Nd}){7,15}[().\s-]*$/u.test(value)) {
      error = 'phone';
    } else if (control.id === 'description' && [...value].length < 20) {
      error = 'description';
    } else if (control.id === 'website' && value && (control.validity.typeMismatch || !isWebsite(value))) {
      error = 'website';
    }

    document.getElementById(`${control.id}-error`).textContent = strings()[error] || '';
    if (error) control.setAttribute('aria-invalid', 'true');
    else control.removeAttribute('aria-invalid');
    return !error;
  }

  function buildMessage() {
    const lang = language();
    const copy = strings();
    const answers = [];

    for (const group of groups) {
      const key = group.dataset.answer;
      const control = group.querySelector('input, select, textarea');
      const label = key === 'consent' ? copy.consentLabel :
        group.querySelector(`[data-answer-label] > [data-lang="${lang}"]`).textContent.trim();
      let value = control.value.trim();

      if (key === 'assets') {
        value = [...group.querySelectorAll('input:checked')].map(input =>
          input.labels[0].querySelector(`[data-lang="${lang}"]`).textContent.trim()
        ).join(lang === 'ar' ? '، ' : ', ');
      } else if (key === 'consent') {
        value = control.checked ? copy.yes : '';
      } else if (control.tagName === 'SELECT' && value) {
        value = control.selectedOptions[0].textContent.trim();
      }
      if (value) answers.push({ key, label, value });
    }

    const description = answers.find(answer => answer.key === 'description');
    const format = () => answers.map(({ label, value }) => `${label.replace(/[?؟:*\s]+$/, '')}: ${value}`).join('\n');
    const excess = [...format()].length - 1500;
    if (excess > 0) {
      // Other free-text inputs have length limits so the description can absorb the truncation.
      const characters = [...description.value];
      const remaining = characters.length - excess - [...copy.shortened].length;
      description.value = characters.slice(0, remaining).join('').trimEnd() + copy.shortened;
    }

    // Replace any unpaired surrogate from pasted text before percent-encoding the message.
    return format().replace(/[\uD800-\uDFFF]/gu, '\uFFFD');
  }

  function updateLanguage() {
    const lang = language();
    for (const option of form.querySelectorAll('option')) option.textContent = option.dataset[lang];
    for (const button of toggles) button.setAttribute('aria-pressed', String(button.id === `btn-${lang}`));
    for (const control of controls) {
      if (control.hasAttribute('aria-invalid')) validate(control);
    }
    if (!summary.hidden) messageBox.value = buildMessage();
    copyStatus.textContent = '';
  }

  form.addEventListener('submit', event => {
    event.preventDefault();
    event.stopPropagation();
    const invalid = controls.filter(control => !validate(control));
    if (invalid.length) {
      invalid[0].focus();
      return;
    }

    messageBox.value = buildMessage();
    form.hidden = true;
    summary.hidden = false;
    document.getElementById('project-summary-heading').focus();
  });

  form.addEventListener('input', event => {
    if (event.target.hasAttribute('aria-invalid')) validate(event.target);
  });

  document.getElementById('project-edit').addEventListener('click', () => {
    summary.hidden = true;
    messageBox.value = '';
    copyStatus.textContent = '';
    form.hidden = false;
    controls[0].focus();
  });

  document.getElementById('project-whatsapp').addEventListener('click', () => {
    // Keep the personal message out of a page link that outbound-link tracking can read.
    const link = document.createElement('a');
    link.href = `https://wa.me/971563476686?text=${encodeURIComponent(messageBox.value)}`;
    link.target = '_blank';
    link.rel = 'noopener';
    link.click();
  });

  document.getElementById('project-email').addEventListener('click', () => {
    const subject = encodeURIComponent(strings().subject);
    const body = encodeURIComponent(messageBox.value);
    const link = document.createElement('a');
    link.href = `mailto:info@gulflinedigital.com?subject=${subject}&body=${body}`;
    link.click();
  });

  document.getElementById('project-copy').addEventListener('click', async event => {
    const button = event.currentTarget;
    try {
      await navigator.clipboard.writeText(messageBox.value);
    } catch {
      messageBox.focus();
      messageBox.select();
      try {
        if (!document.execCommand('copy')) throw new Error('Copy unavailable');
        button.focus();
      } catch {
        copyStatus.textContent = strings().copyFailed;
        return;
      }
    }
    copyStatus.textContent = strings().copied;
  });

  for (const button of toggles) button.addEventListener('click', updateLanguage);
  updateLanguage();
  form.hidden = false;
})();
