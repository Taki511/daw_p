export const USER_ROLES = {
  ADMIN: 'admin',
  ORGANIZER: 'organizer',
  EVALUATOR: 'evaluator',
  PARTICIPANT: 'participant',
  AUTHOR: 'author'
};

export const getDashboardRoute = (role) => {
  switch(role) {
    case USER_ROLES.ADMIN:
      return '/admin/papers';
    case USER_ROLES.ORGANIZER:
      return '/organizer/dashboard';
    case USER_ROLES.EVALUATOR:
      return '/evaluator/dashboard';
    case USER_ROLES.AUTHOR:
      return '/papers/my-submissions';
    case USER_ROLES.PARTICIPANT:
      return '/registrations';
    default:
      return '/';
  }
};
