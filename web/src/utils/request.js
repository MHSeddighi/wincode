const STARTSWITH_FIELDS = ['code', 'region', 'full_code']
const NULL_CHAR = '-'

export function transformObject(input) {
  const output = {}

  for (const key in input) {
    if (input.hasOwnProperty(key)) {
      if (Array.isArray(input[key])) {
        if (input[key].length === 1) {
          if (NULL_CHAR === input[key][0]) {
            output[`${key}__isnull`] = 'true'
          } else if (STARTSWITH_FIELDS.includes(key)) {
            output[`${key}__startswith`] = input[key][0]
          } else {
            output[`${key}__contains`] = input[key][0]
          }
        } else if (input[key].length > 1) {
          output[`${key}__in`] = input[key].join(',')
        }
      } else if (input[key] instanceof Date) {
        if (isNaN(input[key])) {
          output[key] = undefined
        } else {
        output[key] = input[key].toISOString()
        }
      } else {
        output[key] = input[key]
      }
    }
  }

  return output
}

export function parseObject(input) {
  const output = {}

  for (const key in input) {
    if (input.hasOwnProperty(key)) {
      if (key.endsWith('__isnull') && input[key] === 'true') {
        output[key.replace(/__isnull$/gm, '')] = ['-']
      } else if (key.endsWith('__contains')) {
        output[key.replace(/__contains$/gm, '')] = [input[key]]
      } else if (key.endsWith('__startswith') && input[key]) {
        output[key.replace(/__startswith$/gm, '')] = [input[key]]
      } else if (key.endsWith('__in')) {
        output[key.replace(/__in$/gm, '')] = input[key].split(',')
      } else if (isISOString(input[key])) {
        output[key] = new Date(input[key])
      } else {
        output[key] = input[key]
      }
    }
  }

  return output
}

function isISOString(str) {
  const isoRegex = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(\.\d{3})?Z$/

  return isoRegex.test(str)
}

export function paramsToString(obj) {
  return Object.entries(obj)
    .map(([key, val]) => `${key}=${val}`)
    .join('&')
}

export function createParams(pagination, sorting, filters) {
  return {
    page: pagination.pageIndex + 1,
    size: pagination.pageSize,
    ordering: sorting?.map(({ id, desc }) => `${desc ? '-' : ''}${id}`).join(','),
    ...transformObject(filters)
  }
}

export function parseParams(params) {
  return {
    pagination: {
      pageIndex: params.page - 1,
      pageSize: params.size
    },
    sorting: params.ordering.split(',').map(order => ({
      id: order.replace(/^-/, ''),
      desc: order.startsWith('-')
    })),
    filters: parseObject(
      Object.fromEntries(Object.entries(params).filter(([key]) => !['page', 'size', 'ordering'].includes(key)))
    )
  }
}
