import { window } from 'vscode'
import { Log } from '~/utils'
import { LocaleTreeItem, UsageReportRootItem } from '~/views'
import i18n from '~/i18n'
import { LocaleRecord, LocaleTree, CurrentFile, Analyst } from '~/core'
import { Telemetry, TelemetryKey } from '~/core/Telemetry'

export async function DeleteRecords(records: LocaleRecord[]) {
  try {
    await CurrentFile.loader.write(
      records
        .filter(record => !record.shadow)
        .map(record => ({
          value: undefined,
          keypath: record.keypath,
          filepath: record.filepath,
          locale: record.locale,
          features: record.features,
        })),
      false,
    )
  }
  catch (err) {
    Log.error(err.toString())
  }
}

export async function DeleteKey(item: LocaleTreeItem | UsageReportRootItem) {
  Telemetry.track(TelemetryKey.DeleteKey)

  const Yes = i18n.t('prompt.button_yes')
  let records: LocaleRecord[] = []

  if (item instanceof LocaleTreeItem) {
    const { node } = item
    if (node.type === 'tree')
      return
    if (node.type === 'record')
      return

    records = Object.values(node.locales)

    if (Yes !== await window.showInformationMessage(
      i18n.t('prompt.delete_key', node.keypath),
      { modal: true },
      Yes,
    ))
      return
  }
  else if (item instanceof UsageReportRootItem && item.key === 'idle') {
    if (Yes !== await window.showInformationMessage(
      i18n.t('prompt.delete_keys_not_in_use', item.keys.length),
      { modal: true },
      Yes,
    ))
      return

    for (const usage of item.keys) {
      const node = CurrentFile.loader.getNodeByKey(usage.keypath)
      records.push(...Object.values(node?.locales || {}))
    }
  }
  else {
    return
  }

  await DeleteRecords(records)

  if (Analyst.hasCache()) {
    setTimeout(() => {
      Analyst.analyzeUsage(false)
    }, 500)
  }

  window.showInformationMessage(i18n.t('prompt.keys_removed', records.length))
}

function collectRecordsFromTree(tree: LocaleTree): LocaleRecord[] {
  const records: LocaleRecord[] = []
  for (const child of Object.values(tree.children)) {
    if (child.type === 'node')
      records.push(...Object.values(child.locales))
    else if (child.type === 'tree')
      records.push(...collectRecordsFromTree(child))
  }
  return records
}

export async function DeleteKeyByKeypath() {
  Telemetry.track(TelemetryKey.DeleteKey)

  const keypath = await window.showInputBox({
    prompt: i18n.t('prompt.delete_key_by_keypath'),
    placeHolder: 'Workspace.Labels.Dialog.Title',
    ignoreFocusOut: true,
  })

  if (!keypath)
    return

  const treeNode = CurrentFile.loader.getTreeNodeByKey(keypath)

  if (!treeNode) {
    window.showWarningMessage(i18n.t('prompt.key_not_found', keypath))
    return
  }

  const Yes = i18n.t('prompt.button_yes')
  if (Yes !== await window.showInformationMessage(
    i18n.t('prompt.delete_key', keypath),
    { modal: true },
    Yes,
  ))
    return

  let records: LocaleRecord[] = []
  if (treeNode.type === 'node')
    records = Object.values(treeNode.locales)
  else if (treeNode.type === 'tree')
    records = collectRecordsFromTree(treeNode)

  await DeleteRecords(records)

  if (Analyst.hasCache()) {
    setTimeout(() => {
      Analyst.analyzeUsage(false)
    }, 500)
  }

  window.showInformationMessage(i18n.t('prompt.keys_removed', records.length))
}
