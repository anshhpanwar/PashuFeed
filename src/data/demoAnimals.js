import gauriPhoto from '../assets/animal-gauri.jpeg'

export const initialDemoAnimals = [
  {
    recordId: 'animal-gauri',
    name: 'Gauri',
    tagId: 'C-001',
    species: 'Cow',
    breed: '',
    age: '',
    bodyWeightKg: 420,
    milkYieldLPerDay: 10,
    lactationStage: 'Milking',
    notes: 'Example animal profile for local UI testing.',
    photo: gauriPhoto,
  },
  {
    recordId: 'animal-kali',
    name: 'Kali',
    tagId: 'B-002',
    species: 'Buffalo',
    breed: '',
    age: '',
    bodyWeightKg: 510,
    milkYieldLPerDay: 0,
    lactationStage: 'Dry',
    notes: 'Example animal profile for local UI testing.',
  },
]

export const initialDemoRationPlans = [
  {
    id: 'demo-ration-draft',
    title: 'Animal & feed profile',
    animal: initialDemoAnimals[0],
    responses: {
      species: 'Cow',
      bodyWeightKg: 420,
      milkYieldLPerDay: 10,
      lactationStage: 'Milking',
      animalCount: '1',
      dailyBudget: '150',
      ingredientIds: ['bajra', 'moth-bean', 'wheat-straw'],
    },
    ingredientIds: ['bajra', 'moth-bean', 'wheat-straw'],
    quantities: {},
  },
]
