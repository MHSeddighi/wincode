const horizontalMenuData = () => [
  {
    label: 'خانه',
    path: '/home',
    icon: 'tabler-home'
  },
  {
    label: 'پیش شماره ها',
    icon: 'tabler-number-123',
    children: [
      {
        title: 'معتبر',
        path: '/prefixes',
        icon: 'tabler-circle'
      },
      {
        title: 'فاقد سند',
        path: '/prefixes/drafts',
        icon: 'tabler-circle'
      }
    ]
  },
  {
    label: 'اسناد',
    path: '/documents',
    icon: 'tabler-article'
  },
  {
    label: 'بین الملل',
    path: '/international',
    icon: 'tabler-world'
  }
]

export default horizontalMenuData
