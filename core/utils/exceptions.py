from rest_framework.exceptions import APIException, status


class BadRequest(APIException):
    status_code = status.HTTP_400_BAD_REQUEST
    default_detail = "درخواست نامعتبر است."
    default_code = "bad_request"


class AuthenticationFailed(APIException):
    status_code = status.HTTP_401_UNAUTHORIZED
    default_detail = "احراز هویت ناموفق بود."
    default_code = "authentication_failed"


class NotAuthenticated(APIException):
    status_code = status.HTTP_401_UNAUTHORIZED
    default_detail = "برای دسترسی به این منبع باید ابتدا وارد شوید."
    default_code = "not_authenticated"
