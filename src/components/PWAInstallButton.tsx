import React, { useState } from 'react';
import { Download, Share, X } from 'lucide-react';
import { usePWAInstall } from '../hooks/usePWAInstall';
import { useI18n } from '../i18n';

interface PWAInstallButtonProps {
  variant?: 'primary' | 'subtle';
}

export const PWAInstallButton: React.FC<PWAInstallButtonProps> = ({ variant = 'subtle' }) => {
  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();
  const [showIOSGuide, setShowIOSGuide] = useState(false);
  const { t } = useI18n();

  if (isInstalled) {
    return null;
  }

  if (isInstallable) {
    return (
      <button
        type="button"
        onClick={() => void install()}
        className={
          variant === 'primary'
            ? 'inline-flex items-center justify-center gap-2 rounded-[10px] border border-ink bg-ink px-4 py-2.5 text-sm font-semibold text-paper hover:opacity-90 transition-opacity whitespace-nowrap shrink-0 min-h-[44px]'
            : 'inline-flex items-center justify-center gap-2 rounded-[10px] border border-rule bg-paper-2 px-3.5 py-2 text-xs font-semibold text-ink hover:border-ink/40 transition-colors whitespace-nowrap shrink-0 min-h-[40px]'
        }
      >
        <Download className="w-4 h-4 shrink-0" aria-hidden="true" />
        <span>{t('pwa.installApp')}</span>
      </button>
    );
  }

  if (isIOS) {
    return (
      <>
        <button
          type="button"
          onClick={() => setShowIOSGuide(true)}
          className="inline-flex items-center justify-center gap-2 rounded-[10px] border border-rule bg-paper-2 px-3.5 py-2 text-xs font-semibold text-ink hover:border-ink/40 transition-colors whitespace-nowrap shrink-0 min-h-[40px]"
        >
          <Share className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
          <span>{t('pwa.installIos')}</span>
        </button>

        {showIOSGuide && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-scrim backdrop-blur-xs p-4">
            <div className="w-full max-w-sm rounded-xl border border-rule bg-paper p-6 surface-float">
              <div className="flex items-center justify-between gap-4">
                <h3 className="text-lg font-bold text-ink">
                  {t('pwa.iosTitle')}
                </h3>
                <button
                  type="button"
                  onClick={() => setShowIOSGuide(false)}
                  aria-label={t('common.close')}
                  className="min-h-[40px] min-w-[40px] flex items-center justify-center rounded-[10px] text-muted hover:bg-paper-2 hover:text-ink transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              <ol className="mt-4 space-y-2.5 text-sm text-ink-2 leading-relaxed list-decimal list-inside">
                <li>{t('pwa.iosStep1')}</li>
                <li>{t('pwa.iosStep2')}</li>
                <li>{t('pwa.iosStep3')}</li>
              </ol>
              <button
                type="button"
                onClick={() => setShowIOSGuide(false)}
                className="mt-6 w-full rounded-[10px] border border-ink bg-ink py-2.5 text-sm font-semibold text-paper hover:opacity-90 transition-opacity min-h-[44px]"
              >
                {t('common.gotIt')}
              </button>
            </div>
          </div>
        )}
      </>
    );
  }

  return null;
};
