
// API Configuration

const API_BASE_URL = 'http://localhost:8000/api'; 

// Helper function for API calls
const apiCall = async (endpoint, method = 'GET', body = null, requiresAuth = true) => {
  const headers = {
    'Content-Type': 'application/json',
  };

  
  if (requiresAuth) {
    const token = localStorage.getItem('authToken');
    if (token) {
      headers['Authorization'] = `Bearer ${token}`;
    }
  }

  const config = {
    method,
    headers,
  };

  if (body && method !== 'GET') {
    config.body = JSON.stringify(body);
  }

  try {
    const response = await fetch(`${API_BASE_URL}${endpoint}`, config);
    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || 'API request failed');
    }

    return data;
  } catch (error) {
    console.error('API Error:', error);
    throw error;
  }
};


// PERSON 1: Authentication & Infrastructure

export const authAPI = {
  // Login
  login: async (email, password) => {
    return apiCall('/auth/login', 'POST', { email, password }, false);
  },

  // Register
  register: async (userData) => {
    return apiCall('/auth/register', 'POST', userData, false);
  },

  // Forgot Password
  forgotPassword: async (email) => {
    return apiCall('/auth/forgot-password', 'POST', { email }, false);
  },

  // Reset Password
  resetPassword: async (token, password) => {
    return apiCall('/auth/reset-password', 'POST', { token, password }, false);
  },

  // Get Current User Profile
  getProfile: async () => {
    return apiCall('/auth/profile', 'GET');
  },

  // Update Profile
  updateProfile: async (profileData) => {
    return apiCall('/auth/profile', 'PUT', profileData);
  },

  // Change Password
  changePassword: async (passwordData) => {
    return apiCall('/auth/change-password', 'PUT', passwordData);
  },

  // Logout
  logout: async () => {
    const result = await apiCall('/auth/logout', 'POST');
    localStorage.removeItem('authToken');
    localStorage.removeItem('userRole');
    return result;
  }
};


// PERSON 2: Events & Public Pages (Conferences)

export const eventsAPI = {
  // Get All Events/Conferences (Public)
  getAllEvents: async (filters = {}) => {
    const queryParams = new URLSearchParams(filters).toString();
    return apiCall(`/conferences?${queryParams}`, 'GET', null, false);
  },

  // Get Event/Conference Details
  getEventById: async (eventId) => {
    return apiCall(`/conferences/${eventId}`, 'GET', null, false);
  },

  // Get Event Program
  getEventProgram: async (eventId) => {
    return apiCall(`/conferences/${eventId}/program`, 'GET', null, false);
  },

  // Get Event Sessions
  getEventSessions: async (eventId) => {
    return apiCall(`/conferences/${eventId}/sessions`, 'GET', null, false);
  },

  // Get Session Details
  getSessionDetails: async (sessionId) => {
    return apiCall(`/sessions/${sessionId}`, 'GET', null, false);
  },

  // Contact Form Submission
  submitContactForm: async (formData) => {
    return apiCall('/contact', 'POST', formData, false);
  }
};


// PERSON 3: Event Management (Organizer)

export const organizerAPI = {
  // Get Organizer Dashboard Stats
  getDashboard: async () => {
    return apiCall('/conferences/dashboard', 'GET');
  },

  // Create Event/Conference
  createEvent: async (eventData) => {
    return apiCall('/conferences', 'POST', eventData);
  },

  // Update Event/Conference
  updateEvent: async (eventId, eventData) => {
    return apiCall(`/conferences/${eventId}`, 'PUT', eventData);
  },

  // Delete Event/Conference
  deleteEvent: async (eventId) => {
    return apiCall(`/conferences/${eventId}`, 'DELETE');
  },

  // Get My Events/Conferences
  getMyEvents: async () => {
    return apiCall('/conferences/my-conferences', 'GET');
  },

  // Session Management
  createSession: async (eventId, sessionData) => {
    return apiCall(`/conferences/${eventId}/sessions`, 'POST', sessionData);
  },

  updateSession: async (sessionId, sessionData) => {
    return apiCall(`/sessions/${sessionId}`, 'PUT', sessionData);
  },

  deleteSession: async (sessionId) => {
    return apiCall(`/sessions/${sessionId}`, 'DELETE');
  },

  // Committee Management
  addCommitteeMember: async (eventId, memberData) => {
    return apiCall(`/conferences/${eventId}/committee`, 'POST', memberData);
  },

  removeCommitteeMember: async (eventId, memberId) => {
    return apiCall(`/conferences/${eventId}/committee/${memberId}`, 'DELETE');
  },

  // Speakers Management
  addSpeaker: async (eventId, speakerData) => {
    return apiCall(`/conferences/${eventId}/speakers`, 'POST', speakerData);
  },

  updateSpeaker: async (speakerId, speakerData) => {
    return apiCall(`/speakers/${speakerId}`, 'PUT', speakerData);
  },

  deleteSpeaker: async (speakerId) => {
    return apiCall(`/speakers/${speakerId}`, 'DELETE');
  },

  // Participants Management
  getParticipants: async (eventId) => {
    return apiCall(`/conferences/${eventId}/participants`, 'GET');
  },

  getRegistrations: async (eventId) => {
    return apiCall(`/conferences/${eventId}/registrations`, 'GET');
  },

  approveRegistration: async (registrationId) => {
    return apiCall(`/registrations/${registrationId}/approve`, 'POST');
  },

  rejectRegistration: async (registrationId) => {
    return apiCall(`/registrations/${registrationId}/reject`, 'POST');
  },

  // Event Statistics
  getEventStats: async (eventId) => {
    return apiCall(`/conferences/${eventId}/statistics`, 'GET');
  },

  exportReport: async (eventId, reportType) => {
    return apiCall(`/conferences/${eventId}/export/${reportType}`, 'GET');
  }
};


// PERSON 4: Research Papers & Evaluation

export const papersAPI = {
  // Submit Paper
  submitPaper: async (eventId, paperData) => {
    return apiCall(`/conferences/${eventId}/submissions`, 'POST', paperData);
  },

  // Get My Submissions
  getMySubmissions: async () => {
    return apiCall('/submissions/my-submissions', 'GET');
  },

  // Get Submission Details
  getSubmissionById: async (submissionId) => {
    return apiCall(`/submissions/${submissionId}`, 'GET');
  },

  // Update Submission
  updateSubmission: async (submissionId, paperData) => {
    return apiCall(`/submissions/${submissionId}`, 'PUT', paperData);
  },

  // Delete Submission
  deleteSubmission: async (submissionId) => {
    return apiCall(`/submissions/${submissionId}`, 'DELETE');
  },

  // Upload Paper File
  uploadPaperFile: async (submissionId, file) => {
    const formData = new FormData();
    formData.append('file', file);
    return apiCall(`/submissions/${submissionId}/upload`, 'POST', formData);
  }
};

export const evaluationAPI = {
  // Get Evaluator Dashboard
  getEvaluatorDashboard: async () => {
    return apiCall('/evaluations/dashboard', 'GET');
  },

  // Get Papers to Evaluate
  getPapersToEvaluate: async () => {
    return apiCall('/evaluations/assigned', 'GET');
  },

  // Submit Evaluation
  submitEvaluation: async (paperId, evaluationData) => {
    return apiCall(`/evaluations/${paperId}`, 'POST', evaluationData);
  },

  // Get Evaluation Form
  getEvaluationForm: async (paperId) => {
    return apiCall(`/evaluations/${paperId}/form`, 'GET');
  },

  // Update Evaluation
  updateEvaluation: async (evaluationId, evaluationData) => {
    return apiCall(`/evaluations/${evaluationId}`, 'PUT', evaluationData);
  },

  // Get Evaluation Report
  getEvaluationReport: async (paperId) => {
    return apiCall(`/evaluations/${paperId}/report`, 'GET');
  }
};

export const paperManagementAPI = {
  // Get All Submissions (Admin/Organizer)
  getAllSubmissions: async (eventId) => {
    return apiCall(`/conferences/${eventId}/submissions`, 'GET');
  },

  // Assign Evaluators
  assignEvaluator: async (submissionId, evaluatorId) => {
    return apiCall(`/evaluations/${submissionId}/assign`, 'POST', { evaluatorId });
  },

  // Accept Paper
  acceptPaper: async (submissionId) => {
    return apiCall(`/submissions/${submissionId}/accept`, 'POST');
  },

  // Reject Paper
  rejectPaper: async (submissionId, reason) => {
    return apiCall(`/submissions/${submissionId}/reject`, 'POST', { reason });
  },

  // Get Paper Statistics
  getPaperStats: async (eventId) => {
    return apiCall(`/conferences/${eventId}/submissions/stats`, 'GET');
  }
};


// PERSON 5: Workshops & Interactive Features

export const workshopsAPI = {
  // Get All Workshops
  getAllWorkshops: async (eventId) => {
    return apiCall(`/conferences/${eventId}/workshops`, 'GET', null, false);
  },

  // Get Workshop Details
  getWorkshopById: async (workshopId) => {
    return apiCall(`/workshops/${workshopId}`, 'GET', null, false);
  },

  // Create Workshop (Organizer)
  createWorkshop: async (eventId, workshopData) => {
    return apiCall(`/conferences/${eventId}/workshops`, 'POST', workshopData);
  },

  // Update Workshop
  updateWorkshop: async (workshopId, workshopData) => {
    return apiCall(`/workshops/${workshopId}`, 'PUT', workshopData);
  },

  // Delete Workshop
  deleteWorkshop: async (workshopId) => {
    return apiCall(`/workshops/${workshopId}`, 'DELETE');
  },

  // Register for Workshop
  registerForWorkshop: async (workshopId) => {
    return apiCall(`/workshops/${workshopId}/register`, 'POST');
  }
};

export const registrationAPI = {
  // Register for Event/Conference
  registerForEvent: async (eventId, registrationData) => {
    return apiCall(`/conferences/${eventId}/register`, 'POST', registrationData);
  },

  // Get My Registrations
  getMyRegistrations: async () => {
    return apiCall('/registrations', 'GET');
  },

  // Cancel Registration
  cancelRegistration: async (registrationId) => {
    return apiCall(`/registrations/${registrationId}/cancel`, 'POST');
  },

  // Get Registration Details
  getRegistrationDetails: async (registrationId) => {
    return apiCall(`/registrations/${registrationId}`, 'GET');
  }
};

export const interactiveAPI = {
  // Join Live Session
  joinLiveSession: async (sessionId) => {
    return apiCall(`/sessions/${sessionId}/join`, 'POST');
  },

  // Leave Live Session
  leaveLiveSession: async (sessionId) => {
    return apiCall(`/sessions/${sessionId}/leave`, 'POST');
  },

  // Q&A - Submit Question
  submitQuestion: async (sessionId, question) => {
    return apiCall(`/sessions/${sessionId}/questions`, 'POST', { question });
  },

  // Q&A - Get Questions
  getQuestions: async (sessionId) => {
    return apiCall(`/sessions/${sessionId}/questions`, 'GET');
  },

  // Q&A - Upvote Question
  upvoteQuestion: async (questionId) => {
    return apiCall(`/questions/${questionId}/upvote`, 'POST');
  },

  // Polls - Get Active Polls
  getActivePolls: async (sessionId) => {
    return apiCall(`/sessions/${sessionId}/polls`, 'GET');
  },

  // Polls - Submit Vote
  submitVote: async (pollId, optionId) => {
    return apiCall(`/polls/${pollId}/vote`, 'POST', { optionId });
  },

  // Polls - Get Results
  getPollResults: async (pollId) => {
    return apiCall(`/polls/${pollId}/results`, 'GET');
  },

  // Create Poll (Organizer)
  createPoll: async (sessionId, pollData) => {
    return apiCall(`/sessions/${sessionId}/polls`, 'POST', pollData);
  }
};

export const certificatesAPI = {
  // Get My Certificates
  getMyCertificates: async () => {
    return apiCall('/certificates', 'GET');
  },

  // Get Certificate by ID
  getCertificateById: async (certificateId) => {
    return apiCall(`/certificates/${certificateId}`, 'GET');
  },

  // Download Certificate
  downloadCertificate: async (certificateId) => {
    return apiCall(`/certificates/${certificateId}/download`, 'GET');
  },

  // Generate Certificate (Organizer)
  generateCertificate: async (eventId, participantId) => {
    return apiCall(`/conferences/${eventId}/certificates/generate`, 'POST', { participantId });
  },

  // Generate All Certificates
  generateAllCertificates: async (eventId) => {
    return apiCall(`/conferences/${eventId}/certificates/generate-all`, 'POST');
  },

  // Preview Certificate
  previewCertificate: async (eventId, templateData) => {
    return apiCall(`/conferences/${eventId}/certificates/preview`, 'POST', templateData);
  }
};


// Utility Functions

export const utils = {
  // Save auth token
  saveAuthToken: (token) => {
    localStorage.setItem('authToken', token);
  },

  // Get auth token
  getAuthToken: () => {
    return localStorage.getItem('authToken');
  },

  // Remove auth token
  removeAuthToken: () => {
    localStorage.removeItem('authToken');
  },

  // Check if user is authenticated
  isAuthenticated: () => {
    return !!localStorage.getItem('authToken');
  },

  // Save user role
  saveUserRole: (role) => {
    localStorage.setItem('userRole', role);
  },

  // Get user role
  getUserRole: () => {
    return localStorage.getItem('userRole');
  }
};
