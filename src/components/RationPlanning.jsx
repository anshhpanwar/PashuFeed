import { useState } from 'react'

import { DemoDataNotice, PageHeading } from './seller/WorkspacePrimitives'
import { useTranslation } from '../i18n'
import rationPhoto from '../assets/ration-feed-handful.jpeg'


const nutrientNames = ['Crude protein', 'Fibre', 'Fat', 'Calcium', 'Phosphorus']

const questions = [
  {
    title: 'What type of animal is this plan for?',
    help: 'Choose the species in this feeding group.',
    type: 'choice',
    options: ['Cow', 'Buffalo'],
  },
  {
    title: 'What is the animal’s approximate body weight?',
    help: 'Use the latest available weight, if known.',
    type: 'number',
    field: 'bodyWeightKg',
    label: 'Body weight',
    unit: 'kg',
  },
  {
    title: 'How much milk does the animal produce each day?',
    help: 'Enter the usual daily amount, or leave zero for a dry animal.',
    type: 'number',
    field: 'milkYieldLPerDay',
    label: 'Milk yield',
    unit: 'L/day',
  },
  {
    title: 'Is the animal milking or dry?',
    help: 'Use its current lactation stage.',
    type: 'choice',
    options: ['Milking', 'Dry'],
  },
  {
    title: 'How many animals share these feeding needs?',
    help: 'Start with one group. Use separate plans for animals with different needs.',
    type: 'number',
    field: 'animalCount',
    label: 'Animals in this group',
    unit: 'animals',
  },
  {
    title: 'Which feed ingredients do you have today?',
    help: 'Choose from the farm’s example inventory. These are availability choices, not a suggested ration.',
    type: 'ingredients',
  },
  {
    title: 'What supplies and equipment do you have?',
    help: 'For example, existing feed stock, a weighing scale or a way to mix feed.',
    type: 'choice',
    options: ['Scale and mixing trough', 'Skip for now'],
  },
  {
    title: 'What is your daily feed budget?',
    help: 'Give an estimate in rupees per day for this group.',
    type: 'number',
    field: 'dailyBudget',
    label: 'Daily budget',
    unit: '₹ per day',
  },
  {
    title: 'Is there anything we should work around?',
    help: 'Tell us if you prefer particular ingredients or have storage or feeding constraints.',
    type: 'choice',
    options: ['Use available ingredients first', 'No other constraints'],
  },
]

const formatNumber = (value) => Number(value).toLocaleString('en-IN', { maximumFractionDigits: 1 })

function initialResponses(animal) {
  return {
    species: animal.species,
    bodyWeightKg: animal.bodyWeightKg ?? '',
    milkYieldLPerDay: animal.milkYieldLPerDay ?? '',
    lactationStage: animal.lactationStage === 'Dry' ? 'Dry' : 'Milking',
    animalCount: '1',
    ingredientIds: [],
    equipment: 'Scale and mixing trough',
    dailyBudget: '150',
    constraints: 'Use available ingredients first',
  }
}

function AssistantIntroduction({ onStart, onBrowse }) {
  const { t } = useTranslation()
  return (
    <>
      <PageHeading
        eyebrow="GUIDED ASSISTANCE"
        title="PashuFeed Smart Ration Assistant"
        description="Get help understanding your livestock’s feed requirements and discover suitable feed combinations."
      />
      <section className="herd-panel ration-intro">
        <img src={rationPhoto} alt="Feed ingredients shown as an example, not a formulated ration" />
        <div className="ration-intro-copy">
          <span className="herd-tag">{t('Planning conversation')}</span>
          <h2>{t('Start with your animal and the feed you have')}</h2>
          <p>{t('Answer one question at a time. Your responses describe the herd; validated nutrition data and a formulation engine are needed to calculate feed amounts.')}</p>
          <div className="herd-actions">
            <button type="button" className="primary-button" onClick={onStart}>{t('Start guided planning')}</button>
            <button type="button" className="secondary-button" onClick={onBrowse}>{t('Browse ingredients')}</button>
          </div>
        </div>
      </section>
      <div className="ration-safety-note">
        <strong>{t('No feed prescription is generated.')}</strong>
        <p>{t('This demo does not calculate nutrient requirements or a nutritionally complete ration. Consult a qualified animal nutritionist for special dietary or health conditions.')}</p>
      </div>
      <DemoDataNotice>{t('Animal, ingredient and price examples are illustrative local demo data. No sensor readings, live inventory or validated formulation engine are connected.')}</DemoDataNotice>
    </>
  )
}

function AnimalChoice({ animals, selectedAnimalId, onSelect, onContinue, onAddAnimal }) {
  const { t } = useTranslation()
  return (
    <>
      <PageHeading
        eyebrow="GUIDED ASSISTANCE / ANIMAL & FEED PROFILE"
        title={t('Choose an animal')}
        description={t('Select the profile whose feeding needs you want to discuss.')}
      />
      {animals.length ? (
        <section className="herd-panel ration-animal-choice">
          <div className="ration-choice-list">
            {animals.map((animal) => (
              <label className={`ration-animal-option${selectedAnimalId === animal.recordId ? ' selected' : ''}`} key={animal.recordId}>
                <input
                  type="radio"
                  name="ration-animal"
                  value={animal.recordId}
                  checked={selectedAnimalId === animal.recordId}
                  onChange={() => onSelect(animal.recordId)}
                />
                <span>
                  <strong>{t(animal.name)} · {animal.tagId}</strong>
                  <small>{t(animal.species)} · {animal.bodyWeightKg ? `${animal.bodyWeightKg} kg` : t('Weight not provided')} · {t(animal.lactationStage || 'Stage not provided')}</small>
                </span>
              </label>
            ))}
          </div>
          <div className="herd-actions">
            <button type="button" className="primary-button" disabled={!selectedAnimalId} onClick={onContinue}>{t('Continue with this animal')}</button>
            <button type="button" className="secondary-button" onClick={onAddAnimal}>{t('Add an animal')}</button>
          </div>
        </section>
      ) : (
        <section className="herd-panel herd-empty">
          <h2>{t('Add an animal before planning')}</h2>
          <p>{t('Animal information is needed to start the guided conversation.')}</p>
          <button type="button" className="primary-button" onClick={onAddAnimal}>{t('Add an animal')}</button>
        </section>
      )}
      <DemoDataNotice>{t('This guided conversation collects profile details only. It does not calculate a ration.')}</DemoDataNotice>
    </>
  )
}

function RationQuestion({ index, response, onResponse, onBack, onNext, onExit, ingredients = [] }) {
  const { t } = useTranslation()
  const question = questions[index]
  const field = question.field ?? fieldForQuestion(index)

  return (
    <>
      <PageHeading
        eyebrow="GUIDED ASSISTANCE / ANIMAL & FEED PROFILE"
        title="PashuFeed Smart Ration Assistant"
        description="Get help understanding your livestock’s feed requirements and discover suitable feed combinations."
      />
      <section className="herd-panel ration-question-card">
        <span className="ration-question-count">{t('QUESTION')} {index + 1} {t('OF')} {questions.length}</span>
        <div className="ration-question-prompt">
          <span>{t('PashuFeed Smart Ration Assistant')}</span>
          <h2>{t(question.title)}</h2>
        </div>
        <p className="ration-question-help">{t(question.help)}</p>
        {question.type === 'choice' && (
          <div className="ration-answer-options">
            {question.options.map((option) => (
              <button
                type="button"
                key={option}
                className={response[field] === option ? 'primary-button' : 'secondary-button'}
                onClick={() => onResponse(field, option)}
              >
                {t(option)}
              </button>
            ))}
          </div>
        )}
        {question.type === 'number' && (
          <label className="ration-number-field">
            <span>{t(question.label)}</span>
            <div className="ration-number-input">
              <input
                type="number"
                min={index === 4 ? '1' : '0'}
                max={index === 7 ? '1000000' : index === 4 ? '1000' : '2000'}
                step="0.1"
                value={response[question.field]}
                onChange={(event) => onResponse(question.field, event.target.value)}
                aria-label={t(question.label)}
              />
              <span>{t(question.unit)}</span>
            </div>
          </label>
        )}
        {question.type === 'ingredients' && (
          <div className="ration-ingredient-options">
            {ingredients.map((ingredient) => {
              const checked = response.ingredientIds.includes(ingredient.id)

              return (
                <label
                  className={checked ? 'ration-ingredient-option selected' : 'ration-ingredient-option'}
                  key={ingredient.id}
                >
                  <input
                    type="checkbox"
                    checked={checked}
                    onChange={() => {
                      const next = checked
                        ? response.ingredientIds.filter((id) => id !== ingredient.id)
                        : [...response.ingredientIds, ingredient.id]

                      onResponse('ingredientIds', next)
                    }}
                  />
                  <span>{t(ingredient.name)}</span>
                  <small>{ingredient.price} · {ingredient.availability}</small>
                </label>
              )
            })}
          </div>
        )}
      </section>
      <div className="herd-actions ration-question-actions">
        <button type="button" className="secondary-button" onClick={onBack}>{t('Back')}</button>
        <button type="button" className="secondary-button" onClick={onExit}>{t('Exit to dashboard')}</button>
        <button type="button" className="primary-button" onClick={onNext}>{t(index === questions.length - 1 ? 'Review plan preview' : 'Continue')}</button>
      </div>
    </>
  )
}

function fieldForQuestion(index) {
  if (index === 0) return 'species'
  if (index === 3) return 'lactationStage'
  if (index === 6) return 'equipment'
  return 'constraints'
}

function ReferenceNutritionPanel() {
  const { t } = useTranslation()
  return (
    <section className="herd-panel ration-nutrition-panel">
      <h2>{t('Estimated nutritional composition')}</h2>
      <p className="ration-muted-copy">{t('Reference-based values only. No ingredient reference profiles are available in this demo.')}</p>
      <dl className="ration-nutrient-list">
        {nutrientNames.map((name) => (
          <div key={name}>
            <dt>{t(name)}</dt>
            <dd>{t('Unavailable')}</dd>
          </div>
        ))}
      </dl>
      <p className="ration-footnote">{t('These values are not sensor measurements. A validated ingredient database or laboratory report would be needed for estimates.')}</p>
    </section>
  )
}

function DryMatterCalculator() {
  const { t } = useTranslation()
  const [sampleWeight, setSampleWeight] = useState('')
  const [moisture, setMoisture] = useState('')
  const valid = sampleWeight !== '' && moisture !== ''
    && Number(sampleWeight) >= 0
    && Number(moisture) >= 0
    && Number(moisture) <= 100
  const dryMatter = valid ? Number(sampleWeight) * (100 - Number(moisture)) / 100 : null

  return (
    <section className="herd-panel ration-dm-panel">
      <h2>{t('Dry matter calculator')}</h2>
      <p className="ration-muted-copy">{t('Optional illustrative calculation using manually entered sample values.')}</p>
      <div className="ration-dm-fields">
        <label className="herd-field">
          <span>{t('Sample weight (g)')}</span>
          <input type="number" min="0" step="0.1" value={sampleWeight} onChange={(event) => setSampleWeight(event.target.value)} placeholder={t('Enter sample weight')} />
        </label>
        <label className="herd-field">
          <span>{t('Moisture (%)')}</span>
          <input type="number" min="0" max="100" step="0.1" value={moisture} onChange={(event) => setMoisture(event.target.value)} placeholder={t('Enter moisture percentage')} />
        </label>
      </div>
      <div className="ration-dm-result" aria-live="polite">
        <span>{t('Dry matter')}</span>
        <strong>{dryMatter === null ? t('Unavailable until both values are entered') : `${formatNumber(dryMatter)} g`}</strong>
      </div>
      <p className="ration-footnote">{t('DM (g) = Sample Weight (g) × (100 − Moisture %) / 100. Inputs are user-entered; this demo has no moisture sensor reading.')}</p>
    </section>
  )
}

function AnimalSummary({ animal, responses }) {
  const { t } = useTranslation()
  const items = [
    [t('Animal type'), t(responses.species)],
    [t('Body weight and production'), `${responses.bodyWeightKg ? `${responses.bodyWeightKg} kg` : t('Weight not provided')} · ${responses.milkYieldLPerDay || '0'} L/day`],
    [t('Lactation stage'), t(responses.lactationStage || 'Not provided')],
    [t('Group size and daily budget'), `${responses.animalCount || '1'} ${t(Number(responses.animalCount) === 1 ? 'animal' : 'animals')} · ₹${responses.dailyBudget || '0'} ${t('per day')}`],
  ]

  return (
    <section className="herd-panel ration-animal-summary">
      <h2>{t('Animal profile')}</h2>
      <dl>
        {items.map(([label, value]) => (
          <div key={label}>
            <dt>{label}</dt>
            <dd>{value}</dd>
          </div>
        ))}
      </dl>
      <p className="ration-footnote">{t('Profile details are farmer-entered demo information and are not independently verified.')}</p>
      {animal && <span className="herd-tag">{t(animal.name)} · {animal.tagId}</span>}
    </section>
  )
}

function ingredientPricePerKg(id, ingredients) {
  const ingredient = ingredients.find((item) => item.id === id)
  const price = ingredient?.price ?? ''
  const amount = Number(price.replace(/[^\d.]/g, ''))
  return Number.isFinite(amount) && amount >= 0 ? amount : null
}

function IngredientMix({ ingredientIds, quantities, onQuantityChange, editable, ingredients = [] }) {
  const { t } = useTranslation()
  const rows = ingredientIds.map((id) => ({
    id,
    ingredient: ingredients.find((item) => item.id === id),
    quantity: quantities[id] ?? '',
    price: ingredientPricePerKg(id, ingredients),
  })).filter((row) => row.ingredient)
  const amounts = rows.map((row) => Number(row.quantity))
  const allEntered = rows.length > 0 && rows.every((row) => row.quantity !== '' && Number.isFinite(Number(row.quantity)) && Number(row.quantity) >= 0 && row.price !== null)
  const totalQuantity = amounts.reduce((sum, amount) => sum + (Number.isFinite(amount) && amount > 0 ? amount : 0), 0)
  const totalCost = allEntered ? rows.reduce((sum, row) => sum + Number(row.quantity) * row.price, 0) : null

  return (
    <section className="herd-panel ration-mix-panel">
      <h2>{t('Example ingredient mix layout — not a recommendation')}</h2>
      {rows.length ? (
        <>
          <p className="ration-muted-copy">{t('Enter quantities to see the mix you entered. No quantities are suggested or calculated by this demo.')}</p>
          <div className="ration-mix-list">
            {rows.map(({ id, ingredient, quantity, price }) => {
              const amount = Number(quantity)
              const share = totalQuantity > 0 && Number.isFinite(amount) && amount > 0 ? (amount / totalQuantity) * 100 : 0
              return (
                <div className="ration-mix-row" key={id}>
                  <div className="ration-mix-row-heading">
                    <strong>{t(ingredient.name)}</strong>
                    <span>{price === null ? t('Demo price unavailable') : `${ingredient.price} · ${t('demo listing')}`}</span>
                  </div>
                  <div className="ration-mix-row-controls">
                    {editable
                      ? <label className="ration-quantity-field">
                        <span className="visually-hidden">{ingredient.name} quantity in kg</span>
                        <input type="number" min="0" step="0.1" value={quantity} onChange={(event) => onQuantityChange(id, event.target.value)} placeholder={t('Enter kg')} />
                        <span>{t('kg')}</span>
                      </label>
                      : <span className="ration-saved-quantity">{quantity || t('Not entered')}{quantity ? ` ${t('kg')}` : ''}</span>}
                    <div className="ration-share-track" aria-hidden="true">
                      <span style={{ width: `${share}%` }} />
                    </div>
                    <small>{totalQuantity > 0 && share > 0 ? `${share.toFixed(1)}% ${t('of entered mix by weight')}` : t('Quantity and share pending')}</small>
                  </div>
                </div>
              )
            })}
          </div>
          <div className="ration-cost-estimate">
            <span>{t('Estimated ingredient cost for entered quantities')}</span>
            <strong>{totalCost === null ? t('Enter quantities to estimate') : `₹${totalCost.toFixed(2)}`}</strong>
          </div>
          <p className="ration-footnote">{t('Arithmetic uses illustrative listing prices only. It is not a daily feed-cost recommendation and does not include other costs.')}</p>
        </>
      ) : (
        <p className="ration-muted-copy">{t('No ingredients selected. Go back to choose what is available on your farm.')}</p>
      )}
    </section>
  )
}

function PreviewActions({ onSave, onEdit, onBrowse, onAnimals, saved }) {
  const { t } = useTranslation()
  return (
    <div className="herd-actions ration-preview-actions">
      {!saved && <button type="button" className="primary-button" onClick={onBrowse}>{t('Find these ingredients')}</button>}
      {!saved && <button type="button" className="secondary-button" onClick={onSave}>{t('Save ration plan')}</button>}
      {!saved && <button type="button" className="secondary-button" onClick={onAnimals}>{t('Edit animal details')}</button>}
      {!saved && <button type="button" className="secondary-button" onClick={onEdit}>{t('Edit responses')}</button>}
    </div>
  )
}

function PlanPreview({
  animal,
  responses,
  quantities,
  ingredients = [],
  onQuantityChange,
  onSave,
  onEdit,
  onBrowse,
  onAnimals,
  savedPlan,
}) {
  const { t } = useTranslation()
  const saved = Boolean(savedPlan)
  const profile = saved ? savedPlan.animal : animal
  const planResponses = saved ? savedPlan.responses : responses
  const ingredientIds = saved ? savedPlan.ingredientIds : responses.ingredientIds
  const planQuantities = saved ? savedPlan.quantities : quantities
  const shareResponses = planResponses ?? responses

  return (
    <>
      <PageHeading
        eyebrow={t('BUYING WORKSPACE')}
        title={t(saved ? 'Saved draft preview' : 'Your ration plan preview')}
        description={t('Preliminary estimates only. No validated formulation engine is connected to this prototype.')}
      />
      <AnimalSummary animal={profile} responses={shareResponses} />
      {!saved && (
        <div className="ration-unavailable-notice">
          <strong>{t('No ration was calculated')}</strong>
          <p>{t('Daily dry matter and nutrient targets, suggested kilograms, proportions, daily cost and possible nutrient gaps are unavailable without a validated result. Do not feed from this screen.')}</p>
        </div>
      )}
      <IngredientMix
        ingredientIds={ingredientIds ?? []}
        quantities={planQuantities ?? {}}
        onQuantityChange={onQuantityChange}
        editable={!saved}
      />
      <ReferenceNutritionPanel />
      {!saved && <DryMatterCalculator />}
      <section className="ration-availability">
        <h2>{t('Ingredient availability')}</h2>
        <p>{t('Availability and prices are based on the connected backend inventory.')}</p>

        {ingredients
          .filter((item) => (ingredientIds ?? []).includes(item.id))
          .map((item) => (
            <div className="ration-availability-row" key={item.id}>
              <div>
                <strong>{t(item.name)} · {t(item.seller ?? 'Seller')}</strong>
                <span>{t(item.location ?? 'Location')} · {item.price}</span>
              </div>
              <button type="button" className="secondary-button" onClick={onBrowse}>
                {t('View listing')}
              </button>
            </div>
          ))}
      </section>
      <div className="ration-unavailable-notice ration-considerations">
        <strong>{t('Important feeding considerations')}</strong>
        <p>{t('This does not replace professional advice. Consult a qualified animal nutritionist for special dietary or health conditions.')}</p>
      </div>
      <PreviewActions
        saved={saved}
        onSave={onSave}
        onEdit={onEdit}
        onBrowse={onBrowse}
        onAnimals={onAnimals}
      />
      <DemoDataNotice>{t('All ingredient selections, prices and calculations are illustrative. This page does not determine nutritional balance or recommend feeding amounts.')}</DemoDataNotice>
    </>
  )
}

function SavedPlanPreview({ plan, onClose, onNewPlan, onBrowse, ingredients = [] }) {
  const { t } = useTranslation()
  const ingredientIds = plan.ingredientIds ?? []
  return (
    <>
      <PageHeading
        eyebrow={t('DRAFT PLAN')}
        title={t('Saved plan preview')}
        description={t('This draft is for review only and cannot be used as a feeding prescription.')}
      >
        <button type="button" className="secondary-button" onClick={onClose}>{t('Back to plans')}</button>
      </PageHeading>
      <AnimalSummary animal={plan.animal} responses={plan.responses} />
      <IngredientMix
        ingredientIds={ingredientIds}
        quantities={plan.quantities ?? {}}
        editable={false}
        ingredients={ingredients}
      />
      <ReferenceNutritionPanel />
      <div className="ration-unavailable-notice">
        <strong>{t('Draft only — no ration was calculated')}</strong>
        <p>{t('Nutrition targets and feeding amounts remain unavailable without validated data and a formulation engine.')}</p>
      </div>
      <div className="herd-actions">
        <button type="button" className="primary-button" onClick={onNewPlan}>{t('Start a new plan')}</button>
        <button type="button" className="secondary-button" onClick={onBrowse}>{t('Browse ingredients')}</button>
      </div>
    </>
  )
}

function RationPlanList({ plans, onOpen, onNewPlan }) {
  const { t } = useTranslation()
  return (
    <>
      <PageHeading
        eyebrow={t('BUYING WORKSPACE')}
        title={t('My Ration Plans')}
        description={t('Keep draft and validated ration plans separate.')}
      />
      {plans.length ? (
        <section className="herd-panel ration-plan-list">
          {plans.map((plan) => (
            <article className="ration-plan-row" key={plan.id}>
              <div>
                <span className="herd-tag">{t('Draft only')}</span>
                <h2>{t(plan.title ?? `${plan.animal?.name ?? 'Animal'} · feed profile`)}</h2>
                <p>{plan.responses?.animalCount ?? '1'} {t('animal')} · ₹{plan.responses?.dailyBudget ?? '0'}{t('/day budget')}</p>
                <small>{t('Saved in this browser session · No ration calculated')}</small>
              </div>
              <button type="button" className="secondary-button" onClick={() => onOpen(plan)}>{t('Open preview')}</button>
            </article>
          ))}
        </section>
      ) : (
        <section className="ration-unavailable-notice">
          <strong>{t('No draft plans yet')}</strong>
          <p>{t('Start a guided conversation to create a local draft. Saving a draft does not calculate or validate a ration.')}</p>
        </section>
      )}
      <div className="ration-unavailable-notice">
        <strong>{t('No finalized ration plans')}</strong>
        <p>{t('A draft cannot be used as a feeding prescription.')}</p>
      </div>
      <button type="button" className="primary-button" onClick={onNewPlan}>{t('Start a new plan')}</button>
      <DemoDataNotice>{t('Plans are stored in React state for this demo session and are not sent to a server.')}</DemoDataNotice>
    </>
  )
}

function RationPlanning({ activeNav, mode, animals, ingredients = [], selectedAnimalId, setSelectedAnimalId, plans, onSavePlan, onNavigate }) {
  const [assistantScreen, setAssistantScreen] = useState('intro')
  const [responses, setResponses] = useState({})
  const [questionIndex, setQuestionIndex] = useState(0)
  const [quantities, setQuantities] = useState({})
  const [savedPlan, setSavedPlan] = useState(null)
  const selectedAnimal = animals.find((animal) => animal.recordId === selectedAnimalId)

  const startWithAnimal = () => {
    if (!selectedAnimal) return
    setResponses(initialResponses(selectedAnimal))
    setQuantities({})
    setQuestionIndex(0)
    setAssistantScreen('questions')
  }

  const browseIngredients = () => onNavigate(mode === 'Selling' ? 'Feed Inventory' : 'Browse Ingredients')
  const newPlan = () => {
    setSavedPlan(null)
    setAssistantScreen('select-animal')
    onNavigate('Smart Ration Assistant')
  }

  if (activeNav === 'My Ration Plans') {
    if (assistantScreen === 'saved-preview' && savedPlan) {
      return (
        <SavedPlanPreview
          plan={savedPlan}
          ingredients={ingredients}
          onClose={() => setAssistantScreen('plans')}
          onNewPlan={newPlan}
          onBrowse={browseIngredients}
        />
      )
    }
    return (
      <RationPlanList
        plans={plans}
        onOpen={(plan) => { setSavedPlan(plan); setAssistantScreen('saved-preview') }}
        onNewPlan={newPlan}
      />
    )
  }

  if (assistantScreen === 'questions') {
    return (
      <RationQuestion
        index={questionIndex}
        ingredients={ingredients}
        response={responses}
        onResponse={(field, value) => setResponses((current) => ({ ...current, [field]: value }))}
        onBack={() => {
          if (questionIndex === 0) setAssistantScreen('select-animal')
          else setQuestionIndex((current) => current - 1)
        }}
        onNext={() => {
          if (questionIndex < questions.length - 1) {
            setQuestionIndex((current) => current + 1)
            return
          }
          setQuantities(Object.fromEntries((responses.ingredientIds ?? []).map((id) => [id, ''])))
          setAssistantScreen('preview')
        }}
        onExit={() => onNavigate('Overview')}
      />
    )
  }

  if (assistantScreen === 'select-animal') {
    return (
      <AnimalChoice
        animals={animals}
        selectedAnimalId={selectedAnimalId}
        onSelect={setSelectedAnimalId}
        onContinue={startWithAnimal}
        onAddAnimal={() => onNavigate('My Animals')}
      />
    )
  }

  if (assistantScreen === 'preview' && selectedAnimal) {
    return (
      <PlanPreview
        animal={selectedAnimal}
        ingredients={ingredients}
        responses={responses}
        quantities={quantities}
        onQuantityChange={(id, value) => setQuantities((current) => ({ ...current, [id]: value }))}
        onSave={() => {
          const plan = onSavePlan({
            animal: { ...selectedAnimal },
            responses: { ...responses },
            ingredientIds: [...(responses.ingredientIds ?? [])],
            quantities: { ...quantities },
          })
          setSavedPlan(plan)
          setAssistantScreen('plans')
          onNavigate('My Ration Plans')
        }}
        onEdit={() => { setQuestionIndex(5); setAssistantScreen('questions') }}
        onBrowse={browseIngredients}
        onAnimals={() => onNavigate('My Animals')}
      />
    )
  }

  return (
    <AssistantIntroduction
      onStart={() => {
        if (!animals.some((animal) => animal.recordId === selectedAnimalId)) {
          setSelectedAnimalId(animals[0]?.recordId ?? '')
        }
        setAssistantScreen('select-animal')
      }}
      onBrowse={browseIngredients}
    />
  )
}

export default RationPlanning
