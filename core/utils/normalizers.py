import unicodedata

ARABIC2PERSIAN = {
    'ء': 'ء',
    # 'آ': 'ا',
    'ئ': 'ی',
    'أ': 'ا',
    'إ': 'ا',
    'ك': 'ک',
    'ؤ': 'و',
    'ة': 'ه',
    'ۀ': 'ه',
    'ي': 'ی',
    '٠': '۰',
    # '0': '۰',
    '١': '۱',
    # '1': '۱',
    '٢': '۲',
    # '2': '۲',
    '٣': '۳',
    # '3': '۳',
    '٤': '۴',
    # '4': '۴',
    '٥': '۵',
    # '5': '۵',
    '٦': '۶',
    # '6': '۶',
    '٧': '۷',
    # '7': '۷',
    '٨': '۸',
    # '8': '۸',
    '٩': '۹',
    # '9': '۹',
    ';': '؛',
    '?': '؟',
    ',': '،',
    'ٱ': 'ا',
    'ٲ': 'ا',
    'ٳ': 'ا',
    'ا...': 'الله',
}


def strip_accents(s):
    return ''.join(c for c in unicodedata.normalize('NFD', s)
                   if unicodedata.category(c) != 'Mn')


def persian_normalize(in_str):
    """
    Normalize Persian text and remove accent
    :param in_str: input string
    :return: normalized string
    """
    # NFD normalization
    # in_str = strip_accents(in_str)
    
    if in_str is None:
        return None

    # replace arabic characters
    for arabic, persian in ARABIC2PERSIAN.items():
        in_str = in_str.replace(arabic, persian)

    # convert ZWNJ to space
    in_str = in_str.replace('\u200c', ' ')

    return in_str
