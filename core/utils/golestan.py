from requests import Session


class Client:
    def __init__(self, endpoint, username, password):
        self.endpoint = endpoint
        self.__session = Session()
        self.__session.auth = (username, password)

    def fetch_report(self, key, args):
        return self.__session.get("%s/reports/%s" % (self.endpoint.rstrip('/'), key), params=args).json()

    def __enter__(self):
        return self

    def __exit__(self, exc_type, exc_val, exc_tb):
        self.__session.close()
