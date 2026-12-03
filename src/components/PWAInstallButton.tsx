import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Download, Share, X } from 'lucide-react';
import { usePWAInstall } from '../hooks/usePWAInstall';
import {
  SHEET_SPRING,
  useIsMobile,
  useScrollLock,
} from './MotionPrimitives';
import { useI18n } from '../i18n';

interface PWAInstallButtonProps {
  variant?: 'primary' | 'subtle';
}

export const PWAInstallButton: React.FC<PWAInstallButtonProps> = ({ variant = 'subtle' }) => {
  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();
  const [showIOSGuide, setShowIOSGuide] = useState(false);
  const isMobile = useIsMobile();
  useScrollLock(showIOSGuide);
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
            ? 'btn-meadow inline-flex items-center justify-center gap-2 rounded-full px-4 py-2.5 text-sm font-bold whitespace-nowrap shrink-0 min-h-[44px]'
            : 'inline-flex items-center justify-center gap-2 rounded-full border border-rule bg-paper-2 surface-card px-3.5 py-2 text-xs font-bold text-ink hover:border-accent transition-colors whitespace-nowrap shrink-0 min-h-[40px]'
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
          className="inline-flex items-center justify-center gap-2 rounded-full border border-rule bg-paper-2 surface-card px-3.5 py-2 text-xs font-bold text-ink hover:border-accent transition-colors whitespace-nowrap shrink-0 min-h-[40px]"
        >
          <Share className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
          <span>{t('pwa.installIos')}</span>
        </button>

        <AnimatePresence>
          {showIOSGuide && (
            <motion.div
              key="ios-guide-backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.18 }}
              className="fixed inset-0 z-50 overflow-hidden flex items-end sm:items-center justify-center bg-scrim p-0 sm:p-4"
            >
              <div className="fixed inset-0" onClick={() => setShowIOSGuide(false)} aria-hidden="true" />
              <motion.div
                key={isMobile ? 'ios-sheet' : 'ios-modal'}
                initial={isMobile ? { y: '100%' } : { opacity: 0, y: 14, scale: 0.96 }}
                animate={isMobile ? { y: 0 } : { opacity: 1, y: 0, scale: 1 }}
                exit={isMobile ? { y: '100%' } : { opacity: 0, y: 10, scale: 0.96 }}
                transition={SHEET_SPRING}
                style={{ willChange: 'transform' }}
                className="relative z-10 w-full max-w-full sm:max-w-sm overflow-x-hidden rounded-t-[28px] sm:rounded-3xl border-t sm:border border-rule bg-paper p-6 pb-safe surface-float"
              >
                <div className="sm:hidden w-10 h-1.5 rounded-full bg-rule mx-auto mb-3 -mt-2" aria-hidden="true" />
                <div className="flex items-center justify-between gap-4">
                  <h3 className="text-lg font-bold text-ink">
                    {t('pwa.iosTitle')}
                  </h3>
                  <button
                    type="button"
                    onClick={() => setShowIOSGuide(false)}
                    aria-label={t('common.close')}
                    className="min-h-[40px] min-w-[40px] flex items-center justify-center rounded-full text-muted hover:bg-paper-2 hover:text-ink transition-colors"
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
                  className="btn-meadow mt-6 w-full rounded-full py-2.5 text-sm font-bold min-h-[44px]"
                >
                  {t('common.gotIt')}
                </button>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </>
    );
  }

  return null;
};
