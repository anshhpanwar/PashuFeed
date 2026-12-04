import AnimalManagement from './AnimalManagement'
import RationPlanning from './RationPlanning'
import './herd-planning.css'

function HerdPlanningWorkspace({
  activeNav,
  mode,
  animals,
  ingredients = [],
  selectedAnimalId,
  setSelectedAnimalId,
  plans,
  onSaveAnimal,
  onSavePlan,
  onNavigate,
}) {
  if (activeNav === 'My Animals') {
    return (
      <AnimalManagement
        animals={animals}
        
        onSaveAnimal={onSaveAnimal}
        onSelectForPlanning={(animal) => {
          setSelectedAnimalId(animal.recordId)
          onNavigate('Smart Ration Assistant')
        }}
      />
    )
  }

  if (activeNav === 'Smart Ration Assistant' || activeNav === 'My Ration Plans') {
    return (
      <RationPlanning
        activeNav={activeNav}
        mode={mode}
        animals={animals}
        ingredients={ingredients}
        selectedAnimalId={selectedAnimalId}
        setSelectedAnimalId={setSelectedAnimalId}
        plans={plans}
        onSavePlan={onSavePlan}
        onNavigate={onNavigate}
      />
    )
  }

  return null
}

export default HerdPlanningWorkspace
