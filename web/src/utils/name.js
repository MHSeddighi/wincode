export const getFullName = user => [user?.first_name, user?.last_name].filter(Boolean).join(' ')
