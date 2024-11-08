FROM python:3.10-alpine AS builder

RUN apk update && apk add --no-cache gettext

WORKDIR /app

ENV PYTHONDONTWRITEBYTECODE 1
ENV PYTHONUNBUFFERED 1

COPY requirements.txt /app

RUN pip install --upgrade pip
RUN pip install --no-cache-dir -r requirements.txt


FROM builder AS runner

WORKDIR /app

COPY . /app

EXPOSE 8000

ENTRYPOINT "/app/scripts/start.sh"


FROM builder AS worker

WORKDIR /app

COPY . /app

ENTRYPOINT "/app/scripts/worker.sh"

FROM builder AS scheduler

WORKDIR /app

COPY . /app

ENTRYPOINT "/app/scripts/sched.sh"