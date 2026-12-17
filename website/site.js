/**
 * SkillYar Commercial Client Engine (site.js)
 * Privacy-first analytics • UTM Campaign Attribution • Dynamic Checkout & OS Detection
 * ======================================================================================
 */

(function () {
  'use strict';

  // 1. UTM Campaign Attribution Engine
  function captureUTMParameters() {
    const params = new URLSearchParams(window.location.search);
    const utmKeys = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term'];
    const attribution = {};
    let hasUTM = false;

    utmKeys.forEach(key => {
      const val = params.get(key);
      if (val) {
        attribution[key] = val;
        hasUTM = true;
      }
    });

    if (hasUTM) {
      attribution.first_touch_at = Date.now();
      attribution.landing_page = window.location.pathname;
      localStorage.setItem('skillyar_utm_attribution', JSON.stringify(attribution));
    }
  }

  // 2. Privacy-Safe Analytics Interface (Zero local code or file path leakage)
  window.trackEvent = function (eventName, properties) {
    const consent = localStorage.getItem('skillyar_analytics_consent');
    if (consent === 'denied') return;

    const payload = {
      event: eventName,
      timestamp: Date.now(),
      path: window.location.pathname,
      properties: properties || {},
      utm: JSON.parse(localStorage.getItem('skillyar_utm_attribution') || '{}')
    };

    // Non-blocking beacon or fetch to local/remote analytics endpoint
    if (navigator.sendBeacon) {
      const blob = new Blob([JSON.stringify(payload)], { type: 'application/json' });
      navigator.sendBeacon('/api/analytics/event', blob);
    } else {
      fetch('/api/analytics/event', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
        keepalive: true
      }).catch(() => {});
    }
  };

  // 3. Operating System & Architecture Detection
  function detectClientPlatform() {
    const userAgent = navigator.userAgent || '';
    const platform = navigator.platform || '';
    let os = 'macOS';
    let arch = 'Apple Silicon';

    if (/Mac/i.test(platform) || /Macintosh/i.test(userAgent)) {
      os = 'macOS';
      // Basic heuristic for Apple Silicon vs Intel
      const gl = document.createElement('canvas').getContext('webgl');
      if (gl) {
        const debugInfo = gl.getExtension('WEBGL_debug_renderer_info');
        const renderer = debugInfo ? gl.getParameter(debugInfo.UNMASKED_RENDERER_WEBGL) : '';
        if (/Apple/i.test(renderer) && !/Intel/i.test(renderer)) {
          arch = 'Apple Silicon (M1/M2/M3/M4)';
        } else {
          arch = 'Intel';
        }
      }
    } else if (/Win/i.test(platform) || /Windows/i.test(userAgent)) {
      os = 'Windows';
      arch = 'x64';
    } else if (/Linux/i.test(platform) || /Linux/i.test(userAgent)) {
      os = 'Linux';
      arch = 'x64';
    }

    return { os, arch };
  }

  // 4. DOM Initialization
  document.addEventListener('DOMContentLoaded', () => {
    captureUTMParameters();

    // Track page view
    window.trackEvent('page_view', { title: document.title });

    // Update primary download CTA dynamically based on OS
    const downloadBtn = document.getElementById('primaryDownloadBtn');
    const downloadLabel = document.getElementById('primaryDownloadLabel');
    const downloadSub = document.getElementById('primaryDownloadSub');

    if (downloadBtn && downloadLabel) {
      const detected = detectClientPlatform();
      downloadLabel.innerText = `Download for ${detected.os}`;
      if (downloadSub) {
        downloadSub.innerText = `${detected.arch} • v1.0.0 Stable`;
      }
      downloadBtn.href = `/download.html?os=${detected.os.toLowerCase()}`;
    }

    // Waitlist Form Handler
    const waitlistForm = document.getElementById('waitlistForm');
    if (waitlistForm) {
      waitlistForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        const emailInput = document.getElementById('waitlistEmail');
        const submitBtn = waitlistForm.querySelector('button[type="submit"]');
        const statusEl = document.getElementById('waitlistStatus');

        if (!emailInput || !emailInput.value) return;

        submitBtn.disabled = true;
        submitBtn.innerText = 'Submitting...';

        try {
          const res = await fetch('/api/waitlist', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              email: emailInput.value.trim(),
              utm: JSON.parse(localStorage.getItem('skillyar_utm_attribution') || '{}')
            })
          });

          const data = await res.json();
          if (res.ok && data.status === 'ok') {
            statusEl.innerText = '✓ Success! You are on the priority developer access list.';
            statusEl.style.color = '#10b981';
            emailInput.value = '';
            window.trackEvent('waitlist_submitted', { email_domain: emailInput.value.split('@')[1] });
          } else {
            statusEl.innerText = data.error || 'Submission failed. Please check your email.';
            statusEl.style.color = '#f59e0b';
          }
        } catch (err) {
          statusEl.innerText = 'Network error. Please try again.';
          statusEl.style.color = '#ef4444';
        } finally {
          submitBtn.disabled = false;
          submitBtn.innerText = 'Join Waitlist';
        }
      });
    }
  });

  // 5. Voluntary Support & Download Helper
  window.startCheckout = function () {
    window.location.href = 'pricing.html';
  };

})();
