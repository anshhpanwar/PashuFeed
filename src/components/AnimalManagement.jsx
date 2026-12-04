import { useState } from 'react'
import Icon from './Icon'
import { DemoDataNotice, PageHeading } from './seller/WorkspacePrimitives'
import { useTranslation } from '../i18n'

function AnimalForm({ animal, onCancel, onSave }) {
  const { t } = useTranslation()
  const [form, setForm] = useState(() => ({
    name: animal?.name ?? '',
    tagId: animal?.tagId ?? '',
    species: animal?.species ?? 'Cow',
    breed: animal?.breed ?? '',
    age: animal?.age ?? '',
    bodyWeightKg: animal?.bodyWeightKg ?? '',
    milkYieldLPerDay: animal?.milkYieldLPerDay ?? '',
    lactationStage: animal?.lactationStage ?? 'Milking',
    notes: animal?.notes ?? '',
  }))

  const update = (field) => (event) => {
    setForm((current) => ({ ...current, [field]: event.target.value }))
  }

  const submit = (event) => {
    event.preventDefault()
    onSave({
      ...animal,
      ...form,
      name: form.name.trim(),
      tagId: form.tagId.trim(),
      bodyWeightKg: form.bodyWeightKg === '' ? null : Number(form.bodyWeightKg),
      milkYieldLPerDay: form.milkYieldLPerDay === '' ? null : Number(form.milkYieldLPerDay),
    })
  }

  return (
    <>
      <PageHeading
        eyebrow="ANIMAL MANAGEMENT"
        title={animal ? 'Edit animal details' : 'Add an animal'}
        description="Keep an up-to-date profile for your herd."
      />
      <form className="herd-panel animal-form" onSubmit={submit}>
        <p className="herd-form-note">{t('Fields marked * are required. Optional details can be added later.')}</p>
        <div className="herd-form-grid">
          <label className="herd-field">
            <span>{t('Animal name *')}</span>
            <input autoFocus required maxLength={60} value={form.name} onChange={update('name')} placeholder={t('e.g. Gauri')} />
          </label>
          <label className="herd-field">
            <span>{t('Animal ID *')}</span>
            <input required maxLength={30} value={form.tagId} onChange={update('tagId')} placeholder={t('e.g. C-003')} />
          </label>
          <label className="herd-field">
            <span>{t('Species *')}</span>
            <select value={form.species} onChange={update('species')}>
              <option value="Cow">{t('Cow')}</option>
              <option value="Buffalo">{t('Buffalo')}</option>
            </select>
          </label>
          <label className="herd-field">
            <span>{t('Breed')}</span>
            <input maxLength={60} value={form.breed} onChange={update('breed')} placeholder={t('Not provided')} />
          </label>
          <label className="herd-field">
            <span>{t('Age')}</span>
            <input maxLength={30} value={form.age} onChange={update('age')} placeholder={t('e.g. 4 years')} />
          </label>
          <label className="herd-field">
            <span>{t('Body weight (kg)')}</span>
            <input type="number" min="0" max="2000" step="0.1" value={form.bodyWeightKg} onChange={update('bodyWeightKg')} placeholder={t('Not provided')} />
          </label>
          <label className="herd-field">
            <span>{t('Milk yield (L/day)')}</span>
            <input type="number" min="0" max="100" step="0.1" value={form.milkYieldLPerDay} onChange={update('milkYieldLPerDay')} placeholder={t('Not provided')} />
          </label>
          <label className="herd-field">
            <span>{t('Lactation stage')}</span>
            <select value={form.lactationStage} onChange={update('lactationStage')}>
              <option value="Milking">{t('Milking')}</option>
              <option value="Dry">{t('Dry')}</option>
              <option value="Not provided">{t('Not provided')}</option>
            </select>
          </label>
          <label className="herd-field herd-field-wide">
            <span>{t('Notes')}</span>
            <textarea rows="3" maxLength={500} value={form.notes} onChange={update('notes')} placeholder={t('Optional feeding or identification notes')} />
          </label>
        </div>
        <div className="herd-actions">
          <button type="submit" className="primary-button">{t(animal ? 'Save changes' : 'Add animal')}</button>
          <button type="button" className="secondary-button" onClick={onCancel}>{t('Cancel')}</button>
        </div>
      </form>
    </>
  )
}

function AnimalProfile({ animal, onEdit, onBack, onPlan }) {
  const { t } = useTranslation()
  const detail = (label, value, suffix = '') => (
    <div className="animal-detail" key={label}>
      <span>{t(label)}</span>
      <strong>{value === '' || value === null || value === undefined ? t('Not provided') : `${t(value)}${suffix}`}</strong>
    </div>
  )

  return (
    <>
      <PageHeading
        eyebrow="ANIMAL PROFILE"
        title={animal.name}
        description={`${t(animal.species)} · ${animal.tagId}`}
      >
        <button type="button" className="secondary-button" onClick={onBack}>{t('Back to animals')}</button>
      </PageHeading>
      <section className="herd-panel animal-profile">
        <div className="animal-profile-top">
          {animal.photo
            ? <img className="animal-profile-photo" src={animal.photo} alt={`${animal.name}, example ${animal.species.toLowerCase()} profile`} />
            : <div className="animal-profile-placeholder" aria-hidden="true"><Icon name="cow" size={38} /></div>}
          <div className="animal-profile-title">
            <span className="herd-tag">{t(animal.species)}</span>
            <h2>{animal.name}</h2>
            <p>{t('Animal ID ·')} {animal.tagId}</p>
          </div>
        </div>
        <div className="animal-details-grid">
          {detail('Species', animal.species)}
          {detail('Breed', animal.breed)}
          {detail('Age', animal.age)}
          {detail('Body weight', animal.bodyWeightKg, animal.bodyWeightKg === '' || animal.bodyWeightKg === null ? '' : ` ${t('kg')}`)}
          {detail('Milk yield', animal.milkYieldLPerDay, animal.milkYieldLPerDay === '' || animal.milkYieldLPerDay === null ? '' : ` ${t('L/day')}`)}
          {detail('Lactation stage', animal.lactationStage)}
        </div>
        <div className="animal-notes">
          <h3>{t('Notes')}</h3>
          <p>{animal.notes ? t(animal.notes) : t('No notes added.')}</p>
        </div>
        <div className="herd-actions">
          <button type="button" className="primary-button" onClick={onPlan}>{t('Use for feed planning')}</button>
          <button type="button" className="secondary-button" onClick={onEdit}>{t('Edit details')}</button>
        </div>
      </section>
      <DemoDataNotice>Animal profiles are saved in this browser session only. Example profiles are illustrative, not live farm records.</DemoDataNotice>
    </>
  )
}

function AnimalList({ animals, onAdd, onOpen, onPlan }) {
  const { t } = useTranslation()
  return (
    <>
      <PageHeading
        eyebrow="ANIMAL MANAGEMENT"
        title="My Animals"
        description="Keep animal profiles together to make feed planning easier."
      >
        <button type="button" className="primary-button" onClick={onAdd}>{t('Add animal')}</button>
      </PageHeading>
      {animals.length ? (
        <section className="animal-card-grid" aria-label={t('Registered demo animals')}>
          {animals.map((animal) => (
            <article className="herd-panel animal-card" key={animal.recordId}>
              {animal.photo
                ? <img className="animal-card-photo" src={animal.photo} alt="" />
                : <div className="animal-card-placeholder" aria-hidden="true"><Icon name="cow" size={30} /></div>}
              <div className="animal-card-heading">
                <div>
                  <h2>{t(animal.name)}</h2>
                  <p>{t(animal.species)} · {animal.tagId}</p>
                </div>
                <span className="herd-tag">{t(animal.lactationStage || 'Not provided')}</span>
              </div>
              <div className="animal-card-stats">
                <div><span>{t('Body weight')}</span><strong>{animal.bodyWeightKg === '' || animal.bodyWeightKg === null || animal.bodyWeightKg === undefined ? t('Not provided') : `${animal.bodyWeightKg} ${t('kg')}`}</strong></div>
                <div><span>{t('Milk yield')}</span><strong>{animal.milkYieldLPerDay === '' || animal.milkYieldLPerDay === null ? t('Not provided') : `${animal.milkYieldLPerDay} ${t('L/day')}`}</strong></div>
              </div>
              <div className="herd-actions">
                <button type="button" className="secondary-button" onClick={() => onOpen(animal)}>{t('View profile')}</button>
                <button type="button" className="primary-button" onClick={() => onPlan(animal)}>{t('Select for planning')}</button>
              </div>
            </article>
          ))}
        </section>
      ) : (
        <section className="herd-panel herd-empty">
          <div className="animal-profile-placeholder" aria-hidden="true"><Icon name="cow" size={36} /></div>
          <h2>{t('No animals added yet')}</h2>
          <p>{t('Add your first cow or buffalo to keep its details and use it in a feed-planning conversation.')}</p>
          <button type="button" className="primary-button" onClick={onAdd}>{t('Add your first animal')}</button>
        </section>
      )}
      <DemoDataNotice>{t('Example animal profiles are local demo data. No live animal records or backend are connected.')}</DemoDataNotice>
    </>
  )
}

function AnimalManagement({ animals, onSaveAnimal, onSelectForPlanning }) {
  const [screen, setScreen] = useState('list')
  const [selectedId, setSelectedId] = useState('')
  const selectedAnimal = animals.find((animal) => animal.recordId === selectedId)

  if (screen === 'form') {
    return (
      <AnimalForm
        key={selectedAnimal?.recordId ?? 'new-animal'}
        animal={selectedAnimal}
        onCancel={() => setScreen(selectedAnimal ? 'profile' : 'list')}
        onSave={async (details) => {
          try {
            const saved = await onSaveAnimal(details)
            setSelectedId(saved.recordId)
            setScreen(selectedAnimal ? 'profile' : 'list')
          } catch (error) {
            window.alert(error.message || 'Could not save animal')
          }
        }}
      />
    )
  }

  if (screen === 'profile' && selectedAnimal) {
    return (
      <AnimalProfile
        animal={selectedAnimal}
        onBack={() => setScreen('list')}
        onEdit={() => setScreen('form')}
        onPlan={() => onSelectForPlanning(selectedAnimal)}
      />
    )
  }

  return (
    <AnimalList
      animals={animals}
      onAdd={() => { setSelectedId(''); setScreen('form') }}
      onOpen={(animal) => { setSelectedId(animal.recordId); setScreen('profile') }}
      onPlan={onSelectForPlanning}
    />
  )
}

export default AnimalManagement
