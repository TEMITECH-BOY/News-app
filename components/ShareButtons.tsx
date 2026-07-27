"use client";

import { useState } from "react";

type ShareButtonsProps = {
  title: string;
};

export default function ShareButtons({
  title,
}: ShareButtonsProps) {
  const [copied, setCopied] = useState(false);

  async function copyLink() {
    await navigator.clipboard.writeText(window.location.href);

    setCopied(true);

    setTimeout(() => {
      setCopied(false);
    }, 2000);
  }

  function shareOnWhatsApp() {
    const url = encodeURIComponent(window.location.href);
    const text = encodeURIComponent(title);

    window.open(
      `https://wa.me/?text=${text}%20${url}`,
      "_blank"
    );
  }

  function shareOnTwitter() {
    const url = encodeURIComponent(window.location.href);
    const text = encodeURIComponent(title);

    window.open(
      `https://twitter.com/intent/tweet?text=${text}&url=${url}`,
      "_blank"
    );
  }

  function shareOnFacebook() {
    const url = encodeURIComponent(window.location.href);

    window.open(
      `https://www.facebook.com/sharer/sharer.php?u=${url}`,
      "_blank"
    );
  }

  return (
    <div className="mt-8">
      <p className="mb-3 font-semibold text-gray-900 dark:text-white">
        Share this article
      </p>

      <div className="flex flex-wrap gap-3">
        <button
          onClick={copyLink}
          className="rounded-lg border border-gray-300 px-4 py-2 text-sm font-semibold text-gray-700 transition hover:bg-gray-100 dark:border-gray-700 dark:text-gray-300 dark:hover:bg-gray-800"
        >
          {copied ? "✓ Copied!" : "📋 Copy Link"}
        </button>

        <button
          onClick={shareOnWhatsApp}
          className="rounded-lg bg-green-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-green-700"
        >
          💬 WhatsApp
        </button>

        <button
          onClick={shareOnTwitter}
          className="rounded-lg bg-black px-4 py-2 text-sm font-semibold text-white transition hover:bg-gray-800"
        >
          𝕏 Share
        </button>

        <button
          onClick={shareOnFacebook}
          className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-blue-700"
        >
          📘 Facebook
        </button>
      </div>
    </div>
  );
}