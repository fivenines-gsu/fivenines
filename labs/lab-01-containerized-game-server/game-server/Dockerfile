FROM python:3.12-slim

ENV PYTHONUNBUFFERED=1
WORKDIR /app

COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt

COPY server.py .

# Baseline image runs as root on purpose: Week 1 asks you to fix that.
# See ../docker-compose.hardened.yml and ../hardening/CHECKLIST.md.
EXPOSE 27015/udp 9100/tcp
CMD ["python", "server.py"]
