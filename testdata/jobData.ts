// testData/jobData.ts

export const jobData = {

  // Used by TC-JOB-001
  newResidentialJob: {
    title:          'Bathroom Reno — 12 Oak St',
    trade:          'Elite Plumbing',
    scheduledStart: 'tomorrow',
  },

  // Used by TC-JOB-002 (status transition)
  statusTransitions: {
    from: 'Active',
    to:   'In Progress',
    expectedAuditText: 'Status changed to In Progress',
  },

};