import { window } from 'vscode'
import { ProgressRootItem } from '~/views'
import { Translator, CurrentFile, Config, Global, AccaptableTranslateItem } from '~/core'
import i18n from '~/i18n'
import { Telemetry, TelemetryKey } from '~/core/Telemetry'

/**
 * Translate all missing keys for a specific locale
 */
export async function TranslateAllMissingForLocale(locale: string) {
  const loader = CurrentFile.loader
  const sourceLanguage = Config.sourceLanguage

  if (locale === sourceLanguage) {
    window.showWarningMessage(i18n.t('prompt.translate_source_locale_warning'))
    return
  }

  const coverage = loader.getCoverage(locale)
  if (!coverage || coverage.missingKeys.length === 0) {
    window.showInformationMessage(i18n.t('prompt.translate_no_missing', locale))
    return
  }

  const nodes: AccaptableTranslateItem[] = coverage.missingKeys.map(keypath => ({
    locale,
    keypath,
    type: undefined,
  }))

  Telemetry.track(TelemetryKey.TranslateKey, { actionSource: 'translate-all-missing-locale' })
  Translator.translateNodes(loader, nodes, sourceLanguage, [locale])
}

/**
 * Translate all missing keys for all visible locales (except source language)
 */
export async function TranslateAllMissing(item?: ProgressRootItem) {
  const loader = CurrentFile.loader
  const sourceLanguage = Config.sourceLanguage

  // If triggered from a specific locale in Progress view
  if (item instanceof ProgressRootItem) {
    return TranslateAllMissingForLocale(item.locale)
  }

  // Collect all missing keys from all visible locales (except source language)
  const nodes: AccaptableTranslateItem[] = []
  const targetLocales = Global.visibleLocales.filter(l => l !== sourceLanguage)

  for (const locale of targetLocales) {
    const coverage = loader.getCoverage(locale)
    if (!coverage)
      continue

    for (const keypath of coverage.missingKeys) {
      nodes.push({
        locale,
        keypath,
        type: undefined,
      })
    }
  }

  if (nodes.length === 0) {
    window.showInformationMessage(i18n.t('prompt.translate_no_missing_all'))
    return
  }

  Telemetry.track(TelemetryKey.TranslateKey, { actionSource: 'translate-all-missing' })
  Translator.translateNodes(loader, nodes, sourceLanguage)
}
