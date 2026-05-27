// testData/hseqData.ts

export const hseqData = {

  // Used by TC-HSEQ-001 (valid SWMS submission)
  validSwms: {
    hazardDescription: 'Working at height — scaffolding in place',
    controlMeasures:   'Full body harness, spotter required at all times',
    workerName:        'John Smith',
  },

  // Used by TC-HSEQ-002 (missing mandatory field)
  swmsMissingHazard: {
    controlMeasures: 'Harness and spotter required',
    workerName:      'Jane Doe',
    // hazardDescription intentionally omitted
    missingField:    'hazardDescription',
    expectedError:   'This field is required',
  },

};