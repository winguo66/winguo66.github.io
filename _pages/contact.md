---
layout: page
title: contact
title_zh: 联系我
permalink: /contact/
description: questions, ideas, or just hello
description_zh: 有问题、想法，或者只是打个招呼
nav: true
nav_order: 4
---

<form id="contact-form" class="contact-form" action="{{ site.data.contact.endpoint }}" method="POST">
  <input type="hidden" name="access_key" value="{{ site.data.contact.access_key }}">
  <input type="hidden" name="subject" value="Website message">
  <input type="checkbox" name="botcheck" class="contact-trap" tabindex="-1" autocomplete="off" aria-hidden="true">

  <div class="form-group">
    <label for="contact-name"><span class="lang-en">Name</span><span class="lang-zh">怎么称呼你</span></label>
    <input id="contact-name" class="form-control" type="text" name="name" maxlength="80" autocomplete="name" required>
  </div>

  <div class="form-group">
    <label for="contact-how"><span class="lang-en">How to reach you (email, WeChat or phone)</span><span class="lang-zh">联系方式（邮箱、微信或电话）</span></label>
    <input id="contact-how" class="form-control" type="text" name="contact" maxlength="120" required>
  </div>

  <div class="form-group">
    <label for="contact-message"><span class="lang-en">Message</span><span class="lang-zh">想问的问题或内容</span></label>
    <textarea id="contact-message" class="form-control" name="message" rows="6" maxlength="4000" required></textarea>
  </div>

  <button class="contact-submit" type="submit">
    <span class="contact-idle"><span class="lang-en">Send</span><span class="lang-zh">提交</span></span>
    <span class="contact-busy"><span class="lang-en">Sending…</span><span class="lang-zh">正在提交…</span></span>
  </button>

  <p id="contact-error" class="contact-error" role="alert" hidden>
    <span class="lang-en">That didn't go through. Your message is still here, please try again in a moment.</span>
    <span class="lang-zh">没有提交成功。你写的内容还在，请稍后再试一次。</span>
  </p>
</form>

<div id="contact-done" class="contact-done" role="status" tabindex="-1" hidden>
  <svg viewBox="0 0 52 52" aria-hidden="true"><circle cx="26" cy="26" r="24"/><path d="M15 27l8 8 15-17"/></svg>
  <h2><span class="lang-en">Got it, thank you!</span><span class="lang-zh">我已经收到，谢谢你！</span></h2>
  <p><span class="lang-en">I'll reply using the contact details you left.</span><span class="lang-zh">我看到后，会用你留的联系方式回复你。</span></p>
  <button id="contact-again" class="contact-link" type="button"><span class="lang-en">Send another</span><span class="lang-zh">再写一条</span></button>
</div>

<style>
  .contact-form, .contact-done { max-width: 560px; }
  .contact-form .form-group { margin-bottom: 1.25rem; }
  /* Written out here because PurgeCSS drops the theme's unused form styles. */
  .contact-form label { display: block; margin-bottom: 0.35rem; font-weight: 500; }
  .contact-form .form-control,
  .contact-form .form-control:focus { background: transparent; color: var(--global-text-color); font-size: 1rem; }
  .contact-form .form-control { display: block; width: 100%; padding: 0.5rem 0.75rem; border-radius: 4px; border: 1px solid var(--global-divider-color); }
  .contact-form .form-control:focus { outline: none; border-color: var(--global-theme-color); box-shadow: 0 0 0 1px var(--global-theme-color); }
  .contact-trap { position: absolute; left: -9999px; }
  .contact-submit { padding: 0.55rem 1.75rem; border: 0; border-radius: 4px; background: var(--global-theme-color); color: var(--global-bg-color); font-size: 1rem; }
  .contact-form span, .contact-done span { color: inherit; }
  .contact-submit:disabled { opacity: 0.6; }
  .contact-busy, .is-sending .contact-idle { display: none; }
  .is-sending .contact-busy { display: inline; }
  .contact-error { margin-top: 1rem; color: #c62828; }
  html[data-theme="dark"] .contact-error { color: #ff8a80; }
  .contact-done { padding: 1.5rem 0; outline: none; }
  .contact-done h2 { margin: 1rem 0 0.5rem; }
  .contact-done svg { width: 56px; height: 56px; fill: none; stroke: var(--global-theme-color); stroke-width: 3; stroke-linecap: round; stroke-linejoin: round; }
  .contact-done circle { stroke-dasharray: 151; animation: contact-draw 0.5s ease-out both; }
  .contact-done path { stroke-dasharray: 36; animation: contact-draw 0.3s 0.4s ease-out both; }
  .contact-link { padding: 0; border: 0; background: none; color: var(--global-theme-color); }
  @keyframes contact-draw { from { stroke-dashoffset: 151; } to { stroke-dashoffset: 0; } }
  @media (prefers-reduced-motion: reduce) { .contact-done circle, .contact-done path { animation: none; } }
</style>

<script src="{{ '/assets/js/contact.js' | relative_url }}" defer></script>
