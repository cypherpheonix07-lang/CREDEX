'use client';

import { useState } from 'react';
import { Share2, Check } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface ShareButtonProps {
  auditId: string;
}

export function ShareButton({ auditId }: ShareButtonProps) {
  const [copied, setCopied] = useState(false);

  const handleShare = async () => {
    const url = `${window.location.origin}/audit/${auditId}`;
    try {
      await navigator.clipboard.writeText(url);
    } catch {
      // Fallback for non-secure contexts
      const input = document.createElement('input');
      input.value = url;
      document.body.appendChild(input);
      input.select();
      document.execCommand('copy');
      document.body.removeChild(input);
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <Button
      id="share-audit-btn"
      variant="outline"
      size="lg"
      onClick={handleShare}
      className="gap-2 h-12 font-semibold transition-all"
      aria-label="Copy shareable link to clipboard"
    >
      {copied ? (
        <>
          <Check className="w-4 h-4 text-green-600" />
          <span className="text-green-700">Link copied!</span>
        </>
      ) : (
        <>
          <Share2 className="w-4 h-4" />
          Share Report
        </>
      )}
    </Button>
  );
}
