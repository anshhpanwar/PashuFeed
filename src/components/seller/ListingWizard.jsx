import { useRef, useState } from 'react'
import { demoListings } from '../../data/demoListings'
import { DemoDataNotice, PageHeading } from './WorkspacePrimitives'
import { useTranslation } from '../../i18n'

const initialDetails = {
  quantity: '280',
  price: '27',
  minimum: '50',
  availability: 'Available now',
  description: 'Dry, loose Bajra stored in covered bags. Buyer pickup by arrangement.',
  pickup: 'Chomu, Jaipur district',
}

function FormField({ label, value, onChange, ...props }) {
  return (
    <label className="seller-form-field">
      <span>{label}</span>
      <input value={value} onChange={onChange} {...props} />
    </label>
  )
}

function ListingWizard({ onNavigate, initialStep = 'ingredient' }) {
  const { t } = useTranslation()
  const [step, setStep] = useState(initialStep)
  const [ingredient, setIngredient] = useState('Bajra (Pearl Millet)')
  const [photo, setPhoto] = useState(null)
  const [details, setDetails] = useState(initialDetails)
  const [deleted, setDeleted] = useState(false)
  const fileInput = useRef(null)
  const selectedProduct = demoListings.find((item) => item.name === ingredient.split(' (')[0]) ?? demoListings[0]
  const updateDetail = (key) => (event) => setDetails({ ...details, [key]: event.target.value })
  const choosePhoto = (event) => {
    const file = event.target.files?.[0]
    if (file) setPhoto({ name: file.name, url: URL.createObjectURL(file) })
  }

  const headingData = {
    ingredient: ['List surplus feed', 'Use this guided form to tell buyers what you have and where they can collect it.'],
    photo: ['Add a feed photo', 'Use a clear and well-lit photo of the ingredient you selected.'],
    reviewPhoto: ['Review your feed photo', 'A photo can support visual identification. It cannot determine chemical nutrient composition.'],
    analysing: ['Analysing visible characteristics…', 'Simulated preview. No nutrition values are derived from the photo.'],
    report: ['Feed sample report', 'Review what the picture shows and check the source of every value below.'],
    details: ['Set quantity and price', 'Add enough detail for a buyer to decide whether to enquire.'],
    review: ['Review your listing', 'Check the public details before you publish.'],
    published: ['Your listing is published', 'In this preview, your Bajra listing is ready for buyers to see.'],
    manage: ['Manage Bajra listing', 'Update a listing, pause availability, or remove it.'],
    unavailable: ['Listing marked unavailable', 'Buyers will no longer see this listing in available results.'],
    delete: ['Delete this listing?', 'This removes Bajra from your public listings. Related conversations stay in Messages.'],
    deleted: ['Listing deleted', 'The demo listing was removed from this local preview only.'],
  }

  const onFinishListing = (event) => {
    event.preventDefault()
    setStep('review')
  }

  const renderStep = () => {
    if (step === 'ingredient') {
      return (
        <>
          <section className="seller-form-panel">
            <h2>{t('01 / Select the ingredient')}</h2>
            <label className="seller-form-field">
              <span>{t('Ingredient')}</span>
              <select value={ingredient} onChange={(event) => setIngredient(event.target.value)}>
                <option value="Bajra (Pearl Millet)">{t('Bajra (Pearl Millet)')}</option>
                <option value="Moth Bean">{t('Moth Bean')}</option>
                <option value="Wheat Straw">{t('Wheat Straw')}</option>
              </select>
            </label>
            <p className="seller-help">{t('Supported: Bajra, Moth Bean and Wheat Straw.')}</p>
            <div className="workspace-actions">
              <button type="button" className="primary-button" onClick={() => setStep('photo')}>{t('Continue to photo')}</button>
              <button type="button" className="secondary-button" onClick={() => onNavigate('Overview')}>{t('Cancel')}</button>
            </div>
          </section>
          <DemoDataNotice>{t('A sample photo, available weight, asking price and approximate pickup area.')}</DemoDataNotice>
        </>
      )
    }

    if (step === 'photo' || step === 'uploading') {
      if (step === 'uploading') {
        return (
          <>
            <DemoDataNotice>
              {t('Local preview state only. The selected image stays in this browser session; no server upload is in progress.')}
            </DemoDataNotice>
            <div className="workspace-actions">
              <button type="button" className="primary-button" onClick={() => setStep('reviewPhoto')}>{t('View selected photo')}</button>
              <button type="button" className="secondary-button" onClick={() => setStep('photo')}>{t('Cancel preview')}</button>
            </div>
          </>
        )
      }

      return (
        <>
          <DemoDataNotice>
            {photo ? `${t('Local photo selected:')} ${photo.name}. ${t('It has not been uploaded.')}` : t('No photo added yet. Choose an image of the actual feed sample (JPG or PNG).')}
          </DemoDataNotice>
          <div className="workspace-actions">
            <button type="button" className="primary-button" onClick={() => fileInput.current?.click()}>{t('Upload sample photo')}</button>
            <input ref={fileInput} className="visually-hidden" type="file" accept="image/png,image/jpeg,image/webp" onChange={choosePhoto} />
            {photo && <button type="button" className="secondary-button" onClick={() => setStep('reviewPhoto')}>{t('Review selected photo')}</button>}
            <button type="button" className="secondary-button" onClick={() => setStep('uploading')}>{t('Preview upload status')}</button>
            <button type="button" className="secondary-button" onClick={() => setStep('details')}>{t('Continue without analysis')}</button>
            <button type="button" className="secondary-button" onClick={() => setStep('ingredient')}>{t('Back')}</button>
          </div>
        </>
      )
    }

    if (step === 'reviewPhoto') {
      return (
        <div className="photo-review-grid">
          {photo && <img className="sample-preview-image" src={photo.url} alt={t('Locally selected feed sample')} />}
          <section className="seller-form-panel">
            <h2>{photo ? photo.name : t('No photo added')}</h2>
            <p>{photo ? t('Photo selected for this local preview.') : t('Choose a local image first.')}</p>
            <div className="workspace-actions">
              <button type="button" className="secondary-button" onClick={() => fileInput.current?.click()}>{t('Replace')}</button>
              {photo && <button type="button" className="secondary-button" onClick={() => setPhoto(null)}>{t('Remove')}</button>}
              <button type="button" className="primary-button" disabled={!photo} onClick={() => setStep('analysing')}>{t('Analyse feed sample')}</button>
              <button type="button" className="secondary-button" onClick={() => setStep('details')}>{t('Skip to listing details')}</button>
            </div>
            <input ref={fileInput} className="visually-hidden" type="file" accept="image/png,image/jpeg,image/webp" onChange={choosePhoto} />
          </section>
        </div>
      )
    }

    if (step === 'analysing') {
      return (
        <>
          <DemoDataNotice>{t('Checking likely ingredient and visible appearance. No automated analysis is run and no nutrition is inferred.')}</DemoDataNotice>
          <div className="workspace-actions">
            <button type="button" className="primary-button" onClick={() => setStep('report')}>{t('View demo report')}</button>
            <button type="button" className="secondary-button" onClick={() => setStep('reviewPhoto')}>{t('Back')}</button>
          </div>
        </>
      )
    }

    if (step === 'report') {
      return (
        <>
          <section className="seller-form-panel quality-report">
            <h2>{t('Feed Quality & Nutritional Information')}</h2>
            <p>{selectedProduct.name} · Demo sample PF-028</p>
            <div className="report-card-grid">
              <div><span>{t('Image observations')}</span><strong>{t('Likely')} {t(selectedProduct.name)}</strong><p>{t('A photo cannot establish contamination or chemical composition.')}</p></div>
              <div><span>{t('Simulated sensor readings')}</span><strong>500 g · 12.0% {t('moisture')}</strong><p>{t('Example values only. No physical sample was measured.')}</p></div>
              <div><span>{t('Calculated from moisture')}</span><strong>88.0% {t('dry matter')}</strong><p>{t('Dry matter = 100% − simulated moisture.')}</p></div>
            </div>
            <h3>{t('Reference-based nutritional estimate')}</h3>
            <p>{t('Illustrative reference values are not laboratory measurements or a description of this sample.')}</p>
            <div className="nutrition-values">
              <span>{t('Crude protein')} <b>12.5% DM</b></span><span>{t('Ash')} <b>2.8% DM</b></span>
              <span>{t('Crude fibre')} <b>3.2% DM</b></span><span>{t('Calcium')} <b>0.5 g/kg DM</b></span>
              <span>{t('Crude fat')} <b>4.8% DM</b></span><span>{t('Phosphorus')} <b>3.3 g/kg DM</b></span>
            </div>
            <p className="seller-help">{t('Laboratory measurements were not provided. Simulated readings and reference estimates are not test results.')}</p>
          </section>
          <div className="workspace-actions">
            <button type="button" className="primary-button" onClick={() => setStep('details')}>{t('Continue to listing details')}</button>
            <button type="button" className="secondary-button" onClick={() => setStep('reviewPhoto')}>{t('Back to photo')}</button>
          </div>
        </>
      )
    }

    if (step === 'details' || step === 'manage') {
      return (
        <form className="seller-form-panel" onSubmit={onFinishListing}>
          <h2>{t(step === 'details' ? '03 / Availability & collection' : 'Listing details')}</h2>
          <div className="seller-fields-grid">
            <FormField label={t('Available quantity (kg)')} type="number" min="0" value={details.quantity} onChange={updateDetail('quantity')} required />
            <FormField label={t('Asking price per kg')} type="number" min="0" value={details.price} onChange={updateDetail('price')} required />
            <FormField label={t('Minimum order (kg) · optional')} type="number" min="0" value={details.minimum} onChange={updateDetail('minimum')} />
            <label className="seller-form-field"><span>{t('Availability')}</span><select value={details.availability} onChange={updateDetail('availability')}><option value="Available now">{t('Available now')}</option><option value="Available next week">{t('Available next week')}</option><option value="Seasonal availability">{t('Seasonal availability')}</option></select></label>
            <FormField label={t('Description')} value={t(details.description)} onChange={updateDetail('description')} />
            <FormField label={t('Approximate pickup location')} value={details.pickup} onChange={updateDetail('pickup')} />
          </div>
          <p className="seller-help">{t('Your precise pickup address is not shown publicly.')}</p>
          <div className="workspace-actions">
            <button type="submit" className="primary-button">{t(step === 'details' ? 'Review listing' : 'Save changes')}</button>
            {step === 'manage' && (
              <>
                <button type="button" className="secondary-button" onClick={() => setStep('unavailable')}>{t('Mark unavailable')}</button>
                <button type="button" className="secondary-button" onClick={() => setStep('delete')}>{t('Delete listing')}</button>
              </>
            )}
            <button type="button" className="secondary-button" onClick={() => setStep(step === 'manage' ? 'manage' : 'report')}>{t('Back')}</button>
          </div>
        </form>
      )
    }

    if (step === 'review') {
      return (
        <>
          <div className="review-listing-grid">
            <img src={selectedProduct.image} alt={`${selectedProduct.name} demo feed`} />
            <section className="seller-form-panel">
              <h2>{selectedProduct.name} · ₹{details.price}/kg</h2>
              <div className="review-line"><strong>{t('Available stock')}</strong><span>{details.quantity} {t('kg')} {t('available')} · {details.minimum} {t('kg')} {t('minimum order')}</span></div>
              <div className="review-line"><strong>{t('Pickup area')}</strong><span>{details.pickup}</span></div>
              <div className="review-line"><strong>{t('Quality report')}</strong><span>{photo ? t('Local photo selected; demo report available') : t('No report attached')}</span></div>
            </section>
          </div>
          <div className="workspace-actions">
            <button type="button" className="primary-button" onClick={() => setStep('published')}>{t('Save demo listing')}</button>
            <button type="button" className="secondary-button" onClick={() => setStep('details')}>{t('Edit details')}</button>
          </div>
          <DemoDataNotice>{t('This action only updates the local preview. It does not publish to a marketplace.')}</DemoDataNotice>
        </>
      )
    }

    if (step === 'published') {
      return (
        <>
          <DemoDataNotice>{details.quantity} kg at ₹{details.price} per kg · {details.pickup}. This is saved only in the current demo session.</DemoDataNotice>
          <div className="workspace-actions">
            <button type="button" className="primary-button" onClick={() => onNavigate('My Listings')}>{t('View My Listings')}</button>
            <button type="button" className="secondary-button" onClick={() => onNavigate('Buyer Enquiries')}>{t('Open buyer enquiry')}</button>
          </div>
        </>
      )
    }

    if (step === 'unavailable') {
      return (
        <>
          <DemoDataNotice>{t('Unavailable in this local demo. No real listing has been changed.')}</DemoDataNotice>
          <button type="button" className="primary-button" onClick={() => onNavigate('My Listings')}>{t('Return to My Listings')}</button>
        </>
      )
    }

    if (step === 'delete') {
      return (
        <>
          <div className="auth-notice error"><strong>{t('Bajra')} · {details.quantity} {t('kg')}</strong><p>{t('This action only changes local preview data. There is no live listing to delete.')}</p></div>
          <div className="workspace-actions">
            <button type="button" className="primary-button" onClick={() => { setDeleted(true); setStep('deleted') }}>{t('Delete demo listing')}</button>
            <button type="button" className="secondary-button" onClick={() => setStep('manage')}>{t('Keep listing')}</button>
          </div>
        </>
      )
    }

    return (
      <>
        <DemoDataNotice>{t(deleted ? 'The demo item is removed from this preview only.' : 'This is a non-live listing preview.')}</DemoDataNotice>
        <button type="button" className="primary-button" onClick={() => onNavigate('My Listings')}>{t('Return to My Listings')}</button>
      </>
    )
  }

  return (
    <>
      <PageHeading
        eyebrow={t(['ingredient', 'photo', 'reviewPhoto', 'details'].includes(step) ? `SELLING / STEP ${step === 'ingredient' ? '1' : step === 'details' ? '3' : '2'} OF 3` : 'SELLING WORKSPACE')}
        title={t(headingData[step]?.[0] ?? 'List surplus feed')}
        description={t(headingData[step]?.[1])}
      />
      {renderStep()}
    </>
  )
}

export default ListingWizard
