from rest_framework import pagination


class SmallLimitOffsetPagination(pagination.LimitOffsetPagination):
    default_limit = 10
    max_limit = 20


class StandardLimitOffsetPagination(pagination.LimitOffsetPagination):
    default_limit = 20
    max_limit = 40


class LargeLimitOffsetPagination(pagination.LimitOffsetPagination):
    default_limit = 40
    max_limit = 80


class StandardPageSizePagination(pagination.PageNumberPagination):
    page_size = 20
    page_size_query_param = "size"
    max_page_size = 100
