export const ROUTES = {
  HOME: '/',
  COURSES: '/courses',
  COURSE_DETAIL: '/courses/:id',
  PROFILE: '/profile',
};

export const getCourseDetailPath = (id) => `/courses/${id}`;
