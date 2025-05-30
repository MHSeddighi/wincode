"""
Conversion functions for working with Jalali calendar
"""

import datetime

import jdatetime


def parse_jalali_date(date_string):
    """Parse a string in the format of YYYY/MM/DD and return a Date object"""
    return jdatetime.datetime.strptime(date_string, "%Y/%m/%d").date().togregorian()


def parse_time(time_string):
    """Parse a string in the format of HH:MM and return a Time object"""
    return datetime.datetime.strptime(time_string, "%H:%M").time()


def combine_date_and_time(date, time):
    """Combine a Date and a Time object and return a DateTime object"""
    return datetime.datetime.combine(date, time)


def gregorian_to_jalali(d: datetime.date | datetime.datetime):
    if type(d) is datetime.date:
        return jdatetime.datetime.fromgregorian(date=d).date()
    elif type(d) is datetime.datetime:
        return jdatetime.datetime.fromgregorian(datetime=d)
    else:
        raise ValueError("only date or datetime objects are supported")

