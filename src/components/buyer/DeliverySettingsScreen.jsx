import { useState } from 'react'
import { DemoDataNotice, PageHeading } from '../seller/WorkspacePrimitives'
import { useTranslation } from '../../i18n'

function DeliverySettingsScreen({ onBack, onSave }) {
  const { t } = useTranslation()
  const [values, setValues] = useState({
    state: 'Rajasthan',
    district: 'Jaipur',
    town: 'Chomu',
    pin: '303702',
    delivery: 'Chomu, Jaipur district',
    radius: '25 km',
  })
  const setField = (field) => (event) => setValues({ ...values, [field]: event.target.value })
  return (
    <>
      <PageHeading eyebrow={t('BUYING WORKSPACE')} title={t('Delivery & search area')} description={t('Change where you want to find or receive feed.')} />
      <form className="seller-form-panel location-preferences-form" onSubmit={(event) => { event.preventDefault(); onSave(values) }}>
        <h2>{t('Location preferences')}</h2>
        <div className="seller-fields-grid">
          <label className="seller-form-field"><span>{t('State')}</span><select value={values.state} onChange={setField('state')}><option value="Rajasthan">{t('Rajasthan')}</option><option value="Gujarat">{t('Gujarat')}</option><option value="Madhya Pradesh">{t('Madhya Pradesh')}</option></select></label>
          <label className="seller-form-field"><span>{t('District')}</span><input value={values.district} onChange={setField('district')} /></label>
          <label className="seller-form-field"><span>{t('Village or town')}</span><input value={values.town} onChange={setField('town')} /></label>
          <label className="seller-form-field"><span>{t('PIN code')}</span><input value={values.pin} onChange={setField('pin')} inputMode="numeric" /></label>
          <label className="seller-form-field"><span>{t('Preferred delivery location')}</span><input value={values.delivery} onChange={setField('delivery')} /></label>
          <label className="seller-form-field"><span>{t('Preferred search radius')}</span><select value={values.radius} onChange={setField('radius')}><option value="10 km">10 {t('km')}</option><option value="25 km">25 {t('km')}</option><option value="50 km">50 {t('km')}</option><option value="100 km">100 {t('km')}</option></select></label>
        </div>
        <div className="workspace-actions">
          <button type="submit" className="primary-button">{t('Save location')}</button>
          <button type="button" className="secondary-button" onClick={onBack}>{t('Back')}</button>
        </div>
      </form>
      <DemoDataNotice>{t('Location is demo data. Exact address is not displayed on public listings.')}</DemoDataNotice>
    </>
  )
}

export default DeliverySettingsScreen
