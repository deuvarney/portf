'use client'

import { useState } from 'react';
import { Check, ContentCopy } from '@mui/icons-material';

import { saveToClipboard } from '@/utils/browserUtils';
import ui from '@/styles/ui.module.scss';

export default function CopyButton({ value, label, onCopy }: { value: string, label: string, onCopy?: () => void }) {
    const [copied, setCopied] = useState(false);

    const onClick = () => {
        saveToClipboard(value);
        setCopied(true);
        onCopy?.();
        setTimeout(() => setCopied(false), 2000);
    };

    return (
        <button type="button" className={`${ui.button} ${copied ? ui.pop : ''}`} onClick={onClick} aria-label={`Copy ${label}`}>
            {copied ? <Check /> : <ContentCopy />} <span aria-live="polite">{copied ? 'Copied' : 'Copy'}</span>
        </button>
    );
}
