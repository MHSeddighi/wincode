const verticalMenuData = () => [
  {
    label: 'خانه',
    href: '/home',
    icon: 'tabler-home'
  },
  {
    label: 'پیش شماره ها',
    href: '/prefixes',
    icon: 'tabler-number-123',
    children: [
      {
        title: 'معتبر',
        href: '/',
        icon: 'tabler-circle'
      },
      {
        title: 'فاقد سند',
        href: '/drafts',
        icon: 'tabler-circle'
      }
    ]
  },
  {
    label: 'اسناد',
    href: '/documents',
    icon: 'tabler-article'
  },
  {
    label: 'بین الملل',
    href: '/international',
    icon: 'tabler-world'
  }
]

export default verticalMenuData
