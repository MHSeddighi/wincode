"""
Some utility functionalities for working with
ICalendar specifications.
"""

from datetime import date, datetime
from enum import Enum
from typing import List
from urllib.parse import quote


def convert_datetime_to_ical_repr(dt: datetime | date):
    if type(dt) is date:
        return dt.strftime("%Y%m%d")
    elif type(dt) is datetime:
        return dt.strftime("%Y%m%dT%H%M%S")
    raise ValueError("Unsupported date type for convert to ical representation")


class DayOfWeek(Enum):
    SATURDAY = "SA"
    SUNDAY = "SU"
    MONDAY = "MO"
    TUESDAY = "TU"
    WEDNESDAY = "WE"
    THURSDAY = "TH"
    FRIDAY = "FR"


FrequencyType = Enum(
    "FrequencyType",
    [
        "DAILY",
        "WEEKLY",
        "MONTHLY",
        "YEARLY",
    ],
)


class Repeater:
    def __init__(self, *, freq: FrequencyType, by_day: List[DayOfWeek], until: date):
        self.__freq = freq
        self.__by_day = by_day
        self.__until = until

    @property
    def ical_repr(self):
        return "RRULE:FREQ={};BYDAY={};UNTIL={}".format(
            self.__freq.name,
            ",".join(map(lambda dow: dow.value, self.__by_day)),
            convert_datetime_to_ical_repr(self.__until),
        )


class Event:
    __BASE_GC_URL = "https://calendar.google.com/calendar/u/0/r"

    def __init__(
        self,
        *,
        title: str = None,
        start: datetime,
        end: datetime,
        repeater: Repeater = None,
        description: str = None,
        location: str = None,
    ):
        self.__title = quote((title or "").encode("utf-8"))
        self.__start = start
        self.__end = end
        self.__repeater = repeater
        self.__description = quote((description or "").encode("utf-8"))
        self.__location = quote((location or "").encode("utf-8"))

    @staticmethod
    def __make_parameter(key, value):
        return f"{key}={value}"

    @property
    def google_calendar_url(self):
        parameters = []
        parameters.append(self.__make_parameter("text", self.__title))
        parameters.append(
            self.__make_parameter(
                "dates",
                "{}/{}".format(
                    convert_datetime_to_ical_repr(self.__start),
                    convert_datetime_to_ical_repr(self.__end),
                ),
            )
        )
        if self.__repeater:
            parameters.append(self.__make_parameter("recur", self.__repeater.ical_repr))
        if self.__description:
            parameters.append(self.__make_parameter("details", self.__description))
        if self.__location:
            parameters.append(self.__make_parameter("location", self.__location))
        return "{}/eventedit?{}".format(
            self.__BASE_GC_URL,
            "&".join(parameters),
        )
