import { useTranslation } from '../../i18n'

function PageHeading({ eyebrow = 'SELLING WORKSPACE', title, description, children }) {
  const { t } = useTranslation()
  return (
    <header className="workspace-heading">
      <span>{t(eyebrow)}</span>
      <h1>{t(title)}</h1>
      {description && <p>{t(description)}</p>}
      {children && <div className="workspace-heading-actions">{children}</div>}
    </header>
  )
}

function DemoDataNotice({ children }) {
  const { t } = useTranslation()
  return (
    <aside className="demo-data-notice">
      <strong>{t('Demo workspace')}</strong>
      <p>{typeof children === 'string' ? t(children) : children}</p>
    </aside>
  )
}

export { DemoDataNotice, PageHeading }
